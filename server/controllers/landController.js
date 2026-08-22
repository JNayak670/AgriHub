// In-memory lands storage
let inMemoryLands = [
  {
    _id: 'land_1',
    userId: 'farmer_01',
    plotName: 'North Green Valley',
    areaInAcres: 12.5,
    soilType: 'Loamy',
    location: { district: 'Pune', state: 'Maharashtra', lat: 18.5204, lon: 73.8567 },
    currentCrop: 'Wheat',
    healthScore: 94,
    createdAt: new Date().toISOString()
  },
  {
    _id: 'land_2',
    userId: 'farmer_01',
    plotName: 'Riverbed Paddy Farm',
    areaInAcres: 8.0,
    soilType: 'Clayey',
    location: { district: 'Burdwan', state: 'West Bengal', lat: 23.2324, lon: 87.8615 },
    currentCrop: 'Rice',
    healthScore: 88,
    createdAt: new Date().toISOString()
  },
  {
    _id: 'land_3',
    userId: 'farmer_01',
    plotName: 'Sunrise Orchard',
    areaInAcres: 5.2,
    soilType: 'Black',
    location: { district: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lon: 79.0882 },
    currentCrop: 'Cotton',
    healthScore: 91,
    createdAt: new Date().toISOString()
  }
];

// 1. Create a new Land record
export const createLand = async (req, res) => {
  try {
    const { userId, plotName, areaInAcres, soilType, location } = req.body;
    
    const newLand = {
      _id: 'land_' + Date.now(),
      userId: userId || 'farmer_01',
      plotName: plotName || 'Untitled Plot',
      name: plotName || 'Untitled Plot',
      areaInAcres: Number(areaInAcres) || 1,
      area: `${areaInAcres} Acres`,
      soilType: soilType || 'Loamy',
      location: location || { district: 'Central', state: 'India', lat: 20.5937, lon: 78.9629 },
      currentCrop: 'Unassigned',
      healthScore: Math.floor(Math.random() * 10) + 90,
      createdAt: new Date().toISOString()
    };
    inMemoryLands.unshift(newLand);
    return res.status(201).json({ success: true, data: newLand });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Get all Land records
export const getUserLands = async (req, res) => {
  try {
    const { userId } = req.params;
    const filtered = inMemoryLands.filter(l => l.userId === userId || userId === 'all' || !userId);
    const data = filtered.length > 0 ? filtered : inMemoryLands;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Update a Land record
export const updateLand = async (req, res) => {
  try {
    const { id } = req.params;
    const index = inMemoryLands.findIndex(l => l._id === id);
    if (index !== -1) {
      inMemoryLands[index] = { ...inMemoryLands[index], ...req.body };
      return res.status(200).json({ success: true, data: inMemoryLands[index] });
    }
    return res.status(404).json({ success: false, message: 'Land not found' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. Delete a Land record
export const deleteLand = async (req, res) => {
  try {
    const { id } = req.params;
    const prevLength = inMemoryLands.length;
    inMemoryLands = inMemoryLands.filter(l => l._id !== id);
    if (inMemoryLands.length < prevLength) {
      return res.status(200).json({ success: true, message: 'Land deleted successfully' });
    }
    return res.status(404).json({ success: false, message: 'Land not found' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};