<?php
require_once 'api/db_connect.php';

try {
    $stmt = $conn->query("SHOW TABLES");
    $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
    
    if (empty($tables)) {
        echo "Database connected, but NO TABLES found.";
    } else {
        echo "Tables found in 'banan_db':\n";
        foreach ($tables as $table) {
            echo "- " . $table . "\n";
        }
    }
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
