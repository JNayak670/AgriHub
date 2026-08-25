// client/src/constants/fertilizerData.js

export const FERTILIZER_PROFILES = {
  "Urea": {
    name: "Urea",
    npk_ratio: "46-0-0",
    description: "High-nitrogen concentrated fertilizer (46% Nitrogen). Essential for rapid vegetative shoot growth, deep green chlorophyll production, and tillering.",
    dosage: "45–50 kg per acre",
    splits: "2 to 3 splits (50% basal / early vegetative, 50% top-dressing during active tillering/panicle stage)",
    application_guide: "Broadcast evenly in moist soil after weeding and irrigation. Avoid application during intense midday sun or on standing water without soil mixing.",
    best_for: "Nitrogen-deficient soils, leafy crops, cereals, and rapid vegetative boosts."
  },
  "DAP": {
    name: "DAP (Diammonium Phosphate)",
    npk_ratio: "18-46-0",
    description: "Standard primary root-initiator fertilizer containing 18% Ammoniacal Nitrogen and 46% Water-Soluble Phosphate. Accelerates vigorous early root anchoring.",
    dosage: "40–45 kg per acre",
    splits: "100% Basal application at sowing / transplanting",
    application_guide: "Place in the seed furrow 4-5 cm below or to the side of the seed. Do not mix directly in contact with germinating seeds.",
    best_for: "Root establishment, legumes, oilseeds, wheat, and paddy seedling transplantation."
  },
  "10-26-26": {
    name: "NPK 10-26-26",
    npk_ratio: "10-26-26",
    description: "High-potash complex fertilizer containing balanced phosphate and potassium. Enhances pest resistance, lodging resistance, and flower/fruit set.",
    dosage: "50–60 kg per acre",
    splits: "50% Basal at sowing, 50% during flowering / boll development",
    application_guide: "Soil drill or ring placement around crop root zones prior to irrigation.",
    best_for: "Cotton, sugarcane, groundnuts, tubers, and potassium-hungry soils."
  },
  "14-35-14": {
    name: "NPK 14-35-14",
    npk_ratio: "14-35-14",
    description: "High-phosphate complete complex with balanced nitrogen and potassium. Boosts root proliferation and early plant vigor.",
    dosage: "50–55 kg per acre",
    splits: "100% Basal during final land preparation",
    application_guide: "Incorporate into the top 10-15 cm of soil before sowing or planting.",
    best_for: "Pulses, ground nuts, oilseeds, and phosphate-deficient red/sandy soils."
  },
  "17-17-17": {
    name: "NPK 17-17-17",
    npk_ratio: "17-17-17",
    description: "Homogeneous 1:1:1 balanced universal fertilizer supplying equal amounts of Nitrogen, Phosphate, and Potash for steady all-season growth.",
    dosage: "55–65 kg per acre",
    splits: "50% Basal, 50% at first top-dressing (30–35 days)",
    application_guide: "Broadcast and mix with soil followed immediately by light irrigation.",
    best_for: "Vegetables, millets, barley, maize, and general multi-nutrient soil replenishment."
  },
  "20-20": {
    name: "Ammonium Phosphate Sulphate 20-20",
    npk_ratio: "20-20-0 + 13% S",
    description: "Dual-action nitrogen-phosphate fertilizer enriched with 13% plant-available Sulphate Sulphur. Enhances oil content, protein synthesis, and chlorophyll.",
    dosage: "45–50 kg per acre",
    splits: "100% Basal or 2 equal splits in standing crops",
    application_guide: "Band placement 5 cm away from seedling rows. Excellent for sulphur-deficient soils.",
    best_for: "Oil seeds (Mustard/Soybean), Pulses, Sugarcane, and Sandy soils."
  },
  "28-28": {
    name: "Nitrophosphate 28-28",
    npk_ratio: "28-28-0",
    description: "High-grade 1:1 Nitrogen-Phosphate blend designed for high-yielding hybrid crops requiring rapid nitrogen absorption and strong root development.",
    dosage: "40–45 kg per acre",
    splits: "2 equal splits (Sowing + Early Tillering stage)",
    application_guide: "Apply in furrows or band top-dress followed by intercultural cultivation.",
    best_for: "Sugarcane, Tobacco, Hybrid Maize, Wheat, and Cotton."
  }
};

export const getFertilizerDetails = (fertName) => {
  if (!fertName) return FERTILIZER_PROFILES["Urea"];
  const clean = fertName.trim();
  
  if (FERTILIZER_PROFILES[clean]) return FERTILIZER_PROFILES[clean];
  
  // Fuzzy match
  for (const [key, val] of Object.entries(FERTILIZER_PROFILES)) {
    if (clean.includes(key) || key.includes(clean)) return val;
  }
  return {
    name: clean,
    npk_ratio: "Balanced NPK",
    description: "Formulated agro-chemical fertilizer tailored to soil test results.",
    dosage: "45–50 kg per acre",
    splits: "Apply in 2 split doses across crop vegetative and reproductive stages.",
    application_guide: "Broadcast into moist soil followed by irrigation.",
    best_for: "Field crops and general soil fertility restoration."
  };
};
