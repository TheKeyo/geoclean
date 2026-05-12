# GOE Cleaning - Professional Cleaning Service

A modern, responsive cleaning service website with full-stack Node.js backend and PostgreSQL database, optimized for deployment on Render.com.

## 🌐 Live Demo

- **Frontend**: [https://goe-cleaning.onrender.com](https://goe-cleaning.onrender.com)
- **Admin Panel**: [https://goe-cleaning.onrender.com/admin/admin.html](https://goe-cleaning.onrender.com/admin/admin.html)
- **API Health**: [https://goe-cleaning.onrender.com/api/health](https://goe-cleaning.onrender.com/api/health)

## 🚀 Quick Deploy to Render

### One-Click Deployment
1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Ready for Render deployment"
   git push origin main
   ```

2. **Deploy on Render**:
   - Create PostgreSQL database: `goe-cleaning-db`
   - Create Web Service: `goe-cleaning`
   - Set environment variables (see below)
   - Deploy! 🎉

### Environment Variables
```bash
NODE_ENV=production
DATABASE_URL=postgresql://goe_cleaning_user:BiFprwHkARPUKrrCC5rLdvcJn5ib0SJj@dpg-d76d74c50q8c73aetlog-a.oregon-postgres.render.com/goe_cleaning_db
JWT_SECRET=your_jwt_secret_here
ALLOWED_ORIGINS=https://goe-cleaning-lsgl.onrender.com,https://support.goecleaning.com
```

## 🎯 Features

### Customer Experience
- **Service Calculator**: Instant pricing for different cleaning services
- **Online Booking**: Easy order submission with customer details
- **Portfolio Gallery**: 150+ professional cleaning projects showcase
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Multi-language Support**: Mongolian, Chinese, and English

### Admin Management
- **Secure Authentication**: JWT-based admin login system
- **Order Management**: View, update status, and delete customer orders
- **Business Analytics**: Revenue tracking and order statistics
- **Portfolio Management**: Easy project showcase updates
- **Real-time Updates**: Live order status management

## 🛠 Tech Stack

### Frontend
- **HTML5/CSS3**: Modern, semantic markup
- **JavaScript (ES6+)**: Clean, modular code
- **Lucide Icons**: Professional icon library
- **Responsive Design**: Mobile-first approach

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **PostgreSQL**: Production database
- **JWT**: Secure authentication
- **bcryptjs**: Password hashing

### Security & Performance
- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: API protection
- **Input Validation**: Express-validator

## 📦 Project Structure

```
goecleaning/
├── public/
│   ├── index.html          # Main website
│   ├── admin/
│   │   ├── admin.html      # Admin panel
│   │   └── admin.js        # Admin panel logic
│   ├── style.css           # Styles
│   ├── script.js           # Frontend logic
├── .env.example           # Local environment template
├── .gitignore             # Git ignore rules
├── database-postgresql.sql # Database schema
├── package.json            # Dependencies
├── README.md              # This file
├── server.js               # Node.js server
└── render.yaml             # Render configuration
```

## 🔐 Default Admin Access

- **URL**: `/admin/admin.html`
- **Email**: `ceo@goecleaning.com`
- **Password**: `admin123456`

⚠️ **Important**: Change the default password in production!

## 📊 API Documentation

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify token

### Orders
- `GET /api/orders` - Get all orders (auth required)
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status (auth required)
- `DELETE /api/orders/:id` - Delete order (auth required)

### Portfolio
- `GET /api/portfolio` - Get portfolio items
- `GET /api/portfolio?category=office` - Get filtered portfolio

### Analytics
- `GET /api/analytics` - Get business analytics (auth required)

### Settings
- `GET /api/settings` - Get company settings

### Health Check
- `GET /api/health` - Server health status

## 🎨 Services & Pricing

### Office Cleaning
- **Small Office** (< 50m²): 120,000 MNT
- **Medium Office** (50-100m²): 180,000 MNT  
- **Large Office** (> 100m²): 250,000 MNT

### Residential Cleaning
- **Studio** (< 30m²): 80,000 MNT
- **1-2 Rooms** (30-60m²): 120,000 MNT
- **3+ Rooms** (> 60m²): 180,000 MNT

### Construction Cleaning
- **Small Space** (< 50m²): 150,000 MNT
- **Medium Space** (50-100m²): 250,000 MNT
- **Large Space** (> 100m²): 350,000 MNT

### Window Cleaning
- **Standard Windows**: 50,000 MNT
- **Large Windows**: 80,000 MNT
- **Building Windows**: 150,000 MNT

### Carpet Cleaning
- **Small Carpet** (< 20m²): 60,000 MNT
- **Medium Carpet** (20-40m²): 100,000 MNT
- **Large Carpet** (> 40m²): 150,000 MNT

## 📱 Multi-language Support

The application supports:
- **Mongolian** (default)
- **Chinese** (中文)
- **English**

Language switching is instant and preserves user data.

## 🚀 Local Development

### Prerequisites
- Node.js 18+
- PostgreSQL 13+
- Git

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/goecleaning.git
   cd goecleaning
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up database**
   ```bash
   # Create PostgreSQL database
   createdb goe_cleaning_db
   
   # Import schema
   psql goe_cleaning_db < database-postgresql.sql
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Update DATABASE_URL with your PostgreSQL credentials
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Admin Panel: http://localhost:3000/admin/admin.html
   - API Health: http://localhost:3000/api/health

## 🌐 Render Deployment

### Automatic Deployment

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for Render deployment"
   git push origin main
   ```

2. **Create Render Services**
   - **Web Service**: Connect GitHub repository
   - **PostgreSQL**: Create database instance

3. **Configure Environment Variables**
   ```bash
   DATABASE_URL=postgresql://username:password@host:5432/database
   JWT_SECRET=your_jwt_secret_here
   NODE_ENV=production
   ALLOWED_ORIGINS=https://your-app.onrender.com
   ```

4. **Deploy**
   - Build Command: `npm install`
   - Start Command: `node server.js`

### Manual Database Setup

```bash
# Connect to Render PostgreSQL
psql -h your-render-host -U your-user -d your-database < database-postgresql.sql
```

## 📚 Documentation

- **[DEPLOYMENT.md](./DEPLOYMENT.md)**: Complete deployment guide
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)**: Common issues and solutions
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)**: Complete API reference

## 📞 Contact

- **Company**: GOE Cleaning
- **Phone**: +976 7277 1177
- **Email**: info@goecleaning.com
- **Address**: Улаанбаатар хот, Сүхбаатар дүүрэг, М оффис, 107 тоот

## 📄 License

MIT License - feel free to use this project for your own cleaning service business!

---

**GOE Cleaning** - Professional cleaning services with modern technology. 🧹✨
"# geoclean" 
