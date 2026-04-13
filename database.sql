-- Database schema for City Survival - Sangamner Edition
-- Create database first, then run this SQL
-- Compatible with MySQL (XAMPP/phpMyAdmin)

CREATE DATABASE IF NOT EXISTS city_survival;
USE city_survival;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL
);

-- User checklists (JSON format)
CREATE TABLE checklists (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    items JSON NOT NULL,
    completed_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Simulation scores
CREATE TABLE simulations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    scenario VARCHAR(100) NOT NULL,
    score INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Sample data
INSERT INTO users (username, email, password_hash) VALUES 
('demo', 'demo@sangamner.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'); -- password: password

-- Indexes for performance
CREATE INDEX idx_user_checklist ON checklists(user_id);
CREATE INDEX idx_user_simulation ON simulations(user_id);

-- Views for dashboard
CREATE VIEW user_dashboard AS
SELECT 
    u.id,
    u.username,
    COUNT(c.id) as checklist_count,
    MAX(s.score) as best_simulation_score,
    AVG(s.score) as avg_simulation_score
FROM users u
LEFT JOIN checklists c ON u.id = c.user_id
LEFT JOIN simulations s ON u.id = s.user_id
GROUP BY u.id;

-- End of schema
-- To import: phpMyAdmin > city_survival > Import > Choose this file

