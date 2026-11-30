<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot antispam
if (!empty($data['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Consulta recibida.']);
    exit;
}

$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$company = trim((string)($data['company'] ?? ''));
$service = trim((string)($data['service'] ?? 'Consulta general'));
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || mb_strlen($name) < 2) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Por favor, indica tu nombre.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Por favor, introduce un correo electrónico válido.']);
    exit;
}

if ($message === '' || mb_strlen($message) < 10) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Cuéntanos brevemente qué necesitas (mínimo 10 caracteres).']);
    exit;
}

// Sanitize header values to prevent CRLF injection
$cleanName = preg_replace('/[\r\n]+/', ' ', $name);
$cleanEmail = preg_replace('/[\r\n]+/', '', $email);
$cleanService = preg_replace('/[\r\n]+/', ' ', $service);

// Destinatario de pruebas (cambiar a info@zerepservices.com cuando el buzón esté activo)
$to = 'raulignaciourbon@gmail.com';
$subject = "Nueva consulta web Zerep Services — {$cleanService}";

$bodyLines = [
    'Nueva solicitud recibida desde zerepservices.com',
    '------------------------------------------------',
    "Nombre: {$cleanName}",
    "Email: {$cleanEmail}",
    'Teléfono: ' . ($phone !== '' ? $phone : 'No indicado'),
    'Empresa: ' . ($company !== '' ? $company : 'No indicada'),
    "División / Servicio: {$cleanService}",
    'Fecha: ' . date('d/m/Y H:i:s'),
    '',
    'Mensaje:',
    $message,
];
$body = implode("\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Zerep Services Web <no-reply@zerepservices.com>',
    "Reply-To: {$cleanName} <{$cleanEmail}>",
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'No se pudo enviar el correo desde el servidor en este momento. Puedes escribirnos directamente a info@zerepservices.com o por WhatsApp.'
    ]);
    exit;
}

echo json_encode([
    'ok' => true,
    'message' => 'Hemos recibido tu consulta. Nuestro equipo en Madrid te responderá muy pronto.'
]);
