# Multi-Vendor ECommerce Website for Men's Clothing

A full-stack eCommerce platform built with Next.js, Node.js, Express, MongoDB, and more. Supports multiple user roles: Admin, Vendor, and Customer.

## Features

### User Roles
- **Admin**: Manage users, vendors, products, orders, and categories
- **Vendor**: Add/manage products, view orders, analytics
- **Customer**: Browse products, add to cart, checkout, reviews

### Core Features
- Product catalog with advanced filtering and search
- Shopping cart and checkout
- Multiple payment options (Razorpay, COD)
- Product reviews and ratings
- Wishlist functionality
- Order tracking
- Responsive design with Tailwind CSS

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- React 18
- Redux Toolkit for state management
- Tailwind CSS for styling
- Axios for API calls

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Cloudinary for image uploads
- Razorpay for payments

## Project Structure

```
ecommerce-mens-clothing/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── server.js
└── frontend/
    ├── app/
    ├── components/
    ├── context/
    ├── services/
    └── styles/
```

## Installation

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   FRONTEND_URL=http://localhost:3000
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the frontend directory:
   ```
   NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
   ```

4. Start the frontend development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (vendor only)
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/search` - Search products

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user` - Get user orders
- `GET /api/orders/vendor` - Get vendor orders (vendor only)
- `GET /api/orders/admin` - Get all orders (admin only)
- `PUT /api/orders/:id/status` - Update order status

### Admin
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `GET /api/admin/products` - Get all products
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/orders` - Get all orders
- `POST /api/admin/categories` - Create category
- `GET /api/admin/categories` - Get categories
- `PUT /api/admin/categories/:id` - Update category
- `DELETE /api/admin/categories/:id` - Delete category

### Vendor
- `GET /api/vendor/products` - Get vendor products
- `GET /api/vendor/analytics` - Get vendor analytics

## Usage

1. Register as a user, vendor, or admin
2. Browse products on the homepage
3. Use filters and search to find specific items
4. Add products to cart and proceed to checkout
5. Complete payment using Stripe or other methods
6. Vendors can add and manage their products
7. Admins can manage users, products, and orders

## Deployment

### Backend Deployment
- Deploy to services like Heroku, Vercel, or AWS
- Ensure environment variables are set
- Use a production MongoDB instance

### Frontend Deployment
- Deploy to Vercel or Netlify
- Set environment variables for production
- Build the project: `npm run build`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.