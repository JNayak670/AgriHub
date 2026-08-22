import mongoose from 'mongoose';

const landSchema = new mongoose.Schema({
  userId: {
    type: String, // Allow string or ObjectId for versatility
    required: true
  },
  plotName: {
    type: String,
    required: true
  },
  areaInAcres: {
    type: Number,
    required: true
  },
  soilType: {
    type: String,
    enum: ['Clay', 'Clayey', 'Sandy', 'Loamy', 'Silt', 'Peaty', 'Saline', 'Black', 'Red'],
    required: true
  },
  location: {
    state: String,
    district: String,
    lat: Number,
    lon: Number
  },
  currentCrop: {
    type: String,
    default: null
  }
}, { timestamps: true });

const Land = mongoose.model('Land', landSchema);
export default Land;