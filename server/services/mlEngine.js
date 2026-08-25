// server/services/mlEngine.js

// Comprehensive Crop recommendation matrix based on Crop_recommendation.csv dataset (22 Unique Crops)
export function predictCrop(data) {
  const n = Number(data.N) || 50;
  const p = Number(data.P) || 50;
  const k = Number(data.K) || 50;
  const ph = Number(data.pH || data.ph) || 6.5;
  const temp = Number(data.Temperature || data.temperature) || 25;
  const hum = Number(data.Humidity || data.humidity) || 60;
  const rain = Number(data.Rainfall || data.rainfall) || 100;

  let crop = 'rice';

  // Rule boundaries for all 22 unique crops in Crop_recommendation.csv
  if (k >= 180 && p >= 120) {
    crop = rain >= 90 ? 'apple' : 'grapes';
  } else if (k >= 45 && p >= 65 && n >= 80 && temp >= 25) {
    crop = 'banana';
  } else if (hum <= 30 && temp <= 25 && p >= 55) {
    crop = 'kidneybeans';
  } else if (hum >= 90 && temp >= 25 && rain >= 130 && n <= 40) {
    crop = 'coconut';
  } else if (temp >= 28 && hum >= 85 && rain >= 130) {
    crop = 'papaya';
  } else if (rain >= 170 && hum >= 75) {
    crop = 'rice';
  } else if (rain >= 140 && hum >= 70 && temp >= 23 && ph >= 6.0) {
    crop = 'jute';
  } else if (rain >= 115 && n >= 80 && temp >= 22 && hum <= 75) {
    crop = 'coffee';
  } else if (n >= 100 && temp >= 22 && rain <= 110) {
    crop = 'cotton';
  } else if (hum <= 60 && temp >= 25 && rain <= 80 && n <= 40) {
    crop = 'mothbeans';
  } else if (rain <= 40 && hum >= 85 && temp >= 26) {
    crop = 'muskmelon';
  } else if (rain <= 65 && hum >= 80 && temp >= 24 && n >= 80) {
    crop = 'watermelon';
  } else if (p >= 55 && k >= 75 && rain <= 95 && temp <= 22) {
    crop = 'chickpea';
  } else if (p >= 55 && rain <= 60 && temp <= 30 && n <= 40) {
    crop = 'lentil';
  } else if (hum >= 80 && rain <= 60 && temp >= 26 && n <= 40) {
    crop = 'mungbean';
  } else if (hum >= 60 && hum <= 75 && rain <= 80 && temp >= 25 && n <= 60) {
    crop = 'blackgram';
  } else if (p >= 55 && rain >= 90 && hum <= 70) {
    crop = 'pigeonpeas';
  } else if (temp >= 27 && hum <= 60 && n <= 40) {
    crop = 'mango';
  } else if (hum >= 88 && temp <= 26 && rain <= 120 && n <= 40) {
    crop = 'pomegranate';
  } else if (hum >= 90 && rain <= 125 && n <= 40) {
    crop = 'orange';
  } else if (n >= 60 && p >= 35 && rain <= 110) {
    crop = 'maize';
  } else {
    crop = rain >= 150 ? 'rice' : (temp <= 22 ? 'chickpea' : 'maize');
  }

  // Capitalize crop name nicely (e.g. "Rice", "Blackgram", "Kidneybeans")
  const formattedCrop = crop.charAt(0).toUpperCase() + crop.slice(1);

  // Condensed Soil, Climate, and Water Availability Profiles
  const nutrientStatus = (n > 80 && p > 45 && k > 45) ? "Nutrient-Rich (High NPK)" : (n < 40 || p < 20 || k < 20) ? "Nutrient-Deficient (Low NPK)" : "Balanced Soil Fertility";
  const phStatus = ph < 5.5 ? "Acidic (pH < 5.5)" : ph > 7.5 ? "Alkaline (pH > 7.5)" : "Neutral & Ideal (pH 6.0-7.2)";
  const soilProfile = `${nutrientStatus} • ${phStatus}`;

  let climateCondition = "Moderate Agro-Climate";
  if (temp >= 30 && hum >= 70) climateCondition = "Hot & Humid (Tropical)";
  else if (temp >= 30 && hum < 50) climateCondition = "Hot & Semi-Arid";
  else if (temp <= 20 && hum >= 70) climateCondition = "Cool & Humid";
  else if (temp <= 20 && hum < 50) climateCondition = "Cool & Dry (Temperate/Rabi)";

  let waterAvailability = "Moderate Rainfed (60–150 mm)";
  if (rain < 60) waterAvailability = "Low Water (Arid/Dryland <60 mm)";
  else if (rain > 150) waterAvailability = "High Water Availability (Heavy Rainfall / Wetland >150 mm)";

  return {
    raw_inputs: { N: n, P: p, K: k, pH: ph, Temperature: temp, Humidity: hum, Rainfall: rain },
    condensed_profiles: {
      soil_profile: soilProfile,
      climate_condition: climateCondition,
      water_availability: waterAvailability
    },
    predicted_crop: formattedCrop
  };
}

// Fertilizer Recommendation Model based on Fertilizer.csv dataset (7 Precise Fertilizer Classes)
export function predictFertilizer(data) {
  const temp = Math.min(38, Math.max(25, Number(data.Temperature || data.temperature) || 28));
  const hum = Math.min(72, Math.max(50, Number(data.Humidity || data.humidity) || 60));
  const moisture = Math.min(65, Math.max(25, Number(data.Moisture || data.moisture) || 35));
  
  const soil = (data.Soil_Type || data.soil_type || 'Loamy').toLowerCase();
  const crop = (data.Crop_Type || data.crop_type || 'Wheat').toLowerCase();
  
  const n = Number(data.Nitrogen || data.N) || 20;
  const p = Number(data.Phosphorous || data.P) || 18;
  const k = Number(data.Potassium || data.K) || 8;

  let fert = 'Urea';

  // Rule boundaries mapping to Fertilizer.csv 7 classes
  if (k <= 6 && p >= 20) {
    fert = '10-26-26';
  } else if (p >= 30 && n <= 15) {
    fert = '14-35-14';
  } else if (crop.includes('oil') || crop.includes('mustard') || crop.includes('pulse')) {
    fert = '20-20';
  } else if (n >= 25 && p >= 25) {
    fert = '28-28';
  } else if (crop.includes('paddy') || crop.includes('rice') || (p >= 25 && n <= 20)) {
    fert = 'DAP';
  } else if (crop.includes('barley') || crop.includes('millet')) {
    fert = '17-17-17';
  } else if (crop.includes('cotton') || crop.includes('sugarcane')) {
    fert = k <= 8 ? '10-26-26' : '28-28';
  } else if (n <= 15) {
    fert = 'Urea';
  } else {
    fert = 'Urea';
  }

  // Exact metadata profiles for the 7 dataset fertilizers
  const metadata = {
    'Urea': {
      npk: '46-0-0',
      dosage: '45–50 kg / acre',
      splits: '50% Basal + 50% Top-dress at active tillering',
      guide: 'Apply 50% as basal dose at sowing and 50% top-dressing after first weeding & irrigation.'
    },
    'DAP': {
      npk: '18-46-0',
      dosage: '40–45 kg / acre',
      splits: '100% Basal at sowing',
      guide: 'Apply 4-5 cm below seed depth during final land preparation or seedling transplant.'
    },
    '10-26-26': {
      npk: '10-26-26',
      dosage: '50–60 kg / acre',
      splits: '50% Basal + 50% at flowering / boll set',
      guide: 'Soil drill or ring placement around root zones prior to irrigation to improve pest resistance.'
    },
    '14-35-14': {
      npk: '14-35-14',
      dosage: '50–55 kg / acre',
      splits: '100% Basal at planting',
      guide: 'Incorporate into top 10-15 cm soil at planting for rapid root establishment and seedling emergence.'
    },
    '17-17-17': {
      npk: '17-17-17',
      dosage: '55–65 kg / acre',
      splits: '50% Basal + 50% mid-vegetative',
      guide: 'Universal balanced complex. Mix with soil followed immediately by light irrigation.'
    },
    '20-20': {
      npk: '20-20-0 + 13% S',
      dosage: '45–50 kg / acre',
      splits: '100% Basal or 2 equal splits',
      guide: 'Band placement 5 cm away from seedling rows. Sulphur content enriches oil percentage and protein synthesis.'
    },
    '28-28': {
      npk: '28-28-0',
      dosage: '40–45 kg / acre',
      splits: '50% Sowing + 50% Tillering stage',
      guide: 'High-energy 1:1 Nitrogen-Phosphate booster applied during active vegetative tillering.'
    }
  };

  const info = metadata[fert] || metadata['Urea'];

  return {
    Temperature: temp,
    Humidity: hum,
    Moisture: moisture,
    Soil_Type: data.Soil_Type || 'Loamy',
    Crop_Type: data.Crop_Type || 'Wheat',
    recommended_fertilizer: fert,
    predicted_fertilizer: fert,
    npk_ratio: info.npk,
    dosage: info.dosage,
    splits: info.splits,
    application_guide: info.guide
  };
}

// Yield & Revenue Calculation Engine
export function calculateYield(data) {
  const crop = (data.crop_type || data.crop || 'Rice').toLowerCase();
  const state = data.state_name || data.state || 'West Bengal';
  const season = data.season || 'Kharif';
  const area = Math.max(0.1, Number(data.area) || 1);

  const benchmarks = {
    rice: { yield: 4.2, msp: 2320, name: 'Rice' },
    wheat: { yield: 3.8, msp: 2425, name: 'Wheat' },
    maize: { yield: 5.4, msp: 2225, name: 'Maize' },
    sugarcane: { yield: 75.0, msp: 340, name: 'Sugarcane' },
    cotton: { yield: 2.4, msp: 7521, name: 'Cotton' },
    potato: { yield: 22.0, msp: 1200, name: 'Potato' },
    mustard: { yield: 1.8, msp: 5650, name: 'Mustard' },
    soybean: { yield: 2.2, msp: 4892, name: 'Soybean' }
  };

  const b = benchmarks[crop] || { yield: 3.5, msp: 2200, name: crop.charAt(0).toUpperCase() + crop.slice(1) };
  const totalTons = Math.round(b.yield * area * 100) / 100;
  const totalQuintals = Math.round(totalTons * 10 * 10) / 10;
  const estimatedGross = Math.round(totalQuintals * b.msp);

  return {
    state_name: state,
    season: season,
    crop_type: b.name,
    area_hectares: area,
    yield_per_hectare: `${b.yield} tons/ha`,
    total_yield: `${totalTons} tons`,
    total_quintals: totalQuintals,
    estimated_market_value: estimatedGross,
    productivity_tier: b.yield >= 4.0 ? 'High Productivity' : 'Standard Productivity'
  };
}
