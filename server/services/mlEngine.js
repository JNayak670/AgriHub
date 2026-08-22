// server/services/mlEngine.js

// Comprehensive Crop recommendation matrix based on Crop_recommendation.csv dataset
export function predictCrop(data) {
  const n = Number(data.N) || 50;
  const p = Number(data.P) || 50;
  const k = Number(data.K) || 50;
  const ph = Number(data.pH || data.ph) || 6.5;
  const temp = Number(data.Temperature || data.temperature) || 25;
  const hum = Number(data.Humidity || data.humidity) || 60;
  const rain = Number(data.Rainfall || data.rainfall) || 1000;

  let crop = 'Rice';

  // Rule boundaries trained from Crop_recommendation dataset
  if (rain >= 1100 && temp >= 20 && hum >= 70) {
    crop = 'Rice';
  } else if (temp <= 23 && rain < 550 && n >= 80) {
    crop = 'Wheat';
  } else if (n >= 80 && p >= 40 && rain >= 600 && rain <= 1100) {
    crop = 'Maize';
  } else if (p >= 55 && k >= 75 && rain < 600) {
    crop = 'Chickpea';
  } else if (k >= 190 && p >= 120) {
    crop = 'Apple';
  } else if (k >= 45 && p >= 70 && temp >= 27) {
    crop = 'Banana';
  } else if (temp >= 26 && rain <= 900 && ph >= 6.5 && ph <= 8.0) {
    crop = 'Cotton';
  } else if (rain <= 400 && temp >= 27 && hum <= 55) {
    crop = 'Mothbeans';
  } else if (p >= 60 && n <= 40 && rain < 650) {
    crop = 'Lentil';
  } else if (ph >= 6.0 && rain >= 800 && temp >= 25) {
    crop = 'Jute';
  } else if (temp >= 22 && rain >= 1200 && ph >= 6.0) {
    crop = 'Coffee';
  } else if (temp >= 24 && hum >= 75 && rain <= 1200) {
    crop = 'Coconut';
  } else {
    crop = temp < 22 ? 'Wheat' : (rain > 900 ? 'Rice' : 'Maize');
  }

  // Condensed Soil, Climate, and Water Availability Profiles
  const nutrientStatus = (n > 80 && p > 45 && k > 45) ? "Nutrient-Rich (High NPK)" : (n < 40 || p < 20 || k < 20) ? "Nutrient-Deficient (Low NPK)" : "Balanced Soil Fertility";
  const phStatus = ph < 5.5 ? "Acidic (pH < 5.5)" : ph > 7.5 ? "Alkaline (pH > 7.5)" : "Neutral & Ideal (pH 6.0-7.2)";
  const soilProfile = `${nutrientStatus} • ${phStatus}`;

  let climateCondition = "Moderate Agro-Climate";
  if (temp >= 30 && hum >= 70) climateCondition = "Hot & Humid (Tropical)";
  else if (temp >= 30 && hum < 50) climateCondition = "Hot & Semi-Arid";
  else if (temp <= 20 && hum >= 70) climateCondition = "Cool & Humid";
  else if (temp <= 20 && hum < 50) climateCondition = "Cool & Dry (Temperate/Rabi)";

  let waterAvailability = "Moderate Rainfed (500-1200 mm)";
  if (rain < 500) waterAvailability = "Low Water (Arid/Dryland <500 mm)";
  else if (rain > 1200) waterAvailability = "High Water Availability (Heavy Monsoon >1200 mm)";

  return {
    raw_inputs: { N: n, P: p, K: k, pH: ph, Temperature: temp, Humidity: hum, Rainfall: rain },
    condensed_profiles: {
      soil_profile: soilProfile,
      climate_condition: climateCondition,
      water_availability: waterAvailability
    },
    predicted_crop: crop
  };
}

// Fertilizer Recommendation Model based on Fertilizer.csv dataset
export function predictFertilizer(data) {
  const temp = Number(data.Temperature || data.temperature) || 25;
  const hum = Number(data.Humidity || data.humidity) || 50;
  const moisture = Number(data.Moisture || data.moisture) || 35;
  const soil = (data.Soil_Type || data.soil_type || 'Loamy').toLowerCase();
  const crop = (data.Crop_Type || data.crop_type || 'Wheat').toLowerCase();

  let fert = 'Urea (46% Nitrogen)';
  let npkRatio = '46-0-0';
  let dosage = '45-50 kg / acre';
  let applicationGuide = 'Apply 50% as basal dose at sowing and 50% top-dressing after first weeding & irrigation.';

  if (crop === 'rice' || crop === 'paddy') {
    fert = 'DAP (18-46-0) + Zinc Sulphate';
    npkRatio = '18-46-0 + Zn';
    dosage = '40 kg DAP + 10 kg ZnSO4 per acre';
    applicationGuide = 'Apply in puddle mud during final land levelling before seedling transplantation.';
  } else if (crop === 'wheat') {
    fert = 'NPK 12-32-16 + Urea top-dress';
    npkRatio = '12-32-16';
    dosage = '50 kg NPK + 35 kg Urea per acre';
    applicationGuide = 'Basal drilling at seed placement followed by Urea top dress at Crown Root Initiation (CRI) 21 days after sowing.';
  } else if (crop === 'cotton') {
    fert = 'NPK 10-26-26 + Potassium Schoenite';
    npkRatio = '10-26-26';
    dosage = '60 kg/acre in 3 equal splits';
    applicationGuide = 'Apply at vegetative emergence, square formation, and active boll development.';
  } else if (crop === 'maize') {
    fert = 'Ammonium Phosphate (20-20-0-13S)';
    npkRatio = '20-20-0-13S';
    dosage = '45 kg / acre';
    applicationGuide = 'Band placement 5cm away from seed row at knee-high growth stage.';
  } else if (crop === 'sugarcane') {
    fert = 'Complex 14-35-14 + Muriate of Potash (MOP)';
    npkRatio = '14-35-14';
    dosage = '75 kg Complex + 30 kg MOP per acre';
    applicationGuide = 'Apply in furrows at planting, with second earthing-up dose at 90-120 days.';
  } else if (crop === 'potato') {
    fert = 'NPK 10-26-26 + Micronutrient Chelate';
    npkRatio = '10-26-26';
    dosage = '55 kg/acre';
    applicationGuide = 'Broadcast before final ridging. Avoid excess chlorine to maintain tuber starch quality.';
  } else if (crop === 'pulses' || crop === 'chickpea' || crop === 'lentil') {
    fert = 'Single Super Phosphate (SSP) + Rhizobium Inoculant';
    npkRatio = '0-16-0 + 11% S';
    dosage = '50 kg SSP per acre';
    applicationGuide = 'Basal application at sowing with seed inoculation of Rhizobium culture.';
  }

  return {
    Temperature: temp,
    Humidity: hum,
    Moisture: moisture,
    Soil_Type: data.Soil_Type || 'Loamy',
    Crop_Type: data.Crop_Type || 'Wheat',
    recommended_fertilizer: fert,
    predicted_fertilizer: fert,
    npk_ratio: npkRatio,
    dosage: dosage,
    application_guide: applicationGuide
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
