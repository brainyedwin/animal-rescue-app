# 🧪 KLAUS API Testing Guide

Complete guide for testing all API endpoints using Postman or any HTTP client.

---

## 🚀 Quick Start

### 1. Start the Server
```bash
npm run dev
```

### 2. Base URL
```
http://localhost:5000/api
```

---

## 📋 Test Flow

### Step 1: Register Admin User

**Endpoint:** `POST /api/auth/register`

```json
{
  "name": "Admin User",
  "email": "admin@klaus.com",
  "password": "admin123",
  "role": "admin",
  "phone": "1234567890",
  "address": "Mumbai, India"
}
```

**Save the token from response!**

---

### Step 2: Register Regular User

**Endpoint:** `POST /api/auth/register`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user",
  "phone": "9876543210",
  "address": "Delhi, India"
}
```

---

### Step 3: Login

**Endpoint:** `POST /api/auth/login`

```json
{
  "email": "admin@klaus.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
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

### Step 4: Create Animal Report (with Image)

**Endpoint:** `POST /api/reports`  
**Authorization:** Bearer Token  
**Content-Type:** multipart/form-data

**Form Data:**
- `location`: `{"address": "Andheri West, Mumbai", "coordinates": {"latitude": 19.1136, "longitude": 72.8697}}`
- `description`: `Injured dog found near highway, needs immediate medical attention`
- `emergencyLevel`: `High`
- `animalType`: `Dog`
- `image`: [Select image file]

**Response:**
```json
{
  "success": true,
  "message": "Animal report created successfully",
  "data": {
    "_id": "...",
    "caseId": "RC00001",
    "reportedBy": "...",
    "location": {
      "address": "Andheri West, Mumbai",
      "coordinates": {
        "latitude": 19.1136,
        "longitude": 72.8697
      }
    },
    "description": "Injured dog found near highway...",
    "emergencyLevel": "High",
    "status": "Pending",
    "animalType": "Dog",
    "image": "image-1234567890.jpg",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### Step 5: Get All Reports

**Endpoint:** `GET /api/reports`  
**Authorization:** Bearer Token

**Query Parameters:**
- `status`: Pending, Rescued, Under Treatment, Closed
- `emergencyLevel`: Low, Medium, High
- `page`: 1
- `limit`: 10

**Example:**
```
GET /api/reports?status=Pending&page=1&limit=10
```

---

### Step 6: Update Report Status (Admin)

**Endpoint:** `PUT /api/reports/:id`  
**Authorization:** Bearer Token (Admin)

```json
{
  "status": "Rescued",
  "note": "Animal rescued successfully and taken to shelter"
}
```

---

### Step 7: Create Animal for Adoption

**Endpoint:** `POST /api/animals`  
**Authorization:** Bearer Token (Admin/Volunteer)  
**Content-Type:** multipart/form-data

**Form Data:**
- `name`: `Max`
- `type`: `Dog`
- `breed`: `Labrador`
- `age`: `2 years`
- `gender`: `Male`
- `health`: `Healthy`
- `vaccinated`: `true`
- `neutered`: `true`
- `description`: `Friendly and playful dog, great with kids`
- `image`: [Select image file]

---

### Step 8: Get All Animals

**Endpoint:** `GET /api/animals`

**Query Parameters:**
- `type`: Dog, Cat, Bird, Other
- `gender`: Male, Female, Unknown
- `adoptionStatus`: Available, Pending, Adopted
- `page`: 1
- `limit`: 10

**Example:**
```
GET /api/animals?type=Dog&adoptionStatus=Available
```

---

### Step 9: Submit Adoption Request

**Endpoint:** `POST /api/adoptions`  
**Authorization:** Bearer Token

```json
{
  "animalId": "ANIMAL_ID_HERE",
  "adopterDetails": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "address": "123 Main Street, Delhi, India"
  }
}
```

---

### Step 10: Approve Adoption (Admin)

**Endpoint:** `PUT /api/adoptions/:id`  
**Authorization:** Bearer Token (Admin)

```json
{
  "status": "Approved",
  "reason": "Adopter meets all requirements"
}
```

---

### Step 11: Create Donation

**Endpoint:** `POST /api/donations`

```json
{
  "donorName": "Jane Smith",
  "donorEmail": "jane@example.com",
  "amount": 5000,
  "purpose": "Medical Care",
  "paymentMethod": "Card",
  "message": "Happy to support the cause!"
}
```

---

### Step 12: Register as Volunteer

**Endpoint:** `POST /api/volunteers`

```json
{
  "name": "Mike Johnson",
  "email": "mike@example.com",
  "phone": "8765432109",
  "role": "Rescue",
  "availability": "Weekends",
  "experience": "2 years of animal rescue experience with local NGO"
}
```

---

### Step 13: Get Dashboard Statistics (Admin)

**Endpoint:** `GET /api/dashboard/stats`  
**Authorization:** Bearer Token (Admin)

**Response:**
```json
{
  "success": true,
  "data": {
    "rescueCases": {
      "total": 150,
      "active": 45,
      "completed": 100,
      "pending": 5,
      "byEmergency": [
        { "_id": "High", "count": 30 },
        { "_id": "Medium", "count": 70 },
        { "_id": "Low", "count": 50 }
      ],
      "byStatus": [
        { "_id": "Pending", "count": 5 },
        { "_id": "Rescued", "count": 40 },
        { "_id": "Under Treatment", "count": 5 },
        { "_id": "Closed", "count": 100 }
      ]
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
    },
    "adoptions": {
      "total": 60,
      "pending": 10,
      "approved": 50
    }
  }
}
```

---

## 🔑 Authorization Header

For protected routes, add this header:

```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

**In Postman:**
1. Go to Authorization tab
2. Select Type: Bearer Token
3. Paste your token

---

## 📝 Sample Test Data

### Multiple Animal Reports

```json
// Report 1 - High Emergency
{
  "location": {"address": "Bandra East, Mumbai"},
  "description": "Dog hit by vehicle, bleeding heavily",
  "emergencyLevel": "High",
  "animalType": "Dog"
}

// Report 2 - Medium Emergency
{
  "location": {"address": "Powai, Mumbai"},
  "description": "Cat stuck in tree for 2 days",
  "emergencyLevel": "Medium",
  "animalType": "Cat"
}

// Report 3 - Low Emergency
{
  "location": {"address": "Colaba, Mumbai"},
  "description": "Stray puppy needs shelter",
  "emergencyLevel": "Low",
  "animalType": "Dog"
}
```

### Multiple Animals

```json
// Animal 1
{
  "name": "Luna",
  "type": "Cat",
  "breed": "Persian",
  "age": "1 year",
  "gender": "Female",
  "health": "Healthy",
  "vaccinated": true,
  "description": "Beautiful white cat, very calm"
}

// Animal 2
{
  "name": "Rocky",
  "type": "Dog",
  "breed": "German Shepherd",
  "age": "3 years",
  "gender": "Male",
  "health": "Recovering",
  "vaccinated": true,
  "description": "Loyal and protective"
}
```

### Multiple Donations

```json
// Donation 1
{
  "donorName": "Amit Sharma",
  "donorEmail": "amit@example.com",
  "amount": 1000,
  "purpose": "Food & Shelter",
  "paymentMethod": "UPI"
}

// Donation 2
{
  "donorName": "Priya Patel",
  "donorEmail": "priya@example.com",
  "amount": 5000,
  "purpose": "Medical Care",
  "paymentMethod": "Card"
}

// Donation 3
{
  "donorName": "Rahul Kumar",
  "donorEmail": "rahul@example.com",
  "amount": 2000,
  "purpose": "Rescue Operations",
  "paymentMethod": "Net Banking"
}
```

---

## ✅ Testing Checklist

### Authentication
- [ ] Register user
- [ ] Register admin
- [ ] Login with user
- [ ] Login with admin
- [ ] Get current user profile
- [ ] Test invalid credentials
- [ ] Test duplicate email registration

### Animal Reports
- [ ] Create report without image
- [ ] Create report with image
- [ ] Get all reports
- [ ] Get single report by ID
- [ ] Get report by case ID
- [ ] Update report status (admin)
- [ ] Add note to report
- [ ] Filter reports by status
- [ ] Filter reports by emergency level
- [ ] Test pagination

### Animals
- [ ] Create animal (admin)
- [ ] Get all animals
- [ ] Get single animal
- [ ] Update animal
- [ ] Filter by type
- [ ] Filter by adoption status
- [ ] Upload animal image

### Adoptions
- [ ] Submit adoption request
- [ ] Get all adoptions (admin)
- [ ] Get my adoptions
- [ ] Approve adoption (admin)
- [ ] Reject adoption (admin)
- [ ] Test animal status update after approval

### Donations
- [ ] Create donation (public)
- [ ] Get all donations (admin)
- [ ] Get donation statistics
- [ ] Get my donations (user)
- [ ] Test transaction ID generation

### Volunteers
- [ ] Register as volunteer
- [ ] Get all volunteers (admin)
- [ ] Update volunteer status (admin)
- [ ] Get volunteer statistics
- [ ] Test duplicate registration

### Dashboard
- [ ] Get dashboard statistics
- [ ] Get monthly statistics
- [ ] Verify all counts are correct

### Authorization
- [ ] Test protected routes without token
- [ ] Test admin-only routes with user token
- [ ] Test expired token
- [ ] Test invalid token

---

## 🐛 Common Errors

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```
**Solution:** Add valid JWT token in Authorization header

### 403 Forbidden
```json
{
  "success": false,
  "message": "User role 'user' is not authorized to access this route"
}
```
**Solution:** Use admin/volunteer token for admin-only routes

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```
**Solution:** Check if ID exists in database

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide email and password"
}
```
**Solution:** Check required fields in request body

---

## 📊 Expected Results

After running all tests, you should have:

- ✅ 3+ users (1 admin, 2 regular users)
- ✅ 5+ animal reports with different statuses
- ✅ 5+ animals for adoption
- ✅ 3+ adoption requests
- ✅ 5+ donations
- ✅ 3+ volunteers
- ✅ Dashboard showing all statistics

---

## 🎯 Performance Testing

Test with multiple concurrent requests:

1. Create 50 animal reports
2. Create 30 animals
3. Submit 20 adoption requests
4. Create 100 donations
5. Check dashboard statistics

---

## 💡 Tips

1. **Save tokens** in Postman environment variables
2. **Use collections** to organize requests
3. **Test error cases** not just success cases
4. **Check database** after each operation
5. **Monitor server logs** for errors
6. **Test file uploads** with different image sizes
7. **Verify auto-generated IDs** (caseId, transactionId)

---

**Happy Testing!** 🧪🐾
