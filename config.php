<?php
// Database configuration for City Survival Sangamner
// XAMPP default: localhost, root, no password

define('DB_HOST', 'localhost');
define('DB_NAME', 'city_survival');
define('DB_USER', 'root');
define('DB_PASS', '');

// Create connection
function getDB() {
    try {
        $pdo = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]
        );
        return $pdo;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database connection failed']);
        exit;
    }
}

// Start session if not started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Helper: Check if logged in
function isLoggedIn() {
    return isset($_SESSION['user_id']);
}

// Helper: Get current user ID
function getCurrentUserId() {
    return $_SESSION['user_id'] ?? null;
}

// Helper: Hash password
function hashPassword($password) {
    return password_hash($password, PASSWORD_DEFAULT);
}

// Helper: Verify password
function verifyPassword($password, $hash) {
    return password_verify($password, $hash);
}

header('Content-Type: application/json');
?>

