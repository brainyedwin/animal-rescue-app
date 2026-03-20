# 🚀 KLAUS Backend - Complete Setup Guide

Step-by-step guide to get the KLAUS Animal Rescue Platform backend running on your local machine.

---

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **Node.js** installed (v14 or higher)
- [ ] **MongoDB** installed (Community Server or Compass)
- [ ] **Postman** installed (for API testing)
- [ ] **Code Editor** (VS Code recommended)

---

## 🔧 Step-by-Step Setup

### Step 1: Install Node.js

1. Download from: https://nodejs.org/
2. Choose LTS version
3. Run installer with default settings
4. Verify installation:
```bash
node --version
npm --version
```

---

### Step 2: Install MongoDB

**Option A: MongoDB Community Server**

1. Download from: https://www.mongodb.com/try/download/community
2. Run installer
3. Choose "Complete" installation
4. Install as Windows Service
5. Start MongoDB service:
```bash
net start MongoDB
```

**Option B: MongoDB Compass (GUI)**

1. Download from: https://www.mongodb.com/products/compass
2. Install and open
3. Connect to: `mongodb://127.0.0.1:27017`
4. Create database: `klaus_db`

---

### Step 3: Navigate to Project

```bash
cd C:\klaus-backend
```

---

### Step 4: Install Dependencies

```bash
npm install
```

This installs:
- express (web framework)
- mongoose (MongoDB ODM)
- jsonwebtoken (authentication)
- bcryptjs (password hashing)
- multer (file upload)
- cors (cross-origin requests)
- dotenv (environment variables)
- morgan (logging)
- nodemon (auto-restart)

**Wait for installation to complete (~2-3 minutes)**

---

### Step 5: Verify Environment Variables

Check `.env` file exists with:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/klaus_db
JWT_SECRET=klaus_rescue_secret_key_2024_change_in_production
JWT_EXPIRE=30d
MAX_FILE_SIZE=5242880
FILE_UPLOAD_PATH=./uploads
```

---

### Step 6: Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**Or check if running:**
- Open Services (Win + R, type `services.msc`)
- Find "MongoDB Server"
- Status should be "Running"

---

### Step 7: Start the Backend Server

**Development mode (recommended):**
```bash
npm run dev
```

**Or use the quick start script:**
```bash
start.bat
```

**Production mode:**
```bash
npm start
```

---

### Step 8: Verify Server is Running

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

### Step 9: Test the API

Open browser and go to:
```
http://localhost:5000
```

You should see:
```json
{
  "success": true,
  "message": "KLAUS Animal Rescue API",
  "version": "1.0.0",
  "endpoints": {
    "auth": "/api/auth",
    "reports": "/api/reports",
    "animals": "/api/animals",
    "adoptions": "/api/adoptions",
    "donations": "/api/donations",
    "volunteers": "/api/volunteers",
    "dashboard": "/api/dashboard"
  }
}
```

---

### Step 10: Test with Postman

1. Open Postman
2. Create new request
3. Test registration:

**POST** `http://localhost:5000/api/auth/register`

**Body (JSON):**
```json
{
  "name": "Admin User",
  "email": "admin@klaus.com",
  "password": "admin123",
  "role": "admin"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "Admin User",
    "email": "admin@klaus.com",
    "role": "admin"
  }
}
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Node.js is installed
- [ ] MongoDB is running
- [ ] Dependencies are installed
- [ ] Server starts without errors
- [ ] Can access http://localhost:5000
- [ ] Can register a user via Postman
- [ ] Can login and receive JWT token
- [ ] Database `klaus_db` is created in MongoDB

---

## 🗂️ Project Structure Overview

```
klaus-backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/              # Business logic
│   ├── authController.js
│   ├── reportController.js
│   ├── animalController.js
│   ├── adoptionController.js
│   ├── donationController.js
│   ├── volunteerController.js
│   └── dashboardController.js
├── middleware/               # Custom middleware
│   ├── auth.js              # JWT verification
│   ├── error.js             # Error handling
│   └── upload.js            # File upload
├── models/                   # Database schemas
│   ├── User.js
│   ├── AnimalReport.js
│   ├── Animal.js
│   ├── Adoption.js
│   ├── Donation.js
│   └── Volunteer.js
├── routes/                   # API routes
│   ├── auth.js
│   ├── reports.js
│   ├── animals.js
│   ├── adoptions.js
│   ├── donations.js
│   ├── volunteers.js
│   └── dashboard.js
├── uploads/                  # Uploaded files
├── .env                      # Environment variables
├── server.js                 # Entry point
└── package.json              # Dependencies
```

---

## 🎯 Quick Commands Reference

```bash
# Install dependencies
npm install

# Start development server (auto-restart)
npm run dev

# Start production server
npm start

# Check MongoDB status
net start MongoDB

# Stop MongoDB
net stop MongoDB
```

---

## 🔍 Troubleshooting

### Problem: MongoDB Connection Error

**Error:**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**
1. Start MongoDB service:
```bash
net start MongoDB
```

2. Check if MongoDB is installed:
```bash
mongo --version
```

3. Verify MongoDB is running in Services

---

### Problem: Port 5000 Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**
1. Change PORT in `.env` to 5001
2. Or kill process using port 5000:
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

### Problem: Module Not Found

**Error:**
```
Error: Cannot find module 'express'
```

**Solution:**
```bash
npm install
```

---

### Problem: JWT Token Invalid

**Error:**
```
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

**Solutions:**
1. Check Authorization header format:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

2. Make sure token is not expired
3. Re-login to get new token

---

### Problem: File Upload Fails

**Error:**
```
Error: ENOENT: no such file or directory, open './uploads/...'
```

**Solution:**
Make sure `uploads/` folder exists:
```bash
mkdir uploads
```

---

## 📚 Next Steps

After successful setup:

1. **Read API Documentation**: Check `README.md`
2. **Test All Endpoints**: Follow `API_TESTING_GUIDE.md`
3. **Create Sample Data**: Use Postman to create test data
4. **Connect Frontend**: Update frontend API URL to `http://localhost:5000/api`
5. **Explore Database**: Use MongoDB Compass to view data

---

## 🔐 Security Notes

For production deployment:

1. **Change JWT_SECRET** to a strong random string
2. **Use environment variables** for sensitive data
3. **Enable HTTPS**
4. **Set up proper CORS** origins
5. **Use MongoDB Atlas** (cloud database)
6. **Add rate limiting**
7. **Implement input sanitization**
8. **Add request validation**

---

## 📊 Database Collections

After running the API, these collections will be created:

- `users` - User accounts
- `animalreports` - Rescue cases
- `animals` - Animals for adoption
- `adoptions` - Adoption requests
- `donations` - Donation records
- `volunteers` - Volunteer registrations

---

## 🎓 Learning Resources

- **Express.js**: https://expressjs.com/
- **MongoDB**: https://docs.mongodb.com/
- **Mongoose**: https://mongoosejs.com/
- **JWT**: https://jwt.io/
- **Postman**: https://learning.postman.com/

---

## 💡 Development Tips

1. **Use nodemon** for auto-restart during development
2. **Check server logs** for errors
3. **Use MongoDB Compass** to view database
4. **Test with Postman** before connecting frontend
5. **Keep .env file secure** (never commit to git)
6. **Use meaningful commit messages**
7. **Comment complex logic**
8. **Follow REST API conventions**

---

## 🎉 Success!

If you see the server running and can make API requests, you're all set!

The KLAUS Animal Rescue Platform backend is now ready to save animal lives! 🐾

---

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section
2. Verify all prerequisites are installed
3. Review error messages carefully
4. Check MongoDB is running
5. Ensure all dependencies are installed

---

**Built with ❤️ for animals in need**

*Rescue. Rehabilitate. Rehome.*
