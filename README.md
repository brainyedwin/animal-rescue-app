# 🐾 KLAUS Animal Rescue Platform - Backend API

Complete RESTful API for the KLAUS Animal Rescue Platform built with Node.js, Express, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Database Models](#database-models)

---

## ✨ Features

- ✅ JWT-based authentication with role-based access control
- ✅ Animal rescue reporting system with image upload
- ✅ Case management with status tracking
- ✅ Animal adoption system
- ✅ Donation management
- ✅ Volunteer registration and management
- ✅ Admin dashboard with comprehensive statistics
- ✅ File upload using Multer
- ✅ Input validation and error handling
- ✅ MongoDB with Mongoose ODM
- ✅ RESTful API design

---

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload
- **Morgan** - HTTP request logger
- **CORS** - Cross-origin resource sharing

---

## 📦 Prerequisites

Before running this application, make sure you have:

1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/

2. **MongoDB Community Server** (v4.4 or higher)
   - Download: https://www.mongodb.com/try/download/community
   - Or use MongoDB Compass: https://www.mongodb.com/products/compass

3. **Postman** (for API testing)
   - Download: https://www.postman.com/downloads/

---

## 🚀 Installation

### Step 1: Clone or Navigate to Project

```bash
cd C:\klaus-backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- express
- mongoose
- dotenv
- bcryptjs
- jsonwebtoken
- multer
- cors
- express-validator
- morgan
- nodemon (dev dependency)

---

## 🔧 Environment Variables

The `.env` file is already created with default values:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGO_URI=mongodb://127.0.0.1:27017/klaus_db

# JWT Configuration
JWT_SECRET=klaus_rescue_secret_key_2024_change_in_production
JWT_EXPIRE=30d

# File Upload Configuration
MAX_FILE_SIZE=5242880
FILE_UPLOAD_PATH=./uploads
```

**Important**: Change `JWT_SECRET` in production!

---

## 🏃 Running the Application

### Step 1: Start MongoDB

**Option A: Using MongoDB Community Server**
```bash
# Windows
net start MongoDB

# Or start MongoDB service from Services app
```

**Option B: Using MongoDB Compass**
- Open MongoDB Compass
- Connect to: `mongodb://127.0.0.1:27017`

### Step 2: Start the Backend Server

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start at: `http://localhost:5000`

You should see:
```
✅ MongoDB Connected: 127.0.0.1
📊 Database: klaus_db

╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🐾  KLAUS Animal Rescue Platform API  🐾          ║
║                                                       ║
║   Server running in development mode                 ║
║   Port: 5000                                         ║
║   URL: http://localhost:5000                         ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### 1. Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user",
  "phone": "1234567890",
  "address": "123 Main St"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### 2. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### 3. Get Current User
```http
GET /api/auth/me
Authorization: Bearer YOUR_JWT_TOKEN
```

---

### Report Endpoints

#### 1. Create Animal Report
```http
POST /api/reports
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: multipart/form-data

{
  "location": {
    "address": "123 Street, City",
    "coordinates": {
      "latitude": 19.0760,
      "longitude": 72.8777
    }
  },
  "description": "Injured dog found near highway",
  "emergencyLevel": "High",
  "animalType": "Dog",
  "image": [FILE]
}
```

#### 2. Get All Reports
```http
GET /api/reports?status=Pending&page=1&limit=10
Authorization: Bearer YOUR_JWT_TOKEN
```

#### 3. Get Single Report
```http
GET /api/reports/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

#### 4. Update Report Status (Admin/Volunteer)
```http
PUT /api/reports/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "status": "Rescued",
  "note": "Animal rescued successfully"
}
```

#### 5. Get Report by Case ID
```http
GET /api/reports/case/RC00001
```

---

### Animal Endpoints

#### 1. Get All Animals
```http
GET /api/animals?type=Dog&adoptionStatus=Available
```

#### 2. Create Animal (Admin/Volunteer)
```http
POST /api/animals
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: multipart/form-data

{
  "name": "Max",
  "type": "Dog",
  "breed": "Labrador",
  "age": "2 years",
  "gender": "Male",
  "health": "Healthy",
  "vaccinated": true,
  "description": "Friendly and playful",
  "image": [FILE]
}
```

#### 3. Update Animal
```http
PUT /api/animals/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

---

### Adoption Endpoints

#### 1. Submit Adoption Request
```http
POST /api/adoptions
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "animalId": "ANIMAL_ID",
  "adopterDetails": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": "123 Main St"
  }
}
```

#### 2. Get All Adoptions (Admin)
```http
GET /api/adoptions?status=Pending
Authorization: Bearer YOUR_JWT_TOKEN
```

#### 3. Update Adoption Status (Admin)
```http
PUT /api/adoptions/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "status": "Approved"
}
```

#### 4. Get My Adoptions
```http
GET /api/adoptions/my/requests
Authorization: Bearer YOUR_JWT_TOKEN
```

---

### Donation Endpoints

#### 1. Create Donation
```http
POST /api/donations
Content-Type: application/json

{
  "donorName": "Jane Smith",
  "donorEmail": "jane@example.com",
  "amount": 1000,
  "purpose": "Medical Care",
  "paymentMethod": "Card",
  "message": "Happy to help!"
}
```

#### 2. Get All Donations (Admin)
```http
GET /api/donations
Authorization: Bearer YOUR_JWT_TOKEN
```

#### 3. Get Donation Statistics (Admin)
```http
GET /api/donations/stats
Authorization: Bearer YOUR_JWT_TOKEN
```

---

### Volunteer Endpoints

#### 1. Register as Volunteer
```http
POST /api/volunteers
Content-Type: application/json

{
  "name": "Mike Johnson",
  "email": "mike@example.com",
  "phone": "9876543210",
  "role": "Rescue",
  "availability": "Weekends",
  "experience": "2 years of animal rescue experience"
}
```

#### 2. Get All Volunteers (Admin)
```http
GET /api/volunteers?status=Active
Authorization: Bearer YOUR_JWT_TOKEN
```

#### 3. Update Volunteer Status (Admin)
```http
PUT /api/volunteers/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "status": "Approved"
}
```

---

### Dashboard Endpoints

#### 1. Get Dashboard Statistics (Admin)
```http
GET /api/dashboard/stats
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "data": {
    "rescueCases": {
      "total": 150,
      "active": 45,
      "completed": 100,
      "pending": 5
    },
    "animals": {
      "total": 80,
      "available": 30,
      "adopted": 50
    },
    "donations": {
      "total": 200,
      "amount": 500000
    },
    "volunteers": {
      "total": 50,
      "active": 35,
      "pending": 5
    }
  }
}
```

#### 2. Get Monthly Statistics (Admin)
```http
GET /api/dashboard/monthly
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📁 Project Structure

```
klaus-backend/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── reportController.js   # Report management
│   ├── animalController.js   # Animal management
│   ├── adoptionController.js # Adoption logic
│   ├── donationController.js # Donation handling
│   ├── volunteerController.js# Volunteer management
│   └── dashboardController.js# Dashboard statistics
├── middleware/
│   ├── auth.js              # JWT authentication
│   ├── error.js             # Error handler
│   └── upload.js            # File upload (Multer)
├── models/
│   ├── User.js              # User model
│   ├── AnimalReport.js      # Report model
│   ├── Animal.js            # Animal model
│   ├── Adoption.js          # Adoption model
│   ├── Donation.js          # Donation model
│   └── Volunteer.js         # Volunteer model
├── routes/
│   ├── auth.js              # Auth routes
│   ├── reports.js           # Report routes
│   ├── animals.js           # Animal routes
│   ├── adoptions.js         # Adoption routes
│   ├── donations.js         # Donation routes
│   ├── volunteers.js        # Volunteer routes
│   └── dashboard.js         # Dashboard routes
├── uploads/                 # Uploaded files
├── .env                     # Environment variables
├── .gitignore              # Git ignore file
├── package.json            # Dependencies
├── server.js               # Entry point
└── README.md               # Documentation
```

---

## 🗄️ Database Models

### User
- name, email, password (hashed)
- role: user, volunteer, admin
- phone, address

### AnimalReport
- caseId (auto-generated: RC00001)
- reportedBy (User reference)
- location (address, coordinates)
- description, emergencyLevel
- status: Pending, Rescued, Under Treatment, Closed
- image, notes

### Animal
- name, type, breed, age, gender
- health, vaccinated, neutered
- adoptionStatus: Available, Pending, Adopted
- image, description

### Adoption
- animal (Animal reference)
- adopter (User reference)
- adopterDetails
- status: Pending, Approved, Rejected, Completed

### Donation
- donor (User reference)
- donorName, donorEmail, amount
- purpose, paymentMethod
- transactionId (auto-generated)
- status: Pending, Completed, Failed

### Volunteer
- user (User reference)
- name, email, phone
- role: Rescue, Social Media, Events, etc.
- availability, experience
- status: Pending, Approved, Active, Inactive

---

## 🔐 User Roles

1. **user** - Can report animals, adopt, donate
2. **volunteer** - Can manage reports and animals
3. **admin** - Full access to all features

---

## 🧪 Testing with Postman

1. Import the API endpoints into Postman
2. Create an environment with:
   - `base_url`: http://localhost:5000/api
   - `token`: (will be set after login)

3. Test flow:
   - Register a user
   - Login and save the token
   - Use token in Authorization header for protected routes

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running
```bash
net start MongoDB
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change PORT in .env or kill the process using port 5000

### File Upload Error
**Solution**: Make sure `uploads/` folder exists and has write permissions

---

## 📝 Notes

- All passwords are hashed using bcrypt
- JWT tokens expire in 30 days (configurable)
- File uploads are limited to 5MB
- Only image files (jpg, jpeg, png, gif) are allowed
- Case IDs are auto-generated (RC00001, RC00002, etc.)
- Transaction IDs are auto-generated for donations

---

## 🚀 Deployment

For production deployment:

1. Set `NODE_ENV=production` in .env
2. Use a cloud MongoDB (MongoDB Atlas)
3. Set strong JWT_SECRET
4. Use environment variables for sensitive data
5. Enable HTTPS
6. Set up proper CORS origins

---

## 📄 License

MIT License - Free to use for learning and production

---

## 🤝 Support

For issues or questions:
- Check the troubleshooting section
- Review API documentation
- Test with Postman

---

**Built with ❤️ for animals in need** 🐾

*Rescue. Rehabilitate. Rehome.*
