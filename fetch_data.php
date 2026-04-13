<?php
require_once 'config.php';

header('Access-Control-Allow-Origin: *');

$type = $_GET['type'] ?? '';
$user_id = $_GET['user_id'] ?? getCurrentUserId();

if (!$user_id || !$type) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing parameters']);
    exit;
}

$pdo = getDB();

switch ($type) {
    case 'checklist':
        $stmt = $pdo->prepare('SELECT items FROM checklists WHERE user_id = ? ORDER BY created_at DESC LIMIT 1');
        $stmt->execute([$user_id]);
        $result = $stmt->fetch();
        echo json_encode($result ? json_decode($result['items'], true) : []);
        break;
        
    case 'simulation':
        $stmt = $pdo->prepare('SELECT score FROM simulations WHERE user_id = ? ORDER BY score DESC LIMIT 1');
        $stmt->execute([$user_id]);
        $result = $stmt->fetch();
        echo json_encode($result ? $result['score'] : 0);
        break;
        
    case 'dashboard':
        $stmt = $pdo->prepare('
            SELECT 
                COALESCE(COUNT(c.id), 0) as checklist_count,
                COALESCE(MAX(s.score), 0) as best_score
            FROM users u
            LEFT JOIN checklists c ON u.id = c.user_id
            LEFT JOIN simulations s ON u.id = s.user_id
            WHERE u.id = ?
        ');
        $stmt->execute([$user_id]);
        echo json_encode($stmt->fetch());
        break;
        
    default:
        echo json_encode(['error' => 'Invalid type']);
}
?>

