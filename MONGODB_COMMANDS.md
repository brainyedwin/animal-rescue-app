# 🗄️ MongoDB Commands & Queries for KLAUS

Complete reference for MongoDB operations, indexes, and queries.

---

## 🚀 Initial Setup Commands

### 1. Connect to MongoDB

```bash
# Using MongoDB Shell
mongo

# Or using MongoDB Compass
# Connect to: mongodb://127.0.0.1:27017
```

### 2. Create Database

```javascript
use klaus_db
```

### 3. Create Collections with Validation

```javascript
// Users Collection
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "password", "role"],
      properties: {
        name: {
          bsonType: "string",
          description: "must be a string and is required"
        },
        email: {
          bsonType: "string",
          pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
          description: "must be a valid email and is required"
        },
        password: {
          bsonType: "string",
          minLength: 6,
          description: "must be a string and is required"
        },
        role: {
          enum: ["user", "admin", "volunteer"],
          description: "can only be one of the enum values"
        }
      }
    }
  }
})

// AnimalReports Collection
db.createCollection("animalreports", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["caseId", "reportedBy", "description", "emergencyLevel", "status"],
      properties: {
        caseId: {
          bsonType: "string",
          description: "must be a string and is required"
        },
        emergencyLevel: {
          enum: ["Low", "Medium", "High"],
          description: "must be one of the enum values"
        },
        status: {
          enum: ["Pending", "Rescued", "Under Treatment", "Closed"],
          description: "must be one of the enum values"
        }
      }
    }
  }
})

// Animals Collection
db.createCollection("animals", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "type", "age", "gender", "adoptionStatus"],
      properties: {
        type: {
          enum: ["Dog", "Cat", "Bird", "Other"],
          description: "must be one of the enum values"
        },
        gender: {
          enum: ["Male", "Female", "Unknown"],
          description: "must be one of the enum values"
        },
        adoptionStatus: {
          enum: ["Available", "Pending", "Adopted"],
          description: "must be one of the enum values"
        }
      }
    }
  }
})
```

---

## 📊 Create All Indexes

```javascript
// Users Indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ role: 1 })
db.users.createIndex({ createdAt: -1 })

// AnimalReports Indexes
db.animalreports.createIndex({ caseId: 1 }, { unique: true })
db.animalreports.createIndex({ reportedBy: 1 })
db.animalreports.createIndex({ status: 1 })
db.animalreports.createIndex({ emergencyLevel: 1 })
db.animalreports.createIndex({ createdAt: -1 })
db.animalreports.createIndex({ status: 1, emergencyLevel: 1 })
db.animalreports.createIndex({ 
  "location.coordinates.latitude": 1, 
  "location.coordinates.longitude": 1 
})

// Animals Indexes
db.animals.createIndex({ adoptionStatus: 1 })
db.animals.createIndex({ type: 1 })
db.animals.createIndex({ gender: 1 })
db.animals.createIndex({ createdAt: -1 })
db.animals.createIndex({ type: 1, adoptionStatus: 1 })

// Adoptions Indexes
db.adoptions.createIndex({ animal: 1 })
db.adoptions.createIndex({ adopter: 1 })
db.adoptions.createIndex({ status: 1 })
db.adoptions.createIndex({ createdAt: -1 })
db.adoptions.createIndex({ adopter: 1, status: 1 })

// Donations Indexes
db.donations.createIndex({ transactionId: 1 }, { unique: true, sparse: true })
db.donations.createIndex({ donor: 1 })
db.donations.createIndex({ status: 1 })
db.donations.createIndex({ purpose: 1 })
db.donations.createIndex({ createdAt: -1 })
db.donations.createIndex({ status: 1, createdAt: -1 })

// Volunteers Indexes
db.volunteers.createIndex({ email: 1 }, { unique: true })
db.volunteers.createIndex({ user: 1 })
db.volunteers.createIndex({ status: 1 })
db.volunteers.createIndex({ role: 1 })
db.volunteers.createIndex({ createdAt: -1 })

// Text Search Indexes
db.animalreports.createIndex({ 
  description: "text", 
  "location.address": "text" 
})
db.animals.createIndex({ 
  name: "text", 
  description: "text" 
})
```

---

## 🔍 Common Queries

### Users

```javascript
// Find user by email
db.users.findOne({ email: "admin@klaus.com" })

// Find all admins
db.users.find({ role: "admin" })

// Count users by role
db.users.aggregate([
  { $group: { _id: "$role", count: { $sum: 1 } } }
])

// Find recently registered users
db.users.find().sort({ createdAt: -1 }).limit(10)
```

### AnimalReports

```javascript
// Find all pending reports
db.animalreports.find({ status: "Pending" })

// Find high emergency cases
db.animalreports.find({ 
  emergencyLevel: "High", 
  status: { $ne: "Closed" } 
})

// Find reports by case ID
db.animalreports.findOne({ caseId: "RC00001" })

// Find reports with populated user data
db.animalreports.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "reportedBy",
      foreignField: "_id",
      as: "reporter"
    }
  },
  { $unwind: "$reporter" },
  {
    $project: {
      caseId: 1,
      description: 1,
      status: 1,
      "reporter.name": 1,
      "reporter.email": 1
    }
  }
])

// Count reports by status
db.animalreports.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])

// Find reports near a location (within 5km)
db.animalreports.find({
  "location.coordinates": {
    $near: {
      $geometry: {
        type: "Point",
        coordinates: [72.8777, 19.0760]
      },
      $maxDistance: 5000
    }
  }
})

// Text search in reports
db.animalreports.find({
  $text: { $search: "injured dog" }
})
```

### Animals

```javascript
// Find all available animals
db.animals.find({ adoptionStatus: "Available" })

// Find dogs available for adoption
db.animals.find({ 
  type: "Dog", 
  adoptionStatus: "Available" 
})

// Find healthy vaccinated animals
db.animals.find({ 
  health: "Healthy", 
  vaccinated: true,
  adoptionStatus: "Available"
})

// Count animals by type
db.animals.aggregate([
  { $group: { _id: "$type", count: { $sum: 1 } } }
])

// Find animals by age range
db.animals.find({ 
  age: { $regex: /^[0-2]/ } // 0-2 years
})
```

### Adoptions

```javascript
// Find all pending adoptions
db.adoptions.find({ status: "Pending" })

// Find adoptions by user
db.adoptions.find({ adopter: ObjectId("...") })

// Find adoptions with animal and user details
db.adoptions.aggregate([
  {
    $lookup: {
      from: "animals",
      localField: "animal",
      foreignField: "_id",
      as: "animalDetails"
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "adopter",
      foreignField: "_id",
      as: "adopterDetails"
    }
  },
  { $unwind: "$animalDetails" },
  { $unwind: "$adopterDetails" }
])

// Count adoptions by status
db.adoptions.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])

// Find recent approved adoptions
db.adoptions.find({ 
  status: "Approved" 
}).sort({ approvedAt: -1 }).limit(10)
```

### Donations

```javascript
// Find all completed donations
db.donations.find({ status: "Completed" })

// Calculate total donations
db.donations.aggregate([
  { $match: { status: "Completed" } },
  { $group: { _id: null, total: { $sum: "$amount" } } }
])

// Donations by purpose
db.donations.aggregate([
  { $match: { status: "Completed" } },
  {
    $group: {
      _id: "$purpose",
      total: { $sum: "$amount" },
      count: { $sum: 1 }
    }
  }
])

// Find donations above certain amount
db.donations.find({ 
  amount: { $gte: 5000 },
  status: "Completed"
})

// Monthly donation report
db.donations.aggregate([
  {
    $match: {
      status: "Completed",
      createdAt: {
        $gte: new Date("2024-01-01"),
        $lte: new Date("2024-12-31")
      }
    }
  },
  {
    $group: {
      _id: { $month: "$createdAt" },
      total: { $sum: "$amount" },
      count: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
])
```

### Volunteers

```javascript
// Find all active volunteers
db.volunteers.find({ status: "Active" })

// Find volunteers by role
db.volunteers.find({ role: "Rescue" })

// Count volunteers by status
db.volunteers.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])

// Find available volunteers for weekends
db.volunteers.find({ 
  status: "Active",
  availability: { $in: ["Weekends", "Both", "Flexible"] }
})
```

---

## 📈 Dashboard Queries

### Overall Statistics

```javascript
// Complete dashboard stats
db.animalreports.aggregate([
  {
    $facet: {
      totalCases: [{ $count: "count" }],
      activeCases: [
        { $match: { status: { $in: ["Pending", "Rescued", "Under Treatment"] } } },
        { $count: "count" }
      ],
      byStatus: [
        { $group: { _id: "$status", count: { $sum: 1 } } }
      ],
      byEmergency: [
        { $group: { _id: "$emergencyLevel", count: { $sum: 1 } } }
      ]
    }
  }
])

// Animal statistics
db.animals.aggregate([
  {
    $facet: {
      total: [{ $count: "count" }],
      available: [
        { $match: { adoptionStatus: "Available" } },
        { $count: "count" }
      ],
      adopted: [
        { $match: { adoptionStatus: "Adopted" } },
        { $count: "count" }
      ],
      byType: [
        { $group: { _id: "$type", count: { $sum: 1 } } }
      ]
    }
  }
])

// Donation statistics
db.donations.aggregate([
  { $match: { status: "Completed" } },
  {
    $facet: {
      total: [{ $count: "count" }],
      totalAmount: [
        { $group: { _id: null, amount: { $sum: "$amount" } } }
      ],
      byPurpose: [
        {
          $group: {
            _id: "$purpose",
            total: { $sum: "$amount" },
            count: { $sum: 1 }
          }
        }
      ]
    }
  }
])
```

---

## 🔄 Update Operations

### Update Report Status

```javascript
// Update single report
db.animalreports.updateOne(
  { caseId: "RC00001" },
  { 
    $set: { 
      status: "Rescued",
      updatedAt: new Date()
    },
    $push: {
      notes: {
        note: "Animal rescued successfully",
        addedBy: ObjectId("..."),
        addedAt: new Date()
      }
    }
  }
)

// Bulk update pending to rescued
db.animalreports.updateMany(
  { status: "Pending", emergencyLevel: "Low" },
  { $set: { status: "Rescued" } }
)
```

### Update Animal Status

```javascript
// Mark animal as adopted
db.animals.updateOne(
  { _id: ObjectId("...") },
  { $set: { adoptionStatus: "Adopted" } }
)
```

### Approve Adoption

```javascript
db.adoptions.updateOne(
  { _id: ObjectId("...") },
  { 
    $set: { 
      status: "Approved",
      approvedBy: ObjectId("..."),
      approvedAt: new Date()
    }
  }
)
```

---

## 🗑️ Delete Operations

```javascript
// Delete old closed reports (soft delete - archive first)
db.animalreports_archive.insertMany(
  db.animalreports.find({
    status: "Closed",
    updatedAt: { $lt: new Date(Date.now() - 2*365*24*60*60*1000) }
  }).toArray()
)

db.animalreports.deleteMany({
  status: "Closed",
  updatedAt: { $lt: new Date(Date.now() - 2*365*24*60*60*1000) }
})

// Delete rejected adoptions older than 6 months
db.adoptions.deleteMany({
  status: "Rejected",
  createdAt: { $lt: new Date(Date.now() - 6*30*24*60*60*1000) }
})
```

---

## 🔧 Maintenance Commands

### Check Index Usage

```javascript
// View all indexes
db.animalreports.getIndexes()

// Check index stats
db.animalreports.aggregate([{ $indexStats: {} }])
```

### Database Statistics

```javascript
// Database stats
db.stats()

// Collection stats
db.animalreports.stats()
db.animals.stats()
db.adoptions.stats()
db.donations.stats()
```

### Backup Commands

```bash
# Backup entire database
mongodump --db klaus_db --out C:\backup\klaus_backup

# Restore database
mongorestore --db klaus_db C:\backup\klaus_backup\klaus_db

# Backup specific collection
mongodump --db klaus_db --collection animalreports --out C:\backup
```

---

## 🧪 Test Data Insertion

```javascript
// Insert test admin user
db.users.insertOne({
  name: "Admin User",
  email: "admin@klaus.com",
  password: "$2a$10$hashed_password_here",
  role: "admin",
  phone: "1234567890",
  createdAt: new Date()
})

// Insert test animal report
db.animalreports.insertOne({
  caseId: "RC00001",
  reportedBy: ObjectId("USER_ID_HERE"),
  location: {
    address: "Andheri West, Mumbai",
    coordinates: {
      latitude: 19.1136,
      longitude: 72.8697
    }
  },
  description: "Injured dog found near highway",
  emergencyLevel: "High",
  status: "Pending",
  animalType: "Dog",
  image: "uploads/test-image.jpg",
  createdAt: new Date()
})

// Insert test animal
db.animals.insertOne({
  name: "Max",
  type: "Dog",
  breed: "Labrador",
  age: "2 years",
  gender: "Male",
  health: "Healthy",
  vaccinated: true,
  neutered: true,
  description: "Friendly and playful",
  adoptionStatus: "Available",
  image: "uploads/max.jpg",
  createdAt: new Date()
})

// Insert test donation
db.donations.insertOne({
  donorName: "Jane Smith",
  donorEmail: "jane@example.com",
  amount: 5000,
  purpose: "Medical Care",
  paymentMethod: "Card",
  transactionId: "TXN" + Date.now(),
  status: "Completed",
  createdAt: new Date()
})
```

---

## 📊 Performance Monitoring

```javascript
// Enable profiling
db.setProfilingLevel(2)

// View slow queries
db.system.profile.find().sort({ ts: -1 }).limit(10)

// Explain query plan
db.animalreports.find({ status: "Pending" }).explain("executionStats")

// Check current operations
db.currentOp()
```

---

## 🎯 Useful Aggregation Pipelines

### Monthly Report Trends

```javascript
db.animalreports.aggregate([
  {
    $match: {
      createdAt: {
        $gte: new Date("2024-01-01"),
        $lte: new Date("2024-12-31")
      }
    }
  },
  {
    $group: {
      _id: {
        year: { $year: "$createdAt" },
        month: { $month: "$createdAt" }
      },
      count: { $sum: 1 },
      highEmergency: {
        $sum: { $cond: [{ $eq: ["$emergencyLevel", "High"] }, 1, 0] }
      }
    }
  },
  { $sort: { "_id.year": 1, "_id.month": 1 } }
])
```

### Top Donors

```javascript
db.donations.aggregate([
  { $match: { status: "Completed" } },
  {
    $group: {
      _id: "$donorEmail",
      totalDonated: { $sum: "$amount" },
      donationCount: { $sum: 1 },
      donorName: { $first: "$donorName" }
    }
  },
  { $sort: { totalDonated: -1 } },
  { $limit: 10 }
])
```

---

**MongoDB Version:** 4.4+  
**Optimized for:** KLAUS Animal Rescue Platform 🐾
