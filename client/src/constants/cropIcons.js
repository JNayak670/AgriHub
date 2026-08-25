// client/src/constants/cropIcons.js

export const CROP_ICONS = {
  // 22 Unique crops from Crop_recommendation.csv
  "apple": "🍎 Apple",
  "banana": "🍌 Banana",
  "blackgram": "🫘 Black Gram (Urad)",
  "chickpea": "🫘 Chickpea (Chana)",
  "coconut": "🥥 Coconut",
  "coffee": "☕ Coffee",
  "cotton": "☁️ Cotton (Kapas)",
  "grapes": "🍇 Grapes",
  "jute": "🌿 Jute (Pat)",
  "kidneybeans": "🫘 Kidney Beans (Rajma)",
  "lentil": "🫘 Lentil (Masoor)",
  "maize": "🌽 Maize (Makka)",
  "mango": "🥭 Mango",
  "mothbeans": "🫘 Moth Beans (Matki)",
  "mungbean": "🫘 Mung Bean (Moong)",
  "muskmelon": "🍈 Muskmelon",
  "orange": "🍊 Orange (Santra)",
  "papaya": "🍈 Papaya",
  "pigeonpeas": "🫘 Pigeon Peas (Toor / Arhar)",
  "pomegranate": "🫐 Pomegranate (Anaar)",
  "rice": "🌾 Rice (Paddy / Dhaan)",
  "watermelon": "🍉 Watermelon (Tarbooz)",

  // Common aliases and supplementary crops
  "wheat": "🌾 Wheat (Gehun)",
  "sugarcane": "🌱 Sugarcane",
  "potato": "🥔 Potato (Aloo)",
  "mustard": "🌼 Mustard (Sarson)",
  "soybean": "🌱 Soybean",
  "pulses": "🫘 Pulses (Dal)",
  "paddy": "🌾 Paddy (Rice)"
};

export const CROP_DESCRIPTIONS = {
  "apple": "High potassium, temperate fruit crop requiring cool climate and well-drained loamy soil.",
  "banana": "Tropical high-moisture crop requiring nutrient-rich soil and warm temperatures.",
  "blackgram": "Short-duration pulse crop that fixes nitrogen, ideal for rainfed rotation.",
  "chickpea": "Cool-season legume with high phosphorus requirements, thrives in dry loam.",
  "coconut": "Perennial coastal palm crop demanding humid tropical climate and sandy-loam soils.",
  "coffee": "High-value plantation crop requiring shaded slopes, rich humus, and moderate rainfall.",
  "cotton": "Major cash fiber crop, best grown in deep black or alluvial soil with warm temperatures.",
  "grapes": "High potassium horticultural crop requiring dry periods for fruiting and good drainage.",
  "jute": "Golden natural fiber crop thriving in hot and humid alluvial floodplains with high rainfall.",
  "kidneybeans": "High-protein pulse requiring cool temperatures, moderate moisture, and fertile soil.",
  "lentil": "Drought-tolerant winter pulse crop enriching soil organic nitrogen.",
  "maize": "Versatile cereal crop requiring balanced NPK nutrients and good aeration.",
  "mango": "King of fruits, thrives in tropical to subtropical climates with distinct dry seasons.",
  "mothbeans": "Extreme drought-resistant pulse crop well suited for arid and semi-arid drylands.",
  "mungbean": "Quick-maturing summer/kharif green gram, highly beneficial for nitrogen fixation.",
  "muskmelon": "Warm-season cucurbit vine thriving in sandy loam soils with ample sunshine.",
  "orange": "Citrus fruit crop needing sub-tropical temperatures and well-aerated light soil.",
  "papaya": "Fast-growing tropical fruit requiring warm weather and well-drained fertile ground.",
  "pigeonpeas": "Deep-rooted drought-hardy legume enhancing soil structure and fertility.",
  "pomegranate": "Arid and semi-arid fruit crop with excellent drought and salinity tolerance.",
  "rice": "Primary staple crop demanding high water availability, clayey soil, and warm sunshine.",
  "watermelon": "Thirst-quenching summer crop requiring high heat, sunshine, and sandy loam soil."
};

export const getCropLabelWithIcon = (cropName) => {
  if (!cropName) return '🌱 Crop';
  const key = cropName.toLowerCase().replace(/[\s_-]/g, '').trim();
  
  // Exact match
  if (CROP_ICONS[key]) return CROP_ICONS[key];
  if (CROP_ICONS[cropName.toLowerCase()]) return CROP_ICONS[cropName.toLowerCase()];
  
  // Fuzzy match
  for (const [k, val] of Object.entries(CROP_ICONS)) {
    if (key.includes(k) || k.includes(key)) return val;
  }
  return `🌱 ${cropName.charAt(0).toUpperCase() + cropName.slice(1)}`;
};

export const getCropOnlyIcon = (cropName) => {
  if (!cropName) return '🌱';
  const key = cropName.toLowerCase().replace(/[\s_-]/g, '').trim();
  
  if (key.includes('apple')) return '🍎';
  if (key.includes('banana')) return '🍌';
  if (key.includes('grapes')) return '🍇';
  if (key.includes('mango')) return '🥭';
  if (key.includes('orange')) return '🍊';
  if (key.includes('papaya') || key.includes('muskmelon')) return '🍈';
  if (key.includes('pomegranate')) return '🫐';
  if (key.includes('watermelon')) return '🍉';
  if (key.includes('coconut')) return '🥥';
  if (key.includes('coffee')) return '☕';
  if (key.includes('cotton')) return '☁️';
  if (key.includes('jute')) return '🌿';
  if (key.includes('maize') || key.includes('corn')) return '🌽';
  if (key.includes('rice') || key.includes('paddy') || key.includes('wheat')) return '🌾';
  if (key.includes('gram') || key.includes('pea') || key.includes('bean') || key.includes('lentil') || key.includes('pulse')) return '🫘';
  if (key.includes('potato')) return '🥔';
  if (key.includes('mustard')) return '🌼';
  return '🌱';
};

