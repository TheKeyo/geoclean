-- GOE Cleaning Database Schema - PostgreSQL Version
-- For Render.com deployment
-- PostgreSQL 13+ compatible

-- Create database if it doesn't exist (for local development)
-- CREATE DATABASE IF NOT EXISTS goe_cleaning_db;

-- Connect to the database

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(10) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Orders table for customer orders
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    customer_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255),
    location TEXT NOT NULL,
    service_type VARCHAR(50) NOT NULL,
    service_name VARCHAR(255) NOT NULL,
    area_size DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    scheduled_date TIMESTAMP,
    notes TEXT,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_customer_phone ON orders(phone);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_service_type ON orders(service_type);

-- Portfolio table for project gallery
CREATE TABLE IF NOT EXISTS portfolio (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(20) NOT NULL,
    image_url VARCHAR(500),
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_portfolio_category ON portfolio(category);
CREATE INDEX IF NOT EXISTS idx_portfolio_sort_order ON portfolio(sort_order);

-- Analytics table for business metrics
CREATE TABLE IF NOT EXISTS analytics (
    id SERIAL PRIMARY KEY,
    metric_name VARCHAR(100) NOT NULL,
    metric_value DECIMAL(15,2) NOT NULL,
    metric_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(metric_name, metric_date)
);

CREATE INDEX IF NOT EXISTS idx_analytics_metric_date ON analytics(metric_date);
CREATE INDEX IF NOT EXISTS idx_analytics_metric_name ON analytics(metric_name);

-- Settings table for configuration
CREATE TABLE IF NOT EXISTS settings (
    id SERIAL PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT,
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_settings_setting_key ON settings(setting_key);

-- Insert default admin user (password: admin123456)
INSERT INTO users (email, password, role) VALUES 
('ceo@goecleaning.com', '$2b$12$zVAPOKvZmRrt8o8BK5P/ee3ZMn1r9gLfPsriVXlMl0QBlfeP0tF5K', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Insert default settings
INSERT INTO settings (setting_key, setting_value, description) VALUES 
('company_name', 'GOE Cleaning', 'Company name'),
('company_phone', '+976 7277 1177', 'Company phone number'),
('company_email', 'info@goecleaning.com', 'Company email'),
('company_address', 'Улаанбаатар хот, Сүхбаатар дүүрэг, М оффис, 107 тоот', 'Company address'),
('currency', 'MNT', 'Currency code'),
('timezone', 'Asia/Ulaanbaatar', 'Timezone')
ON CONFLICT (setting_key) DO NOTHING;

-- Insert sample portfolio items (150 items will be added programmatically)
INSERT INTO portfolio (title, description, category, image_url, sort_order) VALUES 
('Оффис цэвэрлэгээ 1', 'Байгууллагын тогтмол цэвэрлэгээ', 'office', '1.jpg', 1),
('Оффис цэвэрлэгээ 2', 'Түргэн тусламжийн цэвэрлэгээ', 'office', '2.jpg', 2),
('Айлын цэвэрлэгээ 1', 'Байшингийн дэглэм цэвэрлэгээ', 'residential', '3.jpg', 3),
('Барилгын цэвэрлэгээ 1', 'Барилгын дараах тохижилт', 'construction', '4.jpg', 4),
('Цонхны цэвэрлэгээ 1', 'Мэдлэгийн төв цонхны цэвэрлэгээ', 'window', '5.jpg', 5),
('Хивсний цэвэрлэгээ 1', 'Гүйлгэмэл хивсний цэвэрлэгээ', 'carpet', '6.jpg', 6)
ON CONFLICT DO NOTHING;

-- Create view for order statistics
CREATE OR REPLACE VIEW order_stats AS
SELECT 
    COUNT(*) as total_orders,
    COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
    COUNT(CASE WHEN status = 'confirmed' THEN 1 END) as confirmed_orders,
    COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_orders,
    COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_orders,
    SUM(CASE WHEN status = 'completed' THEN total_price ELSE 0 END) as total_revenue,
    DATE(created_at) as order_date
FROM orders
GROUP BY DATE(created_at);

-- Create function for generating order numbers
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
    order_num TEXT;
    order_count INTEGER;
BEGIN
    -- Get today's date in YYYYMMDD format
    order_num := TO_CHAR(NOW(), 'YYYYMMDD');
    
    -- Count orders created today
    SELECT COUNT(*) INTO order_count 
    FROM orders 
    WHERE DATE(created_at) = CURRENT_DATE;
    
    -- Generate order number: GOE + YYYYMMDD + 4-digit sequence
    order_num := 'GOE' || order_num || LPAD((order_count + 1)::TEXT, 4, '0');
    
    RETURN order_num;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updating analytics when order status changes
CREATE OR REPLACE FUNCTION update_order_analytics_trigger()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status IS DISTINCT FROM NEW.status AND NEW.status = 'completed' THEN
        INSERT INTO analytics (metric_name, metric_value, metric_date)
        VALUES ('daily_revenue', NEW.total_price, CURRENT_DATE)
        ON CONFLICT (metric_name, metric_date) 
        DO UPDATE SET metric_value = metric_value + EXCLUDED.metric_value;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS update_order_analytics ON orders;

-- Create the trigger
CREATE TRIGGER update_order_analytics
    AFTER UPDATE ON orders
    FOR EACH ROW
    EXECUTE FUNCTION update_order_analytics_trigger();

-- Success message
SELECT 'Database schema created successfully!' as message;