const mongoose = require('mongoose');

const landSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // References the User collection
    required: true
  },
  plotName: {
    type: String, // e.g., "North Field"
    required: true
  },
  areaInAcres: {
    type: Number,
    required: true
  },
  soilType: {
    type: String,
    enum: ['Clay', 'Sandy', 'Loamy', 'Silt', 'Peaty', 'Saline'], // Restricts input to specific types
    required: true
  },
  location: {
    state: String,
    district: String,
    lat: Number, // Latitude for weather API
    lon: Number  // Longitude for weather API
  },
  currentCrop: {
    type: String,
    default: null // Can be updated after the prediction model recommends a crop
  }
}, { timestamps: true });

module.exports = mongoose.model('Land', landSchema);