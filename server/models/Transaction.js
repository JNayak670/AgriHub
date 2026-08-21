const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  landId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Land',
    // Optional: Allows tracking finances per specific plot of land
    required: false 
  },
  type: {
    type: String,
    enum: ['Income', 'Expense'],
    required: true
  },
  category: {
    type: String,
    // Helps generate pie charts in the React frontend
    enum: ['Seeds', 'Fertilizer', 'Labor', 'Equipment', 'Harvest Sale', 'Government Subsidy', 'Other'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  transactionDate: {
    type: Date,
    default: Date.now
  },
  description: {
    type: String,
    trim: true,
    maxLength: 200
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);