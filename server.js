const express = require('express');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc:    ["'self'"],
            styleSrc:      ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc:       ["'self'", "https://fonts.gstatic.com"],
            imgSrc:        ["'self'", "data:", "https:"],
            scriptSrc:     ["'self'", "'unsafe-inline'", "https://unpkg.com", "https://cdnjs.cloudflare.com"],
            scriptSrcAttr: ["'unsafe-inline'"],
            connectSrc:    ["'self'", "https://unpkg.com"],
            frameSrc:      ["https://www.google.com"]
        }
    }
}));

// CORS
const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',')
    : ['http://localhost:3000'];

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
    optionsSuccessStatus: 200
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: { error: 'Too many requests, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false
});

app.use('/api', limiter);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static('public'));

// Database
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

// Auto-initialize database schema
async function initDatabase() {
    const client = await pool.connect();
    try {
        await client.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(10) DEFAULT 'admin',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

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

            CREATE TABLE IF NOT EXISTS portfolio (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                category VARCHAR(20) NOT NULL,
                image_url VARCHAR(500),
                sort_order INTEGER DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS settings (
                id SERIAL PRIMARY KEY,
                setting_key VARCHAR(100) NOT NULL UNIQUE,
                setting_value TEXT,
                description TEXT,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS analytics (
                id SERIAL PRIMARY KEY,
                metric_name VARCHAR(100) NOT NULL,
                metric_value DECIMAL(15,2) NOT NULL,
                metric_date DATE NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(metric_name, metric_date)
            );
        `);

        // Seed default admin user
        await client.query(`
            INSERT INTO users (email, password, role) VALUES 
            ('ceo@goecleaning.com', '$2b$12$zVAPOKvZmRrt8o8BK5P/ee3ZMn1r9gLfPsriVXlMl0QBlfeP0tF5K', 'admin')
            ON CONFLICT (email) DO NOTHING;
        `);

        // Seed default settings
        await client.query(`
            INSERT INTO settings (setting_key, setting_value, description) VALUES 
            ('company_name', 'GOE Cleaning', 'Company name'),
            ('currency', 'MNT', 'Currency code'),
            ('timezone', 'Asia/Ulaanbaatar', 'Timezone')
            ON CONFLICT (setting_key) DO NOTHING;
        `);

        console.log('✅ Database schema initialized');
    } catch (err) {
        console.error('❌ Schema init failed:', err.message);
        throw err;
    } finally {
        client.release();
    }
}

pool.connect()
    .then(() => {
        console.log('✅ Database connected');
        return initDatabase();
    })
    .then(() => {
        app.listen(PORT, () => {
            console.log(`🚀 GOE Cleaning running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ Startup failed:', err.message);
        process.exit(1);
    });

// ── Middleware ────────────────────────────────────────────────────────────────

function authenticateToken(req, res, next) {
    const token = (req.headers['authorization'] || '').split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access token required' });

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid or expired token' });
        req.user = user;
        next();
    });
}

function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ error: 'Validation failed', details: errors.array() });
    }
    next();
}

function generateOrderNumber() {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `GOE${date}${random}`;
}

// ── Health ────────────────────────────────────────────────────────────────────

app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// ── Auth ──────────────────────────────────────────────────────────────────────

app.post('/api/auth/login', [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 })
], handleValidationErrors, async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = result.rows[0];
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
        );

        res.json({ success: true, token, user: { id: user.id, email: user.email, role: user.role } });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/auth/verify', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query('SELECT id, email, role FROM users WHERE id = $1', [req.user.id]);
        if (result.rows.length === 0) return res.status(401).json({ error: 'User not found' });
        res.json({ success: true, user: result.rows[0] });
    } catch (err) {
        console.error('Verify error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// ── Orders ────────────────────────────────────────────────────────────────────

// GET all orders (admin only)
app.get('/api/orders', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
        res.json({
            success: true,
            orders: result.rows.map(normalizeOrder)
        });
    } catch (err) {
        console.error('Get orders error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET single order (admin only)
app.get('/api/orders/:id', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM orders WHERE id = $1', [req.params.id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Order not found' });
        res.json({ success: true, order: normalizeOrder(result.rows[0]) });
    } catch (err) {
        console.error('Get order error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST create order (public — customers submit from the website)
app.post('/api/orders', [
    body('customerName').trim().isLength({ min: 2 }),
    body('phone').trim().isLength({ min: 6 }),
    body('location').trim().isLength({ min: 2 }),
    body('serviceType').isIn(['apartment', 'construction', 'office', 'carpet', 'sofa', 'planned']),
    body('serviceName').trim().isLength({ min: 2 }),
    body('areaSize').isFloat({ min: 0 }),
    body('totalPrice').isFloat({ min: 0 })
], handleValidationErrors, async (req, res) => {
    try {
        const {
            customerName, phone, email, location,
            serviceType, serviceName, areaSize, totalPrice,
            scheduledDate, notes
        } = req.body;

        const orderNumber = generateOrderNumber();

        const result = await pool.query(`
            INSERT INTO orders (
                order_number, customer_name, phone, email, location,
                service_type, service_name, area_size, total_price,
                scheduled_date, notes
            ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
            RETURNING *
        `, [
            orderNumber, customerName, phone, email || null, location,
            serviceType, serviceName, areaSize, totalPrice,
            scheduledDate || null, notes || null
        ]);

        res.status(201).json({ success: true, order: normalizeOrder(result.rows[0]) });
    } catch (err) {
        console.error('Create order error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// PUT update order status (admin only)
app.put('/api/orders/:id', authenticateToken, [
    body('status').isIn(['pending', 'confirmed', 'completed', 'cancelled'])
], handleValidationErrors, async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const result = await pool.query(
            'UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
            [status, id]
        );

        if (result.rows.length === 0) return res.status(404).json({ error: 'Order not found' });

        res.json({ success: true, order: normalizeOrder(result.rows[0]) });
    } catch (err) {
        console.error('Update order error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// DELETE order (admin only)
app.delete('/api/orders/:id', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query('DELETE FROM orders WHERE id = $1', [req.params.id]);
        if (result.rowCount === 0) return res.status(404).json({ error: 'Order not found' });
        res.json({ success: true, message: 'Order deleted' });
    } catch (err) {
        console.error('Delete order error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// ── Portfolio ─────────────────────────────────────────────────────────────────

// GET portfolio items (public)
app.get('/api/portfolio', async (req, res) => {
    try {
        const { category } = req.query;
        let query = 'SELECT * FROM portfolio ORDER BY sort_order ASC, id ASC';
        let params = [];

        if (category && category !== 'all') {
            query = 'SELECT * FROM portfolio WHERE category = $1 ORDER BY sort_order ASC, id ASC';
            params = [category];
        }

        const result = await pool.query(query, params);
        res.json({ success: true, portfolio: result.rows });
    } catch (err) {
        console.error('Get portfolio error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// ── Analytics ─────────────────────────────────────────────────────────────────

app.get('/api/analytics', authenticateToken, async (req, res) => {
    try {
        const overview = await pool.query(`
            SELECT
                COUNT(*)                                                          AS total_orders,
                COUNT(CASE WHEN status = 'pending'   THEN 1 END)                 AS pending_orders,
                COUNT(CASE WHEN status = 'confirmed' THEN 1 END)                 AS confirmed_orders,
                COUNT(CASE WHEN status = 'completed' THEN 1 END)                 AS completed_orders,
                COUNT(CASE WHEN status = 'cancelled' THEN 1 END)                 AS cancelled_orders,
                COALESCE(SUM(CASE WHEN status = 'completed' THEN total_price END), 0) AS total_revenue
            FROM orders
        `);

        const monthly = await pool.query(`
            SELECT
                TO_CHAR(created_at, 'YYYY-MM') AS month,
                COUNT(*)                        AS order_count,
                COALESCE(SUM(CASE WHEN status = 'completed' THEN total_price END), 0) AS revenue
            FROM orders
            WHERE created_at >= NOW() - INTERVAL '12 months'
            GROUP BY TO_CHAR(created_at, 'YYYY-MM')
            ORDER BY month DESC
        `);

        const byService = await pool.query(`
            SELECT
                service_type,
                COUNT(*)        AS order_count,
                AVG(total_price) AS avg_price,
                SUM(total_price) AS total_revenue
            FROM orders
            GROUP BY service_type
            ORDER BY order_count DESC
        `);

        const o = overview.rows[0];
        res.json({
            success: true,
            analytics: {
                overview: {
                    totalOrders:     parseInt(o.total_orders),
                    pendingOrders:   parseInt(o.pending_orders),
                    confirmedOrders: parseInt(o.confirmed_orders),
                    completedOrders: parseInt(o.completed_orders),
                    cancelledOrders: parseInt(o.cancelled_orders),
                    totalRevenue:    parseFloat(o.total_revenue)
                },
                monthly: monthly.rows.map(r => ({
                    month:      r.month,
                    orderCount: parseInt(r.order_count),
                    revenue:    parseFloat(r.revenue)
                })),
                byService: byService.rows.map(r => ({
                    serviceType:  r.service_type,
                    orderCount:   parseInt(r.order_count),
                    avgPrice:     parseFloat(r.avg_price),
                    totalRevenue: parseFloat(r.total_revenue)
                }))
            }
        });
    } catch (err) {
        console.error('Analytics error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// ── Helpers ───────────────────────────────────────────────────────────────────

// Normalize DB snake_case row → camelCase for frontend
function normalizeOrder(row) {
    return {
        id:            row.id,
        orderNumber:   row.order_number,
        customerName:  row.customer_name,
        phone:         row.phone,
        email:         row.email,
        location:      row.location,
        serviceType:   row.service_type,
        serviceName:   row.service_name,
        areaSize:      parseFloat(row.area_size),
        totalPrice:    parseFloat(row.total_price),
        scheduledDate: row.scheduled_date,
        notes:         row.notes,
        status:        row.status,
        createdAt:     row.created_at,
        updatedAt:     row.updated_at
    };
}

// ── Fallback ──────────────────────────────────────────────────────────────────

app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use('/api/*', (req, res) => {
    res.status(404).json({ error: 'API route not found' });
});

app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// ── Start ─────────────────────────────────────────────────────────────────────

// app.listen(PORT, () => {
//     console.log(`🚀 GOE Cleaning running on port ${PORT}`);
//     console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
//     console.log(`🌐 Frontend: http://localhost:${PORT}`);
//     console.log(`❤️  Health: http://localhost:${PORT}/api/health`);
// });

// Graceful shutdown
function shutdown() {
    console.log('Shutting down gracefully...');
    pool.end(() => process.exit(0));
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

module.exports = app;