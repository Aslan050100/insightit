<?php
/**
 * Site forms -> Bitrix24 deal in «Входящие заявки».
 *
 * The site is a Next.js static export (`output: "export"`) served by nginx
 * on Plesk, so there is no Node runtime for a route handler; the front end
 * posts to this plain PHP script instead.
 *
 * The webhook URL is a secret and is read from outside httpdocs, see
 * b24-client.php. If Bitrix24 does not answer, the request is saved to
 * secrets/leads-failed.log and the visitor still sees success.
 */

declare(strict_types=1);

require __DIR__ . '/b24-client.php';

header('Content-Type: application/json; charset=utf-8');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

$body = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($body)) {
    respond(400, ['ok' => false, 'error' => 'bad_json']);
}

function field(array $body, string $key): string
{
    return isset($body[$key]) && is_string($body[$key]) ? trim($body[$key]) : '';
}

$name = field($body, 'name');
$phoneRaw = field($body, 'phone');
$email = field($body, 'email');
$message = field($body, 'message');
$formName = field($body, 'formName') ?: 'unknown';
$calc = field($body, 'calc');
$pageUrl = field($body, 'url');
$renderedAt = isset($body['renderedAt']) && is_numeric($body['renderedAt']) ? (float) $body['renderedAt'] : null;
$utm = isset($body['utm']) && is_array($body['utm']) ? $body['utm'] : [];

// Honeypot: a real visitor never fills this hidden field in.
if (field($body, 'hp') !== '') {
    respond(200, ['ok' => false, 'error' => 'spam']);
}

// Reject submissions completed faster than 3s after the form rendered.
if ($renderedAt !== null && (microtime(true) * 1000 - $renderedAt) < 3000) {
    respond(422, ['ok' => false, 'error' => 'too_fast']);
}

$phoneDigits = preg_replace('/\D+/', '', $phoneRaw) ?? '';
$phoneValid = strlen($phoneDigits) >= 10 && strlen($phoneDigits) <= 11;

if ($name === '' || (!$phoneValid && $email === '')) {
    respond(422, ['ok' => false, 'error' => 'validation']);
}

if (b24_config()['webhook_url'] === '') {
    // Not configured yet: the client falls back to WhatsApp, no lead lost.
    respond(200, ['ok' => false, 'error' => 'not_configured']);
}

/** Keeps the request when no deal was created. Success for the visitor only if it was really saved. */
function save_failed(array $deal, array $lead, string $step, string $error): void
{
    $saved = b24_log('leads-failed.log', ['step' => $step, 'error' => $error, 'lead' => $lead, 'deal' => $deal]);
    $to = b24_config()['notify_email'];
    if ($to !== '') {
        $text = "Битрикс24 не принял заявку ($step: $error). Внесите её вручную.\n\n"
            . "Имя: {$lead['name']}\nТелефон: {$lead['phone']}\nEmail: {$lead['email']}\n\n" . $deal['COMMENTS'];
        $mailed = @mail(
            $to,
            '=?UTF-8?B?' . base64_encode('Заявка с сайта не попала в Битрикс24') . '?=',
            $text,
            "Content-Type: text/plain; charset=utf-8",
        );
        $saved = $saved || $mailed;
    }
    if (!$saved) {
        // Nowhere to keep it: the client opens WhatsApp with the same data.
        respond(502, ['ok' => false, 'error' => 'not_saved']);
    }
    respond(200, ['ok' => true, 'queued' => true]);
}

// 10 digits — a local number without the country code; 8XXXXXXXXXX -> 7XXXXXXXXXX.
$phone = $phoneValid ? '+7' . substr($phoneDigits, -10) : '';

$tag = static fn(string $key): string => field($utm, $key);
$utmSource = strtolower($tag('utm_source'));
if ($utmSource === 'google' || $tag('gclid') !== '' || $tag('gbraid') !== '' || $tag('wbraid') !== '') {
    $sourceId = B24_SOURCE_GOOGLE;
} elseif ($utmSource === 'yandex' || $tag('yclid') !== '') {
    $sourceId = B24_SOURCE_YANDEX;
} else {
    $sourceId = B24_SOURCE_SITE;
}

$comments = [];
if ($message !== '') {
    $comments[] = $message;
}
if ($email !== '') {
    $comments[] = 'Email: ' . $email;
}
$comments[] = 'Форма: ' . $formName;
if ($pageUrl !== '') {
    $comments[] = 'Страница: ' . $pageUrl;
}
foreach (['gclid', 'gbraid', 'wbraid', 'yclid'] as $key) {
    if ($tag($key) !== '') {
        $comments[] = $key . ': ' . $tag($key);
    }
}

$deal = [
    'TITLE' => 'Заявка с сайта — ' . ($calc !== '' ? $calc : $name),
    'CATEGORY_ID' => B24_CATEGORY_ID,
    'STAGE_ID' => B24_STAGE_NEW,
    'SOURCE_ID' => $sourceId,
    'SOURCE_DESCRIPTION' => $pageUrl,
    'ASSIGNED_BY_ID' => B24_ASSIGNED_BY_ID,
    'OPENED' => 'Y',
    'COMMENTS' => implode("\n", $comments),
];
foreach (['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as $key) {
    if ($tag($key) !== '') {
        $deal[strtoupper($key)] = $tag($key);
    }
}
$lead = ['name' => $name, 'phone' => $phone !== '' ? $phone : $phoneRaw, 'email' => $email];

// Step 1: the contact. Any refusal here must not cost us the deal.
$contactId = 0;
$found = $phone !== ''
    ? b24_call('crm.duplicate.findbycomm', [
        'entity_type' => 'CONTACT',
        'type' => 'PHONE',
        'values' => [$phone, '8' . substr($phone, 2)],
    ])
    : b24_call('crm.duplicate.findbycomm', ['entity_type' => 'CONTACT', 'type' => 'EMAIL', 'values' => [$email]]);
if ($found['network']) {
    save_failed($deal, $lead, 'crm.duplicate.findbycomm', $found['error']);
}
if (is_array($found['result']) && !empty($found['result']['CONTACT'])) {
    $contactId = (int) reset($found['result']['CONTACT']);
}
$contactError = $found['error'];
if ($contactId === 0) {
    $contact = [
        'NAME' => $name,
        'SOURCE_ID' => $sourceId,
        'ASSIGNED_BY_ID' => B24_ASSIGNED_BY_ID,
        'OPENED' => 'Y',
    ];
    if ($phone !== '') {
        $contact['PHONE'] = [['VALUE' => $phone, 'VALUE_TYPE' => 'WORK']];
    }
    if ($email !== '') {
        $contact['EMAIL'] = [['VALUE' => $email, 'VALUE_TYPE' => 'WORK']];
    }
    $added = b24_call('crm.contact.add', ['fields' => $contact]);
    if ($added['network']) {
        save_failed($deal, $lead, 'crm.contact.add', $added['error']);
    }
    $contactId = (int) $added['result'];
    $contactError = $added['error'];
}
if ($contactId > 0) {
    $deal['CONTACT_ID'] = $contactId;
} else {
    $deal['COMMENTS'] = "Имя: $name\nТелефон: {$lead['phone']}\n" . $deal['COMMENTS'];
    b24_log('b24.log', ['script' => 'lead', 'warning' => 'deal_without_contact', 'error' => $contactError]);
}

// Step 2: the deal.
$created = b24_call('crm.deal.add', ['fields' => $deal, 'params' => ['REGISTER_SONET_EVENT' => 'Y']]);
if (!$created['ok'] || (int) $created['result'] <= 0) {
    save_failed($deal, $lead, 'crm.deal.add', $created['error']);
}

respond(200, ['ok' => true, 'id' => (int) $created['result']]);
