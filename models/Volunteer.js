const mongoose = require('mongoose');

const VolunteerSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  name: {
    type: String,
    required: [true, 'Please provide your name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Please provide your phone number']
  },
  role: {
    type: String,
    enum: ['Rescue', 'Social Media', 'Events', 'Medical Support', 'Other'],
    required: [true, 'Please select a role']
  },
  availability: {
    type: String,
    enum: ['Weekdays', 'Weekends', 'Both', 'Flexible'],
    required: [true, 'Please specify your availability']
  },
  experience: {
    type: String,
    maxlength: [1000, 'Experience cannot be more than 1000 characters']
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Active', 'Inactive'],
    default: 'Pending'
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Volunteer', VolunteerSchema);
