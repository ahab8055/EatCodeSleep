<?php
// Contact form mailer (Hostinger PHP): receives the JSON lead from /contact/ and emails it.
header('Content-Type: application/json');

const LEAD_INBOX = 'contact@eatcodesleep.org';

function reply(int $status, bool $ok): void
{
    http_response_code($status);
    echo json_encode(['ok' => $ok]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, false);

$data = json_decode(file_get_contents('php://input', false, null, 0, 20000) ?: '', true);
if (!is_array($data)) reply(400, false);

$field = function (string $key, int $max) use ($data): string {
    $value = $data[$key] ?? '';
    return is_string($value) ? mb_substr(trim($value), 0, $max) : '';
};

$name = $field('name', 200);
$email = $field('email', 254);
$description = $field('description', 5000);
$buildType = $field('buildType', 200);
$stage = $field('projectStage', 200);
$budget = $field('budget', 200);
$source = $field('source', 100);

// Same rules as the browser validation; never trust the client.
if ($name === '' || $description === '' || $buildType === '' || $stage === '' || $budget === ''
    || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(422, false);
}

$oneLine = fn(string $s): string => str_replace(["\r", "\n"], ' ', $s);
$subject = 'New project inquiry: ' . $oneLine($name);
$body = "Name: $name\nEmail: $email\nWants to build: $buildType\nProject stage: $stage\nBudget: $budget\nSource: $source\n\n$description\n";
// $email passed FILTER_VALIDATE_EMAIL, so it cannot carry header-injection newlines.
$headers = 'From: EatCodeSleep Website <' . LEAD_INBOX . ">\r\n"
    . "Reply-To: $email\r\n"
    . "Content-Type: text/plain; charset=UTF-8";

$sent = mail(LEAD_INBOX, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers);
reply($sent ? 200 : 500, $sent);
