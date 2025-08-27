# SportsFit - E-commerce Website

A full-stack e-commerce website for sports and yoga clothing with React + Vite frontend, Node.js + Express backend, and MongoDB database.

## Features

### User Features
- ✅ User authentication (signup, signin, signout) with JWT
- ✅ Browse products (sports clothes, yoga clothes)
- ✅ Shopping cart and checkout
- ✅ Payment integration (Stripe test mode)
- ✅ User profile management
- ✅ Product ratings and reviews

### Admin Features
- ✅ Product management (CRUD operations)
- ✅ User management
- ✅ Review moderation
- ✅ Order management

### Technical Features
- ✅ MongoDB with Mongoose
- ✅ JWT authentication with role-based access
- ✅ REST API endpoints
- ✅ Responsive design
- ✅ Animations with Framer Motion
- ✅ Modern, minimal UI with light theme

## Project Structure

```
ecommerce-app/
├── backend/                 # Node.js + Express API
│   ├── config/             # Database & environment config
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Authentication & validation
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── utils/             # Helper functions
│   └── uploads/           # File uploads
├── frontend/               # React + Vite frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   ├── hooks/         # Custom hooks
│   │   ├── services/      # API services
│   │   └── utils/         # Helper functions
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/sportsfit-ecommerce
   JWT_SECRET=your-super-secret-jwt-key-here
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. Start backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   ```

4. Start frontend development server:
   ```bash
   npm run dev
   ```

## Usage

1. Backend will run on `http://localhost:5000`
2. Frontend will run on `http://localhost:5173`
3. Access the application at `http://localhost:5173`

### Default Admin Credentials
- Email: admin@sportsfit.com
- Password: admin123

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order

### Reviews
- `POST /api/products/:id/reviews` - Add review
- `DELETE /api/reviews/:id` - Delete review

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT Authentication
- Bcrypt
- Multer (file uploads)
- Stripe (payments)

### Frontend
- React 18
- Vite
- React Router DOM
- Axios
- Framer Motion
- React Hook Form
- Tailwind CSS
- React Icons

## License

MIT License
