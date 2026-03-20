# 🗄️ KLAUS Animal Rescue Platform - MongoDB Schema Design

Complete database architecture with relationships, indexes, and best practices.

---

## 📊 Database Overview

**Database Name:** `klaus_db`

**Total Collections:** 6

1. users
2. animalreports
3. animals
4. adoptionrequests (or adoptions)
5. donations
6. volunteers

---

## 🔗 Entity Relationship Diagram

```
┌─────────────┐
│    Users    │
└──────┬──────┘
       │
       │ (1:N)
       │
       ├──────────────────┐
       │                  │
       ▼                  ▼
┌─────────────┐    ┌─────────────┐
│AnimalReports│    │  Donations  │
└─────────────┘    └─────────────┘
       │
       │ (1:N)
       │
       ▼
┌─────────────┐
│  Volunteers │
└─────────────┘

┌─────────────┐
│   Animals   │
└──────┬──────┘
       │
       │ (1:N)
       │
       ▼
┌─────────────┐
│  Adoptions  │◄──────(N:1)──────┐
└─────────────┘                  │
                          ┌──────┴──────┐
                          │    Users    │
                          └─────────────┘
```

---

## 📋 Collection Schemas

### 1. Users Collection

**Purpose:** Store user accounts with authentication and role-based access

```javascript
{
  _id: ObjectId("..."),
  name: String,
  email: String (unique, indexed),
  password: String (hashed with bcrypt),
  role: String (enum: ['user', 'admin', 'volunteer']),
  phone: String,
  address: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
```javascript
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ role: 1 })
db.users.createIndex({ createdAt: -1 })
```

**Relationships:**
- One-to-Many with AnimalReports (reportedBy)
- One-to-Many with Adoptions (adopter)
- One-to-Many with Donations (donor)
- One-to-One with Volunteers (user)

---

### 2. AnimalReports Collection

**Purpose:** Track animal rescue cases with location and status

```javascript
{
  _id: ObjectId("..."),
  caseId: String (unique, auto-generated: "RC00001"),
  reportedBy: ObjectId (ref: 'User'),
  location: {
    address: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  description: String,
  emergencyLevel: String (enum: ['Low', 'Medium', 'High']),
  status: String (enum: ['Pending', 'Rescued', 'Under Treatment', 'Closed']),
  animalType: String (enum: ['Dog', 'Cat', 'Bird', 'Other']),
  image: String (file path: "uploads/image-123.jpg"),
  assignedTo: ObjectId (ref: 'User', volunteer),
  notes: [
    {
      note: String,
      addedBy: ObjectId (ref: 'User'),
      addedAt: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
```javascript
db.animalreports.createIndex({ caseId: 1 }, { unique: true })
db.animalreports.createIndex({ reportedBy: 1 })
db.animalreports.createIndex({ status: 1 })
db.animalreports.createIndex({ emergencyLevel: 1 })
db.animalreports.createIndex({ createdAt: -1 })
db.animalreports.createIndex({ 'location.coordinates.latitude': 1, 'location.coordinates.longitude': 1 })
```

**Relationships:**
- Many-to-One with Users (reportedBy)
- Many-to-One with Users (assignedTo)

---

### 3. Animals Collection

**Purpose:** Store animals available for adoption

```javascript
{
  _id: ObjectId("..."),
  name: String,
  type: String (enum: ['Dog', 'Cat', 'Bird', 'Other']),
  breed: String,
  age: String,
  gender: String (enum: ['Male', 'Female', 'Unknown']),
  health: String (enum: ['Healthy', 'Recovering', 'Under Treatment', 'Critical']),
  vaccinated: Boolean,
  neutered: Boolean,
  description: String,
  image: String (file path),
  adoptionStatus: String (enum: ['Available', 'Pending', 'Adopted']),
  rescueDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
```javascript
db.animals.createIndex({ adoptionStatus: 1 })
db.animals.createIndex({ type: 1 })
db.animals.createIndex({ gender: 1 })
db.animals.createIndex({ createdAt: -1 })
db.animals.createIndex({ type: 1, adoptionStatus: 1 })
```

**Relationships:**
- One-to-Many with Adoptions (animal)

---

### 4. Adoptions Collection

**Purpose:** Track adoption requests and approvals

```javascript
{
  _id: ObjectId("..."),
  animal: ObjectId (ref: 'Animal'),
  adopter: ObjectId (ref: 'User'),
  adopterDetails: {
    name: String,
    email: String,
    phone: String,
    address: String
  },
  status: String (enum: ['Pending', 'Approved', 'Rejected', 'Completed']),
  reason: String (for rejection/notes),
  approvedBy: ObjectId (ref: 'User', admin),
  approvedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
```javascript
db.adoptions.createIndex({ animal: 1 })
db.adoptions.createIndex({ adopter: 1 })
db.adoptions.createIndex({ status: 1 })
db.adoptions.createIndex({ createdAt: -1 })
db.adoptions.createIndex({ adopter: 1, status: 1 })
```

**Relationships:**
- Many-to-One with Animals (animal)
- Many-to-One with Users (adopter)
- Many-to-One with Users (approvedBy)

---

### 5. Donations Collection

**Purpose:** Record all donations with purpose tracking

```javascript
{
  _id: ObjectId("..."),
  donor: ObjectId (ref: 'User', optional),
  donorName: String,
  donorEmail: String,
  amount: Number,
  purpose: String (enum: ['Medical Care', 'Food & Shelter', 'Rescue Operations', 'General', 'Other']),
  paymentMethod: String (enum: ['Card', 'UPI', 'Net Banking', 'Cash']),
  transactionId: String (unique, auto-generated),
  status: String (enum: ['Pending', 'Completed', 'Failed']),
  message: String,
  createdAt: Date
}
```

**Indexes:**
```javascript
db.donations.createIndex({ transactionId: 1 }, { unique: true, sparse: true })
db.donations.createIndex({ donor: 1 })
db.donations.createIndex({ status: 1 })
db.donations.createIndex({ purpose: 1 })
db.donations.createIndex({ createdAt: -1 })
db.donations.createIndex({ status: 1, createdAt: -1 })
```

**Relationships:**
- Many-to-One with Users (donor, optional)

---

### 6. Volunteers Collection

**Purpose:** Manage volunteer registrations and assignments

```javascript
{
  _id: ObjectId("..."),
  user: ObjectId (ref: 'User', optional),
  name: String,
  email: String,
  phone: String,
  role: String (enum: ['Rescue', 'Social Media', 'Events', 'Medical Support', 'Other']),
  availability: String (enum: ['Weekdays', 'Weekends', 'Both', 'Flexible']),
  experience: String,
  status: String (enum: ['Pending', 'Approved', 'Active', 'Inactive']),
  approvedBy: ObjectId (ref: 'User', admin),
  approvedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
```javascript
db.volunteers.createIndex({ email: 1 }, { unique: true })
db.volunteers.createIndex({ user: 1 })
db.volunteers.createIndex({ status: 1 })
db.volunteers.createIndex({ role: 1 })
db.volunteers.createIndex({ createdAt: -1 })
```

**Relationships:**
- One-to-One with Users (user, optional)
- Many-to-One with Users (approvedBy)

---

## 🔗 Relationship Details

### 1. Users → AnimalReports (One-to-Many)
- **Type:** Referenced
- **Field:** `reportedBy` in AnimalReports
- **Purpose:** Track who reported each case
- **Cascade:** Keep reports even if user is deleted (soft delete user)

### 2. Users → Adoptions (One-to-Many)
- **Type:** Referenced
- **Field:** `adopter` in Adoptions
- **Purpose:** Track adoption requests by user
- **Cascade:** Keep adoption history

### 3. Animals → Adoptions (One-to-Many)
- **Type:** Referenced
- **Field:** `animal` in Adoptions
- **Purpose:** Track all adoption requests for an animal
- **Cascade:** Prevent animal deletion if adoptions exist

### 4. Users → Donations (One-to-Many)
- **Type:** Referenced (Optional)
- **Field:** `donor` in Donations
- **Purpose:** Track donations by registered users
- **Cascade:** Keep donation records

### 5. Users → Volunteers (One-to-One)
- **Type:** Referenced (Optional)
- **Field:** `user` in Volunteers
- **Purpose:** Link volunteer profile to user account
- **Cascade:** Keep volunteer record

---

## 📈 Scalability Considerations

### 1. Indexing Strategy

**Compound Indexes for Common Queries:**
```javascript
// Find available animals by type
db.animals.createIndex({ type: 1, adoptionStatus: 1 })

// Find user's pending adoptions
db.adoptions.createIndex({ adopter: 1, status: 1 })

// Find recent completed donations
db.donations.createIndex({ status: 1, createdAt: -1 })

// Find high emergency pending cases
db.animalreports.createIndex({ emergencyLevel: 1, status: 1 })
```

### 2. Sharding Strategy (for future growth)

**Shard Key Recommendations:**

- **Users:** `{ _id: "hashed" }` - Even distribution
- **AnimalReports:** `{ createdAt: 1 }` - Time-based queries
- **Animals:** `{ _id: "hashed" }` - Even distribution
- **Adoptions:** `{ createdAt: 1 }` - Time-based queries
- **Donations:** `{ createdAt: 1 }` - Time-based queries

### 3. Data Archiving

**Archive Strategy:**
```javascript
// Archive closed cases older than 2 years
db.animalreports_archive.insertMany(
  db.animalreports.find({
    status: 'Closed',
    updatedAt: { $lt: new Date(Date.now() - 2*365*24*60*60*1000) }
  })
)

// Archive completed adoptions older than 1 year
db.adoptions_archive.insertMany(
  db.adoptions.find({
    status: 'Completed',
    approvedAt: { $lt: new Date(Date.now() - 365*24*60*60*1000) }
  })
)
```

---

## 🔍 Query Optimization Examples

### 1. Dashboard Statistics (Optimized)

```javascript
// Use aggregation pipeline with indexes
db.animalreports.aggregate([
  { $match: { status: { $ne: 'Closed' } } },
  { $group: { _id: '$status', count: { $sum: 1 } } }
])

// Use covered query (index-only)
db.donations.aggregate([
  { $match: { status: 'Completed' } },
  { $group: { _id: null, total: { $sum: '$amount' } } }
])
```

### 2. Geospatial Queries (for nearby reports)

```javascript
// Create 2dsphere index
db.animalreports.createIndex({ 
  'location.coordinates': '2dsphere' 
})

// Find reports within 5km
db.animalreports.find({
  'location.coordinates': {
    $near: {
      $geometry: {
        type: 'Point',
        coordinates: [72.8777, 19.0760]
      },
      $maxDistance: 5000
    }
  }
})
```

### 3. Text Search (for descriptions)

```javascript
// Create text index
db.animalreports.createIndex({ 
  description: 'text',
  'location.address': 'text'
})

// Search reports
db.animalreports.find({
  $text: { $search: 'injured dog highway' }
})
```

---

## 🛡️ Data Validation Rules

### Mongoose Schema Validation

```javascript
// Example: AnimalReport validation
{
  emergencyLevel: {
    type: String,
    enum: {
      values: ['Low', 'Medium', 'High'],
      message: '{VALUE} is not a valid emergency level'
    },
    required: [true, 'Emergency level is required']
  },
  'location.coordinates.latitude': {
    type: Number,
    min: [-90, 'Latitude must be between -90 and 90'],
    max: [90, 'Latitude must be between -90 and 90']
  },
  'location.coordinates.longitude': {
    type: Number,
    min: [-180, 'Longitude must be between -180 and 180'],
    max: [180, 'Longitude must be between -180 and 180']
  }
}
```

---

## 📊 Sample Data

### Users
```javascript
{
  "_id": ObjectId("65a1b2c3d4e5f6789012345a"),
  "name": "Admin User",
  "email": "admin@klaus.com",
  "password": "$2a$10$...", // hashed
  "role": "admin",
  "phone": "1234567890",
  "createdAt": ISODate("2024-01-15T10:00:00Z")
}
```

### AnimalReports
```javascript
{
  "_id": ObjectId("65a1b2c3d4e5f6789012345b"),
  "caseId": "RC00001",
  "reportedBy": ObjectId("65a1b2c3d4e5f6789012345a"),
  "location": {
    "address": "Andheri West, Mumbai",
    "coordinates": {
      "latitude": 19.1136,
      "longitude": 72.8697
    }
  },
  "description": "Injured dog found near highway",
  "emergencyLevel": "High",
  "status": "Pending",
  "animalType": "Dog",
  "image": "uploads/image-1705315200000.jpg",
  "createdAt": ISODate("2024-01-15T10:30:00Z")
}
```

### Animals
```javascript
{
  "_id": ObjectId("65a1b2c3d4e5f6789012345c"),
  "name": "Max",
  "type": "Dog",
  "breed": "Labrador",
  "age": "2 years",
  "gender": "Male",
  "health": "Healthy",
  "vaccinated": true,
  "neutered": true,
  "adoptionStatus": "Available",
  "image": "uploads/max-1705315300000.jpg",
  "createdAt": ISODate("2024-01-15T11:00:00Z")
}
```

### Adoptions
```javascript
{
  "_id": ObjectId("65a1b2c3d4e5f6789012345d"),
  "animal": ObjectId("65a1b2c3d4e5f6789012345c"),
  "adopter": ObjectId("65a1b2c3d4e5f6789012345a"),
  "adopterDetails": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "address": "123 Main St, Mumbai"
  },
  "status": "Pending",
  "createdAt": ISODate("2024-01-15T12:00:00Z")
}
```

### Donations
```javascript
{
  "_id": ObjectId("65a1b2c3d4e5f6789012345e"),
  "donor": ObjectId("65a1b2c3d4e5f6789012345a"),
  "donorName": "Jane Smith",
  "donorEmail": "jane@example.com",
  "amount": 5000,
  "purpose": "Medical Care",
  "paymentMethod": "Card",
  "transactionId": "TXN1705315400123",
  "status": "Completed",
  "createdAt": ISODate("2024-01-15T13:00:00Z")
}
```

### Volunteers
```javascript
{
  "_id": ObjectId("65a1b2c3d4e5f6789012345f"),
  "user": ObjectId("65a1b2c3d4e5f6789012345a"),
  "name": "Mike Johnson",
  "email": "mike@example.com",
  "phone": "8765432109",
  "role": "Rescue",
  "availability": "Weekends",
  "experience": "2 years of animal rescue",
  "status": "Active",
  "createdAt": ISODate("2024-01-15T14:00:00Z")
}
```

---

## 🔄 Migration Scripts

### Initial Setup
```javascript
// Create all indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.animalreports.createIndex({ caseId: 1 }, { unique: true });
db.animals.createIndex({ adoptionStatus: 1 });
db.adoptions.createIndex({ animal: 1, adopter: 1 });
db.donations.createIndex({ transactionId: 1 }, { unique: true, sparse: true });
db.volunteers.createIndex({ email: 1 }, { unique: true });
```

### Data Seeding
```javascript
// Create admin user
db.users.insertOne({
  name: "System Admin",
  email: "admin@klaus.com",
  password: "$2a$10$hashed_password",
  role: "admin",
  createdAt: new Date()
});
```

---

## 📈 Performance Metrics

### Expected Query Performance

| Query Type | Expected Time | Index Used |
|------------|---------------|------------|
| Find user by email | < 5ms | email_1 |
| Find reports by status | < 10ms | status_1 |
| Find available animals | < 10ms | adoptionStatus_1 |
| Dashboard aggregation | < 50ms | Multiple |
| Geospatial search | < 20ms | 2dsphere |

---

## 🎯 Best Practices Implemented

1. ✅ **Normalized Data** - Proper use of references
2. ✅ **Indexed Fields** - All frequently queried fields
3. ✅ **Compound Indexes** - For multi-field queries
4. ✅ **Unique Constraints** - Email, caseId, transactionId
5. ✅ **Enum Validation** - Controlled values for status fields
6. ✅ **Timestamps** - createdAt, updatedAt for all collections
7. ✅ **Embedded Documents** - For tightly coupled data (location, adopterDetails)
8. ✅ **Optional References** - Flexible donor/user linking
9. ✅ **Sparse Indexes** - For optional unique fields
10. ✅ **Geospatial Support** - For location-based queries

---

**Database Schema Version:** 1.0.0  
**Last Updated:** 2024  
**Designed for:** KLAUS Animal Rescue Platform 🐾
