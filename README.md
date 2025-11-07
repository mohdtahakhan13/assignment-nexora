# Elegance - Premium E-Commerce Store

A modern, elegant e-commerce application built with the MERN stack featuring luxury products with premium design.

## 🚀 Features

- **Premium Product Catalog**: Browse luxury fashion, smart electronics, and home elegance products
- **Shopping Cart**: Add/remove items with real-time cart updates
- **Checkout System**: Complete purchase flow with order confirmation
- **Order History**: View all past orders with detailed information
- **Responsive Design**: Elegant UI optimized for all devices
- **Search & Filter**: Find products by name or category

## 🛠️ Tech Stack

### Frontend
- React 18.2.0
- React Router 6.20.1
- Tailwind CSS 3.4.0
- Framer Motion (Animations)
- Axios 1.6.2
- Heroicons 2.1.1

### Backend
- Node.js
- Express 4.18.2
- MongoDB
- Mongoose 8.0.3

## 📦 Product Categories

- **👗 Luxury Fashion**: Designer apparel, accessories, and luxury items
- **📱 Smart Electronics**: Premium tech gadgets and electronics
- **🏡 Home Elegance**: Sophisticated home decor and furniture

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone and setup backend**
```bash
cd backend
npm install
```

2. **Setup backend environment**
```bash
# Create .env file with:
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

3. **Seed the database**
```bash
node seedDatabase.js
```

4. **Start backend server**
```bash
node server.js
# Server runs on http://localhost:5000
```

5. **Setup frontend** (new terminal)
```bash
cd frontend
npm install
```

6. **Setup frontend environment**
```bash
# Create .env file with:
REACT_APP_API_URL=http://localhost:5000
```

7. **Start frontend**
```bash
npm start
# App runs on http://localhost:3000
```

## 📁 Project Structure

```
elegance-store/
├── backend/
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── seedDatabase.js   # Database seeder
│   └── server.js         # Express server
│
└── frontend/
    ├── src/
    │   ├── components/   # React components
    │   ├── context/      # State management
    │   ├── pages/        # Page components
    │   └── utils/        # API utilities
    └── public/
```

## 🔌 API Endpoints

- `GET /api/products` - Get all products
- `GET /api/cart` - Get cart items
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:id` - Update cart
- `POST /api/checkout` - Create order
- `GET /api/checkout/orders` - Get orders

## 🎨 Design

- **Color Scheme**: Elegant amber/orange gradient with white theme
- **Animations**: Smooth Framer Motion transitions
- **Typography**: Clean, modern fonts
- **Layout**: Premium card-based design with shadows

## Available Scripts

### Backend
```bash
node server.js          # Start server
node seedDatabase.js    # Seed database
```

### Frontend
```bash
npm start      # Development server
npm run build  # Production build
```

---
## 👤 Author

**Mohd Taha Khan**
- mohdtahakhan13@gmail.com
