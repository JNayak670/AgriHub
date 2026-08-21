const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true // Store hashed passwords only (e.g., using bcrypt)
  },
  phone: {
    type: String,
    required: false
  }
}, { timestamps: true }); 
// timestamps: true automatically adds createdAt and updatedAt fields

module.exports = mongoose.model('User', userSchema);