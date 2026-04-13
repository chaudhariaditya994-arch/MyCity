<?php
require_once 'config.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isLoggedIn()) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$type = $input['type'] ?? '';
$user_id = getCurrentUserId();

if (!$type || !$user_id) {
    echo json_encode(['success' => false, 'message' => 'Invalid data']);
    exit;
}

$pdo = getDB();

switch ($type) {
    case 'checklist':
        $items = $input['data'] ?? [];
        $stmt = $pdo->prepare('INSERT INTO checklists (user_id, items, completed_count) VALUES (?, ?, ?)');
        $success = $stmt->execute([$user_id, json_encode($items), count($items)]);
        break;
        
    case 'simulation':
        $data = $input['data'] ?? [];
        $scenario = $data['scenario'] ?? 'general';
        $score = (int)($data['score'] ?? 0);
        $stmt = $pdo->prepare('INSERT INTO simulations (user_id, scenario, score) VALUES (?, ?, ?)');
        $success = $stmt->execute([$user_id, $scenario, $score]);
        break;
        
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid type']);
        exit;
}

echo json_encode([
    'success' => $success ?? false,
    'message' => $success ? 'Data saved' : 'Save failed'
]);
?>

