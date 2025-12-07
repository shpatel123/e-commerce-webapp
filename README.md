# GreenCart - E-Commerce Web Application

A full-stack e-commerce application built with Next.js 15+, featuring user authentication, product management, shopping cart, and secure checkout integration.

## 🚀 Key Features

- **User Authentication**: Secure login and registration using JWT and Bcrypt.
- **Product Management**: Browse, search, and view product details with image swipers.
- **Seller Dashboard**: Admin interface for managing products and inventory.
- **Shopping Cart**: Add items, adjust quantities, and manage cart state.
- **Order System**: Checkout process with Stripe integration and order history tracking.
- **Address Management**: Save and manage shipping addresses.
- **Responsive Design**: Modern UI built with Tailwind CSS, fully responsive across devices.

## 🛠️ Tech Stack & Dependencies

**Frontend:**
- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **Lucide React** (Icons)
- **Swiper** (Carousels)

**Backend:**
- **Next.js API Routes** (Serverless functions)
- **Mongoose** (MongoDB ODM)
- **JSONWebToken (JWT)** & **Bcryptjs** (Authentication)
- **Cloudinary** (Image Management)
- **Stripe** (Payment Processing)

**Testing:**
- **Jest** (Testing Framework)

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB instance (Local or Atlas)
- Cloudinary Account
- Stripe Account

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd next-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory (based on `env-example`):
   ```env
   # Core
   NODE_ENV="development"
   JWT_SECRET="your_jwt_secret"
   NEXT_PUBLIC_CURRENCY="$"

   # Database
   MONGODB_URI="your_mongodb_connection_string"

   # Admin / Seeding (Optional)
   SELLER_EMAIL="admin@gmail.com"
   SELLER_PASSWORD="admin123"

   # External Services
   CLOUDINARY_CLOUD_NAME="your_cloud_name"
   CLOUDINARY_API_KEY="your_api_key"
   CLOUDINARY_API_SECRET="your_api_secret"
   ```

4. **Run the application:**
   ```bash
   npm run dev
   ```
   Access the app at `http://localhost:3000`.

## 🗄️ Database Configuration

This application uses **MongoDB** with **Mongoose**.
- Ensure your `MONGODB_URI` includes the database name (e.g., `.../greencart`).
- No manual migration commands are needed; Mongoose Schemas define the structure automatically upon connection.

## 🧪 Testing

This project uses **Jest** for automated testing.

### Running Tests
To run the test suite:
```bash
npm run test
```

### Checks
The current test suite verifies:
- **Authentication API**: Validates login flows, finding users, and password matching logic (`/api/user/login`).

## 📍 Route Summary

### Frontend Pages
| Route | Description |
|-------|-------------|
| `/` | Home page |
| `/products` | Product catalog |
| `/product/[id]` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | Order checkout |
| `/my-orders` | User order history |
| `/seller` | Seller/Admin dashboard |

### API Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/user/register` | POST | Register new user |
| `/api/user/login` | POST | User login |
| `/api/product` | GET, POST | Manage products |
| `/api/cart` | GET, POST | Manage cart items |
| `/api/order` | POST, GET | Create/view orders |
