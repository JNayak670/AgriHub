const Land = require('../models/Land');

// 1. Create a new Land record
exports.createLand = async (req, res) => {
  try {
    const { userId, plotName, areaInAcres, soilType, location } = req.body;
    
    const newLand = new Land({
      userId,
      plotName,
      areaInAcres,
      soilType,
      location
    });

    const savedLand = await newLand.save();
    res.status(201).json({ success: true, data: savedLand });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Get all Land records for a specific User
exports.getUserLands = async (req, res) => {
  try {
    const { userId } = req.params;
    const lands = await Land.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: lands.length, data: lands });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Update a Land record (e.g., update crop or soil info)
exports.updateLand = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedLand = await Land.findByIdAndUpdate(id, req.body, {
      new: true, // returns the updated document
      runValidators: true
    });

    if (!updatedLand) {
      return res.status(404).json({ success: false, message: 'Land not found' });
    }

    res.status(200).json({ success: true, data: updatedLand });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. Delete a Land record
exports.deleteLand = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedLand = await Land.findByIdAndDelete(id);

    if (!deletedLand) {
      return res.status(404).json({ success: false, message: 'Land not found' });
    }

    res.status(200).json({ success: true, message: 'Land deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};