<?php
/**
 * Outgoing Bitrix24 webhook, event ONCRMDEALADD: moves the source mark that
 * the site puts into WhatsApp messages («(реклама Google)», «(реклама
 * Яндекс)», «(с сайта)» — see src/lib/adSource.ts) into the deal fields.
 *
 * Only deals of «Входящие заявки» created by Wazzup (SOURCE_ID "WZ…") are
 * touched. The client's text is looked up in two places:
 *   1. the open channel session bound to the deal;
 *   2. the timeline: with Wazzup's own chats there is no open channel, and
 *      Wazzup copies every message there as a comment.
 * Results go to secrets/b24.log, without the messages themselves.
 */

declare(strict_types=1);

require __DIR__ . '/b24-client.php';

/** Seconds to wait before each look: Wazzup adds the message after the deal. */
const HOOK_WAITS = [20, 20, 30];

const HOOK_MARKS = [
    '(реклама Google)' => ['SOURCE_ID' => B24_SOURCE_GOOGLE, 'UTM_SOURCE' => 'google', 'UTM_MEDIUM' => 'cpc'],
    '(реклама Яндекс)' => ['SOURCE_ID' => B24_SOURCE_YANDEX, 'UTM_SOURCE' => 'yandex', 'UTM_MEDIUM' => 'cpc'],
    '(с сайта)' => ['UTM_SOURCE' => 'site'],
];

$token = b24_config()['app_token'];
$given = $_POST['auth']['application_token'] ?? '';
if ($token === '' || !is_string($given) || !hash_equals($token, $given)) {
    http_response_code(403);
    exit;
}
$dealId = (int) ($_POST['data']['FIELDS']['ID'] ?? 0);
if (strtoupper((string) ($_POST['event'] ?? '')) !== 'ONCRMDEALADD' || $dealId <= 0) {
    http_response_code(400);
    exit;
}

// Answer at once: Bitrix24 must not wait for the pauses below.
ignore_user_abort(true);
set_time_limit(180);
header('Content-Type: text/plain');
header('Content-Length: 2');
header('Connection: close');
echo 'ok';
if (function_exists('fastcgi_finish_request')) {
    fastcgi_finish_request();
} else {
    while (ob_get_level() > 0) {
        ob_end_flush();
    }
    flush();
}

function finish(int $dealId, string $outcome, array $extra = []): void
{
    b24_log('b24.log', ['script' => 'deal-hook', 'deal' => $dealId, 'outcome' => $outcome] + $extra);
    exit;
}

/** The deal if it is still a Wazzup one from our funnel, else null. */
function wazzup_deal(int $dealId): ?array
{
    $deal = b24_call('crm.deal.get', ['id' => $dealId]);
    if (!$deal['ok'] || !is_array($deal['result'])) {
        finish($dealId, 'error', ['step' => 'crm.deal.get', 'error' => $deal['error']]);
    }
    $fields = $deal['result'];
    $ours = (int) ($fields['CATEGORY_ID'] ?? 0) === B24_CATEGORY_ID
        && strncmp((string) ($fields['SOURCE_ID'] ?? ''), 'WZ', 2) === 0;
    return $ours ? $fields : null;
}

function mark_in(string $text): ?string
{
    foreach (array_keys(HOOK_MARKS) as $mark) {
        if (strpos($text, $mark) !== false) {
            return $mark;
        }
    }
    return null;
}

/**
 * First message of the client in the open channel session, null if there is none.
 * im.dialog.messages.get works only for chat members, so the history method
 * for open channels is used: it needs just access to the deal.
 */
function open_line_text(int $dealId, array &$errors): ?string
{
    $activities = b24_call('crm.activity.list', [
        'order' => ['ID' => 'ASC'],
        'filter' => ['OWNER_TYPE_ID' => 2, 'OWNER_ID' => $dealId, 'PROVIDER_ID' => 'IMOPENLINES_SESSION'],
        'select' => ['ID', 'ASSOCIATED_ENTITY_ID'],
    ]);
    if (!$activities['ok']) {
        $errors['crm.activity.list'] = $activities['error'];
        return null;
    }
    $sessionId = (int) ($activities['result'][0]['ASSOCIATED_ENTITY_ID'] ?? 0);
    if ($sessionId <= 0) {
        return null;
    }

    $first = null;
    $page = [];
    // Pages go from the newest message to the oldest one.
    for ($i = 0; $i < 10; $i++) {
        $history = b24_call('imopenlines.session.history.get', ['SESSION_ID' => $sessionId, 'LIMIT' => 200] + $page);
        if (!$history['ok'] || !is_array($history['result'])) {
            $errors['imopenlines.session.history.get'] = $history['error'];
            break;
        }
        $users = $history['result']['users'] ?? [];
        foreach ($history['result']['message'] ?? [] as $message) {
            // `connector` — a person from the messenger, not an employee, bot or the system.
            $fromClient = !empty($users[$message['senderid'] ?? '']['connector']);
            if ($fromClient && ($first === null || (int) $message['id'] < (int) $first['id'])) {
                $first = $message;
            }
        }
        if (empty($history['result']['hasNextPage'])) {
            break;
        }
        $page = ['LAST_ID' => $history['result']['nextId'], 'LAST_DATE' => $history['result']['nextDate']];
    }
    return $first === null ? null : (string) ($first['text'] ?? '');
}

/** Oldest mark among the comments added to the timeline together with the deal. */
function timeline_mark(array $deal, array &$errors, int &$seen): ?string
{
    // Older comments of a returning client belong to previous deals.
    $since = (strtotime((string) ($deal['DATE_CREATE'] ?? '')) ?: time()) - 300;
    $entities = ['deal' => (int) $deal['ID'], 'contact' => (int) ($deal['CONTACT_ID'] ?? 0)];
    foreach (array_filter($entities) as $type => $id) {
        $list = b24_call('crm.timeline.comment.list', [
            // 50 newest. The method cannot filter by date, so it is done below.
            'order' => ['ID' => 'DESC'],
            'filter' => ['ENTITY_TYPE' => $type, 'ENTITY_ID' => $id],
            'select' => ['ID', 'CREATED', 'COMMENT'],
        ]);
        if (!$list['ok'] || !is_array($list['result'])) {
            $errors["crm.timeline.comment.list $type"] = $list['error'];
            continue;
        }
        $mark = null;
        foreach ($list['result'] as $comment) {
            if ((int) strtotime((string) ($comment['CREATED'] ?? '')) < $since) {
                break;
            }
            $seen++;
            $mark = mark_in((string) ($comment['COMMENT'] ?? '')) ?? $mark;
        }
        if ($mark !== null) {
            return $mark;
        }
    }
    return null;
}

if (wazzup_deal($dealId) === null) {
    exit; // Someone else's deal: site forms, other funnels, manual ones.
}

$mark = null;
$where = '';
$errors = [];
$seen = 0;
foreach (HOOK_WAITS as $seconds) {
    sleep($seconds);
    // Read again: a manager may have changed the source by hand meanwhile.
    $deal = wazzup_deal($dealId);
    if ($deal === null) {
        finish($dealId, 'changed_by_hand');
    }
    $errors = [];
    $seen = 0;
    $text = open_line_text($dealId, $errors);
    if ($text !== null) {
        // The client's first message is known: with no mark in it nothing changes.
        $mark = mark_in($text);
        $where = 'open_line';
        break;
    }
    $mark = timeline_mark($deal, $errors, $seen);
    if ($mark !== null) {
        $where = 'timeline';
        break;
    }
}

if ($mark === null) {
    finish($dealId, $where !== '' || $seen > 0 ? 'no_mark' : 'no_messages', ['comments' => $seen, 'errors' => $errors]);
}
$updated = b24_call('crm.deal.update', ['id' => $dealId, 'fields' => HOOK_MARKS[$mark]]);
if (!$updated['ok']) {
    finish($dealId, 'error', ['step' => 'crm.deal.update', 'error' => $updated['error'], 'mark' => $mark]);
}
finish($dealId, 'updated', ['mark' => $mark, 'where' => $where]);
