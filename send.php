<?php
/**
 * Sannziee Studio — penerima formulir kontak.
 * Mengirim pesan dari halaman kontak.html ke sannziee.studio@gmail.com
 * melalui SMTP Gmail yang terautentikasi (App Password).
 *
 * Konfigurasi ada di mail-config.php (lihat mail-config.example.php).
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const RECIPIENT = 'sannziee.studio@gmail.com';
const SITE_NAME = 'Sannziee Studio';
const SMTP_HOST = 'smtp.gmail.com';
const SMTP_PORT = 587;

function respond(bool $ok, string $message, int $status = 200): never
{
    http_response_code($status);
    echo json_encode(['success' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(false, 'Metode tidak diizinkan.', 405);
}

$raw  = file_get_contents('php://input');
$data = $_POST;
if (!$data && is_string($raw) && $raw !== '') {
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) {
        $data = $decoded;
    }
}

$field = static function (string $key) use ($data): string {
    $value = $data[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }
    return trim(str_replace(["\r", "\0"], '', $value));
};

// Honeypot: bot terisi, pura-pura berhasil tanpa mengirim apa pun.
if ($field('_honey') !== '') {
    respond(true, 'Pesan berhasil dikirim.');
}

$nama     = $field('nama');
$email    = $field('email');
$layanan  = $field('layanan');
$anggaran = $field('anggaran');
$pesan    = $field('pesan');

if ($nama === '' || mb_strlen($nama) > 120) {
    respond(false, 'Nama lengkap wajib diisi (maksimal 120 karakter).', 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 190) {
    respond(false, 'Alamat email tidak valid.', 422);
}
if ($layanan === '' || mb_strlen($layanan) > 120) {
    respond(false, 'Jenis layanan wajib dipilih.', 422);
}
if (mb_strlen($anggaran) > 120) {
    respond(false, 'Perkiraan anggaran terlalu panjang.', 422);
}
if (mb_strlen($pesan) < 10 || mb_strlen($pesan) > 5000) {
    respond(false, 'Pesan minimal 10 karakter dan maksimal 5000 karakter.', 422);
}

$configFile = __DIR__ . '/mail-config.php';
$config = is_file($configFile) ? require $configFile : [];
if (!is_array($config)) {
    $config = [];
}
$smtpUser = (string) ($config['username'] ?? getenv('GMAIL_USER') ?: RECIPIENT);
$smtpPass = (string) ($config['app_password'] ?? getenv('GMAIL_APP_PASSWORD') ?: '');
$smtpPass = str_replace(' ', '', $smtpPass);

if ($smtpPass === '') {
    error_log('[kontak] mail-config.php belum diisi atau GMAIL_APP_PASSWORD belum diset.');
    respond(false, 'Maaf, pengiriman email belum dikonfigurasi. Silakan kirim langsung ke ' . RECIPIENT . '.', 500);
}

$cleanName   = preg_replace('/[\r\n]+/', ' ', $nama) ?? $nama;
$subject     = 'Pesan baru dari ' . $cleanName . ' — ' . SITE_NAME;
$encodedSubj = mb_encode_mimeheader($subject, 'UTF-8', 'B', "\r\n");
$messageId   = '<' . bin2hex(random_bytes(12)) . '@gmail.com>';

$body = <<<TEXT
Pesan baru dari formulir kontak Sannziee Studio

Nama Lengkap      : {$nama}
Email             : {$email}
Jenis Layanan     : {$layanan}
Perkiraan Anggaran: {$anggaran}

Pesan:
{$pesan}

--
Dikirim dari halaman kontak Sannziee Studio.
Balas email ini untuk menjawab langsung ke {$email}.
TEXT;

$headers = [
    'Date: ' . date('r'),
    'From: ' . SITE_NAME . ' <' . $smtpUser . '>',
    'To: <' . RECIPIENT . '>',
    'Reply-To: ' . $email,
    'Subject: ' . $encodedSubj,
    'Message-ID: ' . $messageId,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

$message = implode("\r\n", $headers) . "\r\n\r\n" . str_replace(["\r\n", "\r", "\n"], "\r\n", $body);
// Dot-stuffing sesuai RFC 5321.
$message = preg_replace('/^\./m', '..', $message) ?? $message;

/**
 * Membaca respons SMTP multi-baris.
 *
 * @param resource $fp
 * @return array{0:int,1:string}
 */
function smtpRead($fp): array
{
    $lines = [];
    while (($line = fgets($fp, 2048)) !== false) {
        $line = rtrim($line, "\r\n");
        $lines[] = $line;
        if (strlen($line) < 4 || $line[3] !== '-') {
            break;
        }
    }
    $code = (int) substr($lines[0] ?? '0', 0, 3);
    return [$code, implode("\n", $lines)];
}

/**
 * @param resource $fp
 */
function smtpCommand($fp, string $command, array $expected, string $label = ''): string
{
    if (fwrite($fp, $command . "\r\n") === false) {
        throw new RuntimeException('Gagal mengirim perintah SMTP.');
    }
    [$code, $response] = smtpRead($fp);
    if (!in_array($code, $expected, true)) {
        throw new RuntimeException('SMTP ' . ($label ?: 'perintah') . ' ditolak (' . $code . '): ' . $response);
    }
    return $response;
}

function sendViaGmail(string $user, string $pass, string $message): bool
{
    $errno  = 0;
    $errstr = '';
    $fp = @stream_socket_client(
        'tcp://' . SMTP_HOST . ':' . SMTP_PORT,
        $errno,
        $errstr,
        15,
        STREAM_CLIENT_CONNECT
    );
    if (!$fp) {
        throw new RuntimeException('Tidak dapat terhubung ke ' . SMTP_HOST . ': ' . $errstr);
    }
    stream_set_timeout($fp, 15);

    try {
        [$code] = smtpRead($fp);
        if ($code !== 220) {
            throw new RuntimeException('Salam SMTP tidak valid: ' . $code);
        }

        smtpCommand($fp, 'EHLO sannziee.studio', [250], 'EHLO');
        smtpCommand($fp, 'STARTTLS', [220], 'STARTTLS');

        if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            throw new RuntimeException('Negosiasi STARTTLS gagal.');
        }

        smtpCommand($fp, 'EHLO sannziee.studio', [250], 'EHLO');
        smtpCommand($fp, 'AUTH LOGIN', [334], 'AUTH');
        smtpCommand($fp, base64_encode($user), [334], 'username');
        smtpCommand($fp, base64_encode($pass), [235], 'password');

        smtpCommand($fp, 'MAIL FROM:<' . $user . '>', [250], 'MAIL FROM');
        smtpCommand($fp, 'RCPT TO:<' . RECIPIENT . '>', [250, 251], 'RCPT TO');
        smtpCommand($fp, 'DATA', [354], 'DATA');

        if (fwrite($fp, $message . "\r\n.\r\n") === false) {
            throw new RuntimeException('Gagal mengirim isi email.');
        }

        [$code, $response] = smtpRead($fp);
        if ($code !== 250) {
            throw new RuntimeException('Email ditolak (' . $code . '): ' . $response);
        }

        @fwrite($fp, "QUIT\r\n");
        return true;
    } finally {
        fclose($fp);
    }
}

try {
    sendViaGmail($smtpUser, $smtpPass, $message);
    respond(true, 'Pesan Anda sudah terkirim ke ' . RECIPIENT . '.');
} catch (Throwable $e) {
    error_log('[kontak] ' . $e->getMessage());
    respond(false, 'Maaf, pesan belum terkirim. Silakan coba lagi atau kirim langsung ke ' . RECIPIENT . '.', 502);
}
