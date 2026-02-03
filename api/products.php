<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$root = dirname(__DIR__);
$dataFile = $root . DIRECTORY_SEPARATOR . 'data' . DIRECTORY_SEPARATOR . 'products.json';

function read_json_body(): array {
  $raw = file_get_contents('php://input');
  if ($raw === false) return [];
  $decoded = json_decode($raw, true);
  return is_array($decoded) ? $decoded : [];
}

function sanitize_product(array $p): array {
  $id = isset($p['id']) ? (int)$p['id'] : 0;
  $name = trim((string)($p['name'] ?? ''));
  $category = trim((string)($p['category'] ?? ''));
  $size = trim((string)($p['size'] ?? ''));
  $price = isset($p['price']) ? (int)$p['price'] : 0;
  $image = trim((string)($p['image'] ?? ''));
  return [
    'id' => $id,
    'name' => $name,
    'price' => $price,
    'category' => $category,
    'size' => $size,
    'image' => $image !== '' ? $image : null,
  ];
}

function load_products(string $dataFile): array {
  if (!file_exists($dataFile)) return [];
  $raw = file_get_contents($dataFile);
  if ($raw === false) return [];
  $decoded = json_decode($raw, true);
  return is_array($decoded) ? $decoded : [];
}

function save_products(string $dataFile, array $products): bool {
  $dir = dirname($dataFile);
  if (!is_dir($dir)) return false;
  $json = json_encode(array_values($products), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
  if ($json === false) return false;
  $tmp = $dataFile . '.tmp';
  if (file_put_contents($tmp, $json, LOCK_EX) === false) return false;
  return rename($tmp, $dataFile);
}

function respond(int $code, $payload): void {
  http_response_code($code);
  echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

if ($method === 'GET') {
  respond(200, load_products($dataFile));
}

if ($method === 'POST') {
  $body = read_json_body();
  $products = load_products($dataFile);
  $clean = sanitize_product($body);
  if ($clean['name'] === '' || $clean['price'] <= 0 || $clean['category'] === '' || $clean['size'] === '') {
    respond(400, ['error' => 'invalid_product']);
  }
  $maxId = 0;
  foreach ($products as $p) {
    $maxId = max($maxId, (int)($p['id'] ?? 0));
  }
  $clean['id'] = $maxId + 1;
  array_unshift($products, $clean);
  if (!save_products($dataFile, $products)) {
    respond(500, ['error' => 'save_failed']);
  }
  respond(200, $clean);
}

if ($method === 'DELETE') {
  $body = read_json_body();
  $id = (int)($body['id'] ?? 0);
  if ($id <= 0) respond(400, ['error' => 'invalid_id']);
  $products = load_products($dataFile);
  $before = count($products);
  $products = array_values(array_filter($products, fn($p) => (int)($p['id'] ?? 0) !== $id));
  if ($before === count($products)) {
    respond(404, ['error' => 'not_found']);
  }
  if (!save_products($dataFile, $products)) {
    respond(500, ['error' => 'save_failed']);
  }
  respond(200, ['ok' => true]);
}

respond(405, ['error' => 'method_not_allowed']);
