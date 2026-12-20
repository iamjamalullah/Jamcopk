<?php
/**
 * JAMCO.pk — B2B Enquiry Endpoint (cPanel PHP 7.4+ / 8.x compatible)
 * Reads configuration from environment variables; no credentials stored in Git.
 */

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

// 1. Honeypot spam protection
if (!empty($data['company_website'])) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'message' => 'Enquiry received.']);
    exit;
}

// 2. Basic IP rate limiting (max 5 requests per 10 minutes)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/jamco_rl_' . sha1($ip) . '.json';
$now = time();
$window = 600;
$maxRequests = 5;
$timestamps = [];

if (file_exists($rlFile)) {
    $stored = json_decode(@file_get_contents($rlFile), true);
    if (is_array($stored)) {
        $timestamps = array_values(array_filter($stored, function ($ts) use ($now, $window) {
            return is_int($ts) && ($now - $ts) < $window;
        }));
    }
}

if (count($timestamps) >= $maxRequests) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'message' => 'Too many requests. Please wait a few minutes or contact +92 333 722 1552.']);
    exit;
}

$timestamps[] = $now;
@file_put_contents($rlFile, json_encode($timestamps), LOCK_EX);

// 3. Server-side validation & sanitization
function clean_str($val, $maxLen = 200) {
    $s = trim(strip_tags((string)$val));
    $s = str_replace(["\r", "\n"], ' ', $s);
    return mb_substr($s, 0, $maxLen, 'UTF-8');
}

$fullName = clean_str($data['full_name'] ?? '', 120);
$company  = clean_str($data['company_name'] ?? '', 160);
$email    = clean_str($data['email'] ?? '', 160);
$phone    = clean_str($data['phone'] ?? '', 40);
$service  = clean_str($data['service'] ?? '', 120);
$quantity = clean_str($data['quantity'] ?? '', 100);
$city     = clean_str($data['city'] ?? '', 80);
$notes    = trim(strip_tags((string)($data['notes'] ?? '')));
$notes    = mb_substr($notes, 0, 1500, 'UTF-8');

$digitsOnly = preg_replace('/\D+/', '', $phone);

if ($fullName === '' || $company === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($digitsOnly) < 10 || $service === '' || $quantity === '' || $city === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Please fill all required fields with a valid email and phone number.']);
    exit;
}

// 4. Email dispatch via cPanel mail() / configured environment variables
$notifyTo = getenv('JAMCO_NOTIFY_TO') ?: 'info@jamco.pk';
$fromAddr = getenv('JAMCO_MAIL_FROM') ?: 'noreply@jamco.pk';

$subject = "[JAMCO RFQ] {$service} - {$company} ({$city})";
$body = "New B2B Enquiry from jamco.pk\n"
      . "----------------------------------------\n"
      . "Full Name: {$fullName}\n"
      . "Company: {$company}\n"
      . "Email: {$email}\n"
      . "Phone / WhatsApp: {$phone}\n"
      . "Category: {$service}\n"
      . "Estimated Quantity: {$quantity}\n"
      . "City: {$city}\n"
      . "Requirements:\n{$notes}\n";

$headers = "From: JAMCO Website <{$fromAddr}>\r\n"
         . "Reply-To: {$email}\r\n"
         . "X-Mailer: PHP/" . phpversion() . "\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

$sent = @mail($notifyTo, $subject, $body, $headers);

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Server mail delivery is unavailable. Please send via WhatsApp (+92 333 722 1552) or email info@jamco.pk.']);
    exit;
}

http_response_code(200);
echo json_encode([
    'ok' => true,
    'message' => 'Thank you! Your corporate enquiry has been sent to our sales desk (info@jamco.pk).'
]);
