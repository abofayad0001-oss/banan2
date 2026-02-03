<?php
require_once 'db_connect.php';

header('Content-Type: application/json');

$email = $_GET['email'] ?? '';

if (empty($email)) {
    echo json_encode(['success' => false, 'message' => 'Email required']);
    exit;
}

try {
    // Get User ID
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user) {
        echo json_encode(['success' => false, 'orders' => []]);
        exit;
    }

    // Get Orders
    $stmt = $conn->prepare("
        SELECT id, total, status, created_at, payment_method 
        FROM orders 
        WHERE user_id = ? 
        ORDER BY created_at DESC
    ");
    $stmt->execute([$user['id']]);
    $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Get Items for each order (Basic N+1 query for simplicity in small app, or join)
    // Using simple loop for clarity
    foreach ($orders as &$order) {
        $stmtItems = $conn->prepare("SELECT product_name, quantity, price FROM order_items WHERE order_id = ?");
        $stmtItems->execute([$order['id']]);
        $order['items'] = $stmtItems->fetchAll(PDO::FETCH_ASSOC);
    }

    echo json_encode(['success' => true, 'orders' => $orders]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'orders' => [], 'error' => $e->getMessage()]);
}
?>
