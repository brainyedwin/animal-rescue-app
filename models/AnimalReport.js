const mongoose = require('mongoose');

const AnimalReportSchema = new mongoose.Schema({
  caseId: {
    type: String,
    unique: true,
    required: true
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  location: {
    address: {
      type: String,
      required: [true, 'Please provide location address']
    },
    coordinates: {
      latitude: {
        type: Number,
        required: false
      },
      longitude: {
        type: Number,
        required: false
      }
    }
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  emergencyLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium',
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Rescued', 'Under Treatment', 'Closed'],
    default: 'Pending'
  },
  animalType: {
    type: String,
    enum: ['Dog', 'Cat', 'Bird', 'Other'],
    default: 'Other'
  },
  image: {
    type: String,
    default: 'no-image.jpg'
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  notes: [{
    note: String,
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Generate unique case ID before saving
AnimalReportSchema.pre('save', async function(next) {
  if (!this.caseId) {
    const count = await mongoose.model('AnimalReport').countDocuments();
    this.caseId = `RC${String(count + 1).padStart(5, '0')}`;
  }
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('AnimalReport', AnimalReportSchema);
