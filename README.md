# QuickZ - Event & Food Ordering Platform

QuickZ is a full-stack web application that serves as an event and food ordering platform. It enables users to browse events, add items to cart, place orders, and make secure payments online. The platform includes a customer-facing frontend, an administrative dashboard, and a robust backend API.

##  Features

### Customer Features
- **User Authentication**: Secure registration and login system with JWT tokens
- **Browse Events**: Explore various categories of events and food items
- **Product Details**: View detailed information about each event/item
- **Shopping Cart**: Add, remove, and manage items in the cart
- **Order Placement**: Seamless checkout process with delivery information
- **Payment Integration**: Secure payment processing via Stripe
- **Order Tracking**: View order history and track current orders
- **Supplier Registration**: Become a supplier with eligibility criteria verification

### Admin Features
- **Event Management**: Add, edit, and delete events/products
- **Order Management**: View and manage all customer orders
- **Product Dashboard**: Track and organize product listings
- **Image Upload**: Upload product images with the listings

### Additional Features
- Contact Us page
- About Us section
- Privacy Policy and Terms & Conditions
- Mobile app promotion section
- Responsive design for all devices

##  Project Structure

The project consists of three main components:

```
QuickZ/
├── frontend/     # Customer-facing React application
├── admin/        # Admin dashboard React application
└── backend/      # Node.js/Express API server
```

- **Frontend**: Built with React + Vite, handles the customer interface
- **Admin**: Built with React + Vite, provides administrative controls
- **Backend**: Node.js/Express server with MongoDB for data persistence

##  Tech Stack

### Frontend & Admin
- React 18
- React Router DOM
- Vite
- Axios
- React Toastify
- Stripe.js

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt for password hashing
- Multer for file uploads
- Stripe for payment processing
- Validator for data validation

##  Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (local installation or MongoDB Atlas account)
- **Stripe Account** (for payment processing)

##  Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

##  Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/QuickZ.git
cd QuickZ
```

### 2. Backend Setup
```bash
cd backend
npm install
npm run server
```
The backend server will start on `http://localhost:4000`

### 3. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```
The frontend will start on `http://localhost:5173` (or another available port)

### 4. Admin Panel Setup
Open another terminal:
```bash
cd admin
npm install
npm run dev
```
The admin panel will start on `http://localhost:5174` (or another available port)

##  Usage

1. **Customer Access**: Navigate to the frontend URL to browse events and place orders
2. **Admin Access**: Navigate to the admin URL to manage products and orders
3. **Registration**: Create a new account or login with existing credentials
4. **Browse & Order**: Select items, add to cart, and proceed to checkout
5. **Payment**: Complete payment using Stripe's secure payment gateway
6. **Track Orders**: View your order history and current order status

##  Key Functionalities

### Authentication
- User registration with password encryption
- JWT-based session management
- Protected routes for authenticated users

### Cart Management
- Add/remove items from cart
- Update quantities
- Persistent cart data for logged-in users

### Order Processing
- Delivery information collection
- Order total calculation
- Payment verification
- Order confirmation

### Admin Operations
- CRUD operations for events/products
- Order status management
- Image upload and management

##  Dependencies

### Backend Dependencies
- express
- mongoose
- bcrypt
- jsonwebtoken
- cors
- dotenv
- multer
- stripe
- validator
- nodemon (dev)

### Frontend Dependencies
- react
- react-dom
- react-router-dom
- axios
- @stripe/stripe-js
- react-toastify

---