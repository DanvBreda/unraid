-- Unraid Dashboard Database Initialization
-- This script creates sample tables for demonstration purposes

USE unraid_dashboard;

-- Create a table to store system snapshots
CREATE TABLE IF NOT EXISTS system_snapshots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    cpu_usage DECIMAL(5,2),
    memory_usage DECIMAL(5,2),
    disk_usage JSON,
    network_stats JSON,
    INDEX idx_timestamp (timestamp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create a table to store container events
CREATE TABLE IF NOT EXISTS container_events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    container_id VARCHAR(255),
    container_name VARCHAR(255),
    event_type ENUM('start', 'stop', 'restart', 'create', 'destroy'),
    status TEXT,
    INDEX idx_container (container_id),
    INDEX idx_timestamp (timestamp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create a table to store alerts
CREATE TABLE IF NOT EXISTS alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    alert_type VARCHAR(50),
    severity ENUM('info', 'warning', 'error', 'critical'),
    message TEXT,
    acknowledged BOOLEAN DEFAULT FALSE,
    acknowledged_at DATETIME NULL,
    INDEX idx_timestamp (timestamp),
    INDEX idx_severity (severity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample alert
INSERT INTO alerts (alert_type, severity, message)
VALUES ('system', 'info', 'Unraid Dashboard database initialized successfully');

-- Create a table for dashboard configuration
CREATE TABLE IF NOT EXISTS dashboard_config (
    config_key VARCHAR(100) PRIMARY KEY,
    config_value TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default configuration
INSERT INTO dashboard_config (config_key, config_value) VALUES
('refresh_interval', '5000'),
('enable_notifications', 'true'),
('theme', 'dark')
ON DUPLICATE KEY UPDATE config_value=VALUES(config_value);

-- Show tables
SHOW TABLES;

SELECT 'Database initialization completed successfully!' as status;
