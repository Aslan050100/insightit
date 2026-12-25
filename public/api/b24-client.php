<?php
/**
 * Shared Bitrix24 helpers for lead.php and b24-deal-hook.php. Opened directly
 * it does nothing. All secrets live outside httpdocs, see
 * secrets/b24-webhook.php.example.
 */

declare(strict_types=1);

if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    http_response_code(404);
    exit;
}

const B24_CATEGORY_ID = 23; // «Входящие заявки»
const B24_STAGE_NEW = 'C23:NEW';
const B24_ASSIGNED_BY_ID = 1;
const B24_SOURCE_GOOGLE = 'GOOGLE_ADS';
const B24_SOURCE_YANDEX = 'YANDEX_DIRECT';
const B24_SOURCE_SITE = 'SITE_FORM';

/** Plesk home folder's `secrets`, a sibling of httpdocs: never reachable from the web. */
function b24_secrets_dir(): string
{
    return dirname(__DIR__, 2) . '/secrets';
}

/** @return array{webhook_url: string, app_token: string, notify_email: string} */
function b24_config(): array
{
    static $config = null;
    if ($config !== null) {
        return $config;
    }
    $file = b24_secrets_dir() . '/b24-webhook.php';
    $value = is_file($file) ? include $file : [];
    // The first version of the file returned just the webhook URL.
    if (is_string($value)) {
        $value = ['webhook_url' => $value];
    }
    $config = ['webhook_url' => '', 'app_token' => '', 'notify_email' => ''];
    foreach (is_array($value) ? $value : [] as $key => $item) {
        if (isset($config[$key]) && is_string($item)) {
            $config[$key] = trim($item);
        }
    }
    foreach (['webhook_url' => 'B24_WEBHOOK_URL', 'app_token' => 'B24_APP_TOKEN'] as $key => $name) {
        $env = getenv($name);
        if (is_string($env) && $env !== '') {
            $config[$key] = $env;
        }
    }
    return $config;
}

/**
 * One REST call. Repeats once, and only when Bitrix24 certainly did not run
 * the first one (no connection, or over the rate limit): otherwise a repeated
 * crm.deal.add could create a second deal.
 *
 * `network` — no usable answer at all; `error` — Bitrix24 refused.
 *
 * @return array{ok: bool, result: mixed, error: string, network: bool}
 */
function b24_call(string $method, array $params): array
{
    $url = rtrim(b24_config()['webhook_url'], '/') . '/' . $method . '.json';
    for ($attempt = 1; ; $attempt++) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
            CURLOPT_POSTFIELDS => json_encode($params, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE),
            CURLOPT_CONNECTTIMEOUT => 4,
            CURLOPT_TIMEOUT => 10,
            CURLOPT_SSL_VERIFYPEER => true,
        ]);
        $response = curl_exec($ch);
        $errno = curl_errno($ch);
        $connected = curl_getinfo($ch, CURLINFO_PRETRANSFER_TIME) > 0;
        $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        $data = is_string($response) ? json_decode($response, true) : null;
        $error = is_array($data) && isset($data['error']) ? (string) $data['error'] : '';
        $retry = ($errno !== 0 && !$connected) || $error === 'QUERY_LIMIT_EXCEEDED';
        if ($retry && $attempt === 1) {
            sleep(1);
            continue;
        }
        if ($errno !== 0 || !is_array($data)) {
            // Never put curl_error() here: it can contain the webhook URL with its key.
            return ['ok' => false, 'result' => null, 'error' => "curl_$errno http_$status", 'network' => true];
        }
        $ok = $error === '' && $status < 400 && array_key_exists('result', $data);
        return [
            'ok' => $ok,
            'result' => $data['result'] ?? null,
            'error' => $ok ? '' : ($error !== '' ? $error : "http_$status"),
            'network' => false,
        ];
    }
}

/** Appends one JSON line to a file in `secrets`. False when it could not be written. */
function b24_log(string $file, array $entry): bool
{
    $path = b24_secrets_dir() . '/' . $file;
    $line = json_encode(
        ['time' => date('c')] + $entry,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE,
    );
    $isNew = !is_file($path);
    $written = @file_put_contents($path, $line . "\n", FILE_APPEND | LOCK_EX);
    if ($written !== false && $isNew) {
        @chmod($path, 0600);
    }
    return $written !== false;
}
