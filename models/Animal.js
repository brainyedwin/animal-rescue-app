const mongoose = require('mongoose');

const AnimalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide animal name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  type: {
    type: String,
    enum: ['Dog', 'Cat', 'Bird', 'Other'],
    required: [true, 'Please specify animal type']
  },
  breed: {
    type: String,
    maxlength: [50, 'Breed cannot be more than 50 characters']
  },
  age: {
    type: String,
    required: [true, 'Please provide age']
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Unknown'],
    required: true
  },
  health: {
    type: String,
    enum: ['Healthy', 'Recovering', 'Under Treatment', 'Critical'],
    default: 'Healthy'
  },
  vaccinated: {
    type: Boolean,
    default: false
  },
  neutered: {
    type: Boolean,
    default: false
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  image: {
    type: String,
    default: 'no-image.jpg'
  },
  adoptionStatus: {
    type: String,
    enum: ['Available', 'Pending', 'Adopted'],
    default: 'Available'
  },
  rescueDate: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Animal', AnimalSchema);
