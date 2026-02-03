<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$root = dirname(__DIR__);
$uploadsDir = $root . DIRECTORY_SEPARATOR . 'uploads';

function respond(int $code, $payload): void {
  http_response_code($code);
  echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}

if (strtoupper($_SERVER['REQUEST_METHOD'] ?? 'POST') !== 'POST') {
  respond(405, ['error' => 'method_not_allowed']);
}

if (!is_dir($uploadsDir)) {
  if (!mkdir($uploadsDir, 0777, true)) {
    respond(500, ['error' => 'uploads_dir_failed']);
  }
}

if (!isset($_FILES['image'])) {
  respond(400, ['error' => 'missing_file']);
}

$f = $_FILES['image'];
if (!is_array($f) || ($f['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
  respond(400, ['error' => 'upload_error']);
}

$tmp = (string)($f['tmp_name'] ?? '');
$size = (int)($f['size'] ?? 0);
if ($tmp === '' || !is_uploaded_file($tmp)) {
  respond(400, ['error' => 'invalid_upload']);
}

if ($size > 6 * 1024 * 1024) {
  respond(400, ['error' => 'file_too_large']);
}

$finfo = finfo_open(FILEINFO_MIME_TYPE);
$mime = $finfo ? finfo_file($finfo, $tmp) : null;
if ($finfo) finfo_close($finfo);

$allowed = [
  'image/jpeg' => 'jpg',
  'image/png' => 'png',
  'image/webp' => 'webp',
];
if (!$mime || !isset($allowed[$mime])) {
  respond(400, ['error' => 'unsupported_type']);
}

$ext = $allowed[$mime];
$name = bin2hex(random_bytes(16)) . '.' . $ext;
$dest = $uploadsDir . DIRECTORY_SEPARATOR . $name;

if (!move_uploaded_file($tmp, $dest)) {
  respond(500, ['error' => 'move_failed']);
}

$urlPath = '/banan/uploads/' . $name;
respond(200, ['url' => $urlPath]);
