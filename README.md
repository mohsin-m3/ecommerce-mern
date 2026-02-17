# 🛒 MERN E-Commerce Web Application

A full-stack E-Commerce web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js).  
This project demonstrates authentication, role-based access control, product management, cart functionality, order processing, and Docker-based deployment.

---

## 🚀 Features

### 👤 Authentication & Authorization
- JWT-based authentication
- Secure password hashing using bcrypt
- Role-based access control (Admin & User)
- Protected routes

### 🛍 Product Management
- View all products
- View product details
- Admin can create, update, and delete products
- MongoDB indexing for optimized performance

### 🛒 Cart & Order System
- Add to cart functionality
- Order placement
- View user orders
- Secure API endpoints

### ⚙ Backend
- RESTful APIs using Express.js
- MongoDB with Mongoose ODM
- Middleware-based error handling
- Secure environment variables

### 🎨 Frontend
- React.js with functional components & hooks
- Axios for API communication
- React Router for navigation
- Responsive UI layout

### 🐳 DevOps
- Dockerized backend and frontend
- Docker Compose setup
- Environment-based configuration

---

## 🛠 Tech Stack

**Frontend**
- React.js
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

**DevOps & Deployment**
- Docker
- Docker Compose

---

## 📁 Project Structure

ecommerce-mern/
│
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── server.js
│
├── frontend/
│ ├── src/
│ ├── public/
│
├── docker-compose.yml
└── README.md

Setup Backend
cd backend
npm install


Create .env file inside backend:

MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret


Run backend:

npm run dev

3️⃣ Setup Frontend

Open new terminal:

cd frontend
npm install
npm start


Frontend runs on:

http://localhost:3000


Backend runs on:

http://localhost:5000

🐳 Run With Docker

From root folder:

docker-compose up --build

🔐 API Endpoints
User Routes
POST   /api/users/register
POST   /api/users/login

Product Routes
GET    /api/products
GET    /api/products/:id
POST   /api/products (Admin)
PUT    /api/products/:id (Admin)
DELETE /api/products/:id (Admin)

Order Routes
POST   /api/orders
GET    /api/orders/myorders
