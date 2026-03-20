const mongoose = require('mongoose');

const DonationSchema = new mongoose.Schema({
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  donorName: {
    type: String,
    required: [true, 'Please provide donor name'],
    trim: true
  },
  donorEmail: {
    type: String,
    required: [true, 'Please provide donor email']
  },
  amount: {
    type: Number,
    required: [true, 'Please provide donation amount'],
    min: [1, 'Amount must be at least 1']
  },
  purpose: {
    type: String,
    enum: ['Medical Care', 'Food & Shelter', 'Rescue Operations', 'General', 'Other'],
    default: 'General'
  },
  paymentMethod: {
    type: String,
    enum: ['Card', 'UPI', 'Net Banking', 'Cash'],
    default: 'Card'
  },
  transactionId: {
    type: String,
    unique: true,
    sparse: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Completed', 'Failed'],
    default: 'Completed'
  },
  message: {
    type: String,
    maxlength: [200, 'Message cannot be more than 200 characters']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Generate transaction ID before saving
DonationSchema.pre('save', async function(next) {
  if (!this.transactionId) {
    this.transactionId = `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`;
  }
  next();
});

module.exports = mongoose.model('Donation', DonationSchema);
