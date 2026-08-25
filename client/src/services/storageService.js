// client/src/services/storageService.js
import { telemetry } from './telemetry';

const defaultLands = [
  {
    _id: 'land_101',
    name: 'North Green Valley',
    plotName: 'North Green Valley',
    area: '12.5 Acres',
    areaInAcres: 12.5,
    soilType: 'Loamy',
    location: { district: 'Pune', state: 'Maharashtra', lat: 18.52, lon: 73.85 },
    currentCrop: 'Wheat (Rabi)',
    healthScore: 94,
    status: 'Optimal Growth',
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString()
  },
  {
    _id: 'land_102',
    name: 'Riverbed Paddy Field',
    plotName: 'Riverbed Paddy Field',
    area: '8.0 Acres',
    areaInAcres: 8.0,
    soilType: 'Clayey',
    location: { district: 'Burdwan', state: 'West Bengal', lat: 23.23, lon: 87.86 },
    currentCrop: 'Basmati Rice',
    healthScore: 88,
    status: 'Irrigation Active',
    createdAt: new Date(Date.now() - 60 * 86400000).toISOString()
  },
  {
    _id: 'land_103',
    name: 'Sunrise Black-Soil Farm',
    plotName: 'Sunrise Black-Soil Farm',
    area: '15.2 Acres',
    areaInAcres: 15.2,
    soilType: 'Black',
    location: { district: 'Nagpur', state: 'Maharashtra', lat: 21.14, lon: 79.08 },
    currentCrop: 'Bt Cotton',
    healthScore: 91,
    status: 'Flowering Stage',
    createdAt: new Date(Date.now() - 90 * 86400000).toISOString()
  }
];

const defaultTransactions = [
  {
    _id: 'tx_201',
    type: 'Income',
    category: 'Harvest Sale',
    amount: 165000,
    description: 'Direct Mandi sale: 55 Quintals Grade-A Wheat',
    transactionDate: new Date(Date.now() - 2 * 86400000).toISOString()
  },
  {
    _id: 'tx_202',
    type: 'Expense',
    category: 'Fertilizer',
    amount: 32000,
    description: 'Procured IFFCO Nano Urea & Potash Sacks',
    transactionDate: new Date(Date.now() - 6 * 86400000).toISOString()
  },
  {
    _id: 'tx_203',
    type: 'Income',
    category: 'Government Subsidy',
    amount: 6000,
    description: 'PM Kisan Samman Nidhi Direct DBT Transfer',
    transactionDate: new Date(Date.now() - 14 * 86400000).toISOString()
  },
  {
    _id: 'tx_204',
    type: 'Expense',
    category: 'Labor',
    amount: 21500,
    description: 'Weeding, drip line flushing & spraying labor',
    transactionDate: new Date(Date.now() - 18 * 86400000).toISOString()
  },
  {
    _id: 'tx_205',
    type: 'Expense',
    category: 'Seeds',
    amount: 14000,
    description: 'High-yield certified seed purchase',
    transactionDate: new Date(Date.now() - 25 * 86400000).toISOString()
  }
];

const getCollection = (key) => {
  const data = localStorage.getItem(key);
  if (data) {
    try {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {
      // Fallback below
    }
  }
  
  // Seed with initial rich sample data
  if (key.includes('land')) {
    localStorage.setItem(key, JSON.stringify(defaultLands));
    return defaultLands;
  }
  if (key.includes('trans') || key.includes('finance')) {
    localStorage.setItem(key, JSON.stringify(defaultTransactions));
    return defaultTransactions;
  }
  return [];
};

const saveCollection = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const storageService = {
  // Get all items for a specific collection key
  getAll: (key) => {
    return Promise.resolve(getCollection(key));
  },

  // Add a new item with a generated ID and timestamp
  add: (key, item) => {
    const items = getCollection(key);
    const newItem = { 
      ...item, 
      _id: 'item_' + Date.now().toString(), 
      plotName: item.plotName || item.name || 'Field Plot',
      name: item.name || item.plotName || 'Field Plot',
      createdAt: new Date().toISOString() 
    };
    items.unshift(newItem);
    saveCollection(key, items);
    
    telemetry.trackStorage(key, 'add', {
      id: newItem._id,
      title: newItem.plotName || newItem.category || 'Record',
      details: newItem.amount ? `₹${newItem.amount} (${newItem.type})` : `${newItem.area || newItem.areaInAcres + ' Acres'}`
    });
    
    return Promise.resolve(newItem);
  },

  // Update an existing item by its ID
  update: (key, id, updatedData) => {
    const items = getCollection(key);
    const index = items.findIndex((i) => i._id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updatedData };
      saveCollection(key, items);

      telemetry.trackStorage(key, 'update', {
        id,
        updatedFields: Object.keys(updatedData)
      });

      return Promise.resolve(items[index]);
    }
    return Promise.reject(new Error("Item not found"));
  },

  // Delete an item by its ID
  remove: (key, id) => {
    let items = getCollection(key);
    items = items.filter((i) => i._id !== id);
    saveCollection(key, items);

    telemetry.trackStorage(key, 'delete', { id });

    return Promise.resolve({ success: true });
  }
};