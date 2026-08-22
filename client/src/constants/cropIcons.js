// client/src/constants/cropIcons.js

export const CROP_ICONS = {
  "wheat": "🌾 Wheat",
  "rice": "🌾 Rice", 
  "cotton": "☁️ Cotton", 
  "maize": "🌽 Maize", 
  "sugarcane": "🌱 Sugarcane", 
  "potato": "🥔 Potato", 
  "pulses": "🫘 Pulses",
  "mustard": "🌼 Mustard",
  "chickpea": "🫘 Chickpea",
  "soybean": "🌱 Soybean",
  "mothbeans": "🫘 Mothbeans"
};

export const getCropLabelWithIcon = (cropName) => {
  if (!cropName) return '🌱 Crop';
  const key = cropName.toLowerCase().trim();
  if (CROP_ICONS[key]) return CROP_ICONS[key];
  
  // Fuzzy match
  for (const [k, val] of Object.entries(CROP_ICONS)) {
    if (key.includes(k)) return val;
  }
  return `🌱 ${cropName}`;
};

export const getCropOnlyIcon = (cropName) => {
  if (!cropName) return '🌱';
  const key = cropName.toLowerCase().trim();
  if (key.includes('cotton')) return '☁️';
  if (key.includes('maize') || key.includes('corn')) return '🌽';
  if (key.includes('potato')) return '🥔';
  if (key.includes('pulses') || key.includes('chickpea') || key.includes('beans') || key.includes('mothbeans')) return '🫘';
  if (key.includes('mustard')) return '🌼';
  if (key.includes('sugarcane')) return '🌱';
  if (key.includes('rice') || key.includes('wheat')) return '🌾';
  return '🌱';
};
