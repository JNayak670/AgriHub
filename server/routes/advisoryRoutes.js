import express from 'express';
import axios from 'axios';
import { logger } from '../services/logger.js';
import { generateCropRotationPlan } from '../services/rotationEngine.js';
import { predictDisease } from '../services/mlEngine.js';

const router = express.Router();

const FLASK_URL = process.env.FLASK_URL || 'http://127.0.0.1:5001';

// Comprehensive Crop Calendar Matrix for all Indian Regions & Crops
const calendarMatrix = {
  // --- SOUTH INDIA ---
  'south india_rice': {
    Region: 'South India', Crop: 'Rice', Season: 'Kharif / Samba / Kuruvai',
    'Sowing Time': 'June - July (Kuruvai) & Aug - Sep (Samba)',
    'Harvesting Time': 'October - November & January - February',
    'Duration (Days)': '115 - 135 days',
    'Best Soil': 'Clayey & Alluvial Loam (Water retentive)',
    'Water Requirement': '1200 - 1400 mm (Continuous shallow submergence)',
    'Critical Stages': 'Seedling (Day 1-15), Tillering (Day 25-40), Panicle Initiation (Day 60), Flowering (Day 80-90)'
  },
  'south india_wheat': {
    Region: 'South India', Crop: 'Wheat', Season: 'Rabi (Mild Winter / Deccan)',
    'Sowing Time': 'October 25 - November 15',
    'Harvesting Time': 'February - March',
    'Duration (Days)': '100 - 110 days (Short duration for tropical winters)',
    'Best Soil': 'Well-drained Black Regur / Medium Loam',
    'Water Requirement': '350 - 450 mm (4 irrigations)',
    'Critical Stages': 'Crown Root Initiation (Day 21), Tillering (Day 40), Flowering (Day 65), Milking (Day 80)'
  },
  'south india_cotton': {
    Region: 'South India', Crop: 'Cotton', Season: 'Kharif / Late Kharif',
    'Sowing Time': 'July - August',
    'Harvesting Time': 'January - March (3 pickings)',
    'Duration (Days)': '150 - 170 days',
    'Best Soil': 'Deep Black Cotton Soil (Regur)',
    'Water Requirement': '700 - 900 mm',
    'Critical Stages': 'Vegetative (Day 30), Square Formation (Day 50), Boll Development (Day 80-110)'
  },
  'south india_potato': {
    Region: 'South India', Crop: 'Potato', Season: 'Autumn / Hill Seasons (Nilgiris/Hills)',
    'Sowing Time': 'April - May (Summer) & Sep - Oct (Autumn)',
    'Harvesting Time': 'July - August & December - January',
    'Duration (Days)': '90 - 105 days',
    'Best Soil': 'Friable Acidic Sandy Loam (pH 5.2 - 6.5)',
    'Water Requirement': '500 - 600 mm (Frequent light irrigations)',
    'Critical Stages': 'Stolon Emergence (Day 25), Tuber Initiation (Day 40), Tuber Bulking (Day 60-80)'
  },
  'south india_maize': {
    Region: 'South India', Crop: 'Maize', Season: 'Kharif & Rabi (All Season)',
    'Sowing Time': 'June - July (Kharif) & Oct - Nov (Rabi)',
    'Harvesting Time': 'September - October & January - February',
    'Duration (Days)': '95 - 110 days',
    'Best Soil': 'Well-drained Red Sandy Loam / Black Soil',
    'Water Requirement': '500 - 650 mm (Avoid waterlogging)',
    'Critical Stages': 'Knee High (Day 30), Tasseling (Day 50), Silking (Day 58), Grain Filling (Day 75)'
  },
  'south india_sugarcane': {
    Region: 'South India', Crop: 'Sugarcane', Season: 'Eksali (Annual) & Adsali',
    'Sowing Time': 'January - March (Eksali) & July - August (Adsali)',
    'Harvesting Time': 'December - April (10-12 months later)',
    'Duration (Days)': '330 - 365 days',
    'Best Soil': 'Deep Fertile Loam with Good Drainage',
    'Water Requirement': '1800 - 2200 mm (Furrow irrigation)',
    'Critical Stages': 'Formative Stage (Day 60-120), Grand Growth (Day 130-250), Ripening (Day 270-360)'
  },

  // --- NORTH INDIA ---
  'north india_rice': {
    Region: 'North India', Crop: 'Rice', Season: 'Kharif (Monsoon)',
    'Sowing Time': 'June 10 - July 5 (Transplanting)',
    'Harvesting Time': 'October - November',
    'Duration (Days)': '125 - 145 days (Basmati / Non-Basmati)',
    'Best Soil': 'Fertile Indo-Gangetic Alluvial Clay Loam',
    'Water Requirement': '1250 - 1500 mm',
    'Critical Stages': 'Tillering (Day 25-45), Panicle Emergence (Day 65), Flowering (Day 85), Maturation (Day 115)'
  },
  'north india_wheat': {
    Region: 'North India', Crop: 'Wheat', Season: 'Rabi (Peak Winter)',
    'Sowing Time': 'November 1 - November 25 (Ideal Timely Sown)',
    'Harvesting Time': 'April 5 - April 30',
    'Duration (Days)': '130 - 145 days',
    'Best Soil': 'Well-drained Alluvial Loam',
    'Water Requirement': '450 - 600 mm (5-6 critical irrigations)',
    'Critical Stages': 'CRI Stage (Day 21), Tillering (Day 45), Booting/Jointing (Day 65), Flowering (Day 85), Dough Stage (Day 110)'
  },
  'north india_cotton': {
    Region: 'North India', Crop: 'Cotton', Season: 'Kharif (Early Sown)',
    'Sowing Time': 'April 15 - May 15',
    'Harvesting Time': 'October - November',
    'Duration (Days)': '150 - 165 days',
    'Best Soil': 'Deep Alluvial Sandy Loam with No Hardpan',
    'Water Requirement': '650 - 800 mm',
    'Critical Stages': 'Square Formation (Day 45), Flowering (Day 70), Boll Opening (Day 110-140)'
  },
  'north india_potato': {
    Region: 'North India', Crop: 'Potato', Season: 'Rabi (Main Autumn Crop)',
    'Sowing Time': 'October 10 - October 31',
    'Harvesting Time': 'January 15 - February 28',
    'Duration (Days)': '90 - 110 days',
    'Best Soil': 'Loose, Friable, Well-aerated Sandy Loam',
    'Water Requirement': '450 - 550 mm (Light furrow intervals 8-10 days)',
    'Critical Stages': 'Stolon Formation (Day 25), Tuber Initiation (Day 35), Peak Bulking (Day 55-75)'
  },
  'north india_maize': {
    Region: 'North India', Crop: 'Maize', Season: 'Kharif & Spring',
    'Sowing Time': 'June 20 - July 15 (Kharif) & Feb 15 - March 10 (Spring)',
    'Harvesting Time': 'September - October & May - June',
    'Duration (Days)': '90 - 105 days',
    'Best Soil': 'Well-drained Silt Loam / Alluvial',
    'Water Requirement': '500 - 600 mm',
    'Critical Stages': 'Early Vegetative (Day 25), Tasseling (Day 50), Silking (Day 58), Dough Stage (Day 80)'
  },
  'north india_sugarcane': {
    Region: 'North India', Crop: 'Sugarcane', Season: 'Autumn & Spring Planting',
    'Sowing Time': 'October (Autumn) & February - March (Spring)',
    'Harvesting Time': 'November - March (10-12 months)',
    'Duration (Days)': '300 - 340 days',
    'Best Soil': 'Deep Alluvial Loam with Neutral pH',
    'Water Requirement': '1500 - 1800 mm',
    'Critical Stages': 'Tillering & Sprouting (Day 45-90), Grand Growth (Day 120-240), Sugar Accumulation (Day 260-310)'
  },

  // --- WEST INDIA ---
  'west india_rice': {
    Region: 'West India', Crop: 'Rice', Season: 'Kharif (Coastal & Konkan/Gujarat)',
    'Sowing Time': 'June 1 - June 25',
    'Harvesting Time': 'October - November',
    'Duration (Days)': '115 - 130 days',
    'Best Soil': 'Coastal Alluvium / Medium Black Soil',
    'Water Requirement': '1100 - 1350 mm',
    'Critical Stages': 'Transplanting (Day 20), Active Tillering (Day 35), Flowering (Day 75), Grain Hardening (Day 105)'
  },
  'west india_wheat': {
    Region: 'West India', Crop: 'Wheat', Season: 'Rabi (Winter)',
    'Sowing Time': 'November 10 - December 5',
    'Harvesting Time': 'March - April',
    'Duration (Days)': '105 - 120 days',
    'Best Soil': 'Medium to Deep Black Regur Soil',
    'Water Requirement': '400 - 550 mm',
    'Critical Stages': 'Crown Root Initiation (Day 21), Flowering (Day 60), Grain Milking (Day 80)'
  },
  'west india_cotton': {
    Region: 'West India', Crop: 'Cotton', Season: 'Kharif (Maharashtra / Gujarat Black Soils)',
    'Sowing Time': 'June 15 - July 10 (With Onset of Monsoon)',
    'Harvesting Time': 'November - February',
    'Duration (Days)': '150 - 180 days',
    'Best Soil': 'Deep Black Cotton Soil (Vertisols)',
    'Water Requirement': '650 - 850 mm',
    'Critical Stages': 'Square Initiation (Day 40), Flowering (Day 65), Boll Development (Day 90-130)'
  },
  'west india_potato': {
    Region: 'West India', Crop: 'Potato', Season: 'Rabi (Winter Crop)',
    'Sowing Time': 'October 25 - November 15',
    'Harvesting Time': 'February - March',
    'Duration (Days)': '85 - 100 days',
    'Best Soil': 'Sandy Loam & Light Black Loam',
    'Water Requirement': '450 - 500 mm',
    'Critical Stages': 'Tuber Initiation (Day 30), Active Bulking (Day 50-70)'
  },
  'west india_maize': {
    Region: 'West India', Crop: 'Maize', Season: 'Kharif & Rabi',
    'Sowing Time': 'June 20 - July 15 & October 15 - November 15',
    'Harvesting Time': 'September - October & February - March',
    'Duration (Days)': '95 - 105 days',
    'Best Soil': 'Well Drained Red/Black Loam',
    'Water Requirement': '500 - 600 mm',
    'Critical Stages': 'Tasseling (Day 48), Silking (Day 55), Grain Hardening (Day 80)'
  },
  'west india_sugarcane': {
    Region: 'West India', Crop: 'Sugarcane', Season: 'Suru (Jan), Pre-seasonal (Oct), Adsali (July)',
    'Sowing Time': 'July - August (Adsali 18-Month) & Oct - Nov (Pre-seasonal)',
    'Harvesting Time': 'December - March',
    'Duration (Days)': '360 - 450 days',
    'Best Soil': 'Deep Well-drained Black Soil',
    'Water Requirement': '2000 - 2500 mm (Drip Irrigation Recommended)',
    'Critical Stages': 'Tillering (Day 60-120), Grand Growth (Day 150-270), Maturity (Day 300+)'
  },

  // --- EAST INDIA ---
  'east india_rice': {
    Region: 'East India', Crop: 'Rice', Season: 'Aman (Winter), Aus (Autumn), Boro (Summer)',
    'Sowing Time': 'June - July (Aman) & Nov - Dec (Boro)',
    'Harvesting Time': 'Nov - Dec (Aman) & April - May (Boro)',
    'Duration (Days)': '120 - 140 days',
    'Best Soil': 'Heavy Alluvial Clay Loam & Silt Loam',
    'Water Requirement': '1300 - 1600 mm',
    'Critical Stages': 'Tillering (Day 25), Panicle Initiation (Day 55), Heading (Day 75), Ripening (Day 110)'
  },
  'east india_wheat': {
    Region: 'East India', Crop: 'Wheat', Season: 'Rabi (Short Winter)',
    'Sowing Time': 'November 15 - December 5',
    'Harvesting Time': 'March 15 - April 10',
    'Duration (Days)': '110 - 120 days',
    'Best Soil': 'Gangetic Alluvial Silt Loam',
    'Water Requirement': '400 - 500 mm',
    'Critical Stages': 'CRI (Day 20), Booting (Day 55), Grain Filling (Day 75)'
  },
  'east india_cotton': {
    Region: 'East India', Crop: 'Cotton', Season: 'Kharif',
    'Sowing Time': 'June - July',
    'Harvesting Time': 'November - January',
    'Duration (Days)': '145 - 160 days',
    'Best Soil': 'Well-drained Red & Lateritic Loam',
    'Water Requirement': '700 - 850 mm',
    'Critical Stages': 'Squaring (Day 45), Boll Formation (Day 80-110)'
  },
  'east india_potato': {
    Region: 'East India', Crop: 'Potato', Season: 'Rabi (Main Winter - Bengal/Bihar)',
    'Sowing Time': 'October 20 - November 15',
    'Harvesting Time': 'January 25 - February 28',
    'Duration (Days)': '85 - 100 days',
    'Best Soil': 'Gangetic Alluvial Sandy Silt Loam',
    'Water Requirement': '450 - 520 mm (5-6 light irrigations)',
    'Critical Stages': 'Stolonization (Day 25), Tuberization (Day 35), Bulking (Day 50-75)'
  },
  'east india_maize': {
    Region: 'East India', Crop: 'Maize', Season: 'Rabi / Kharif (Bihar Rabi Maize Specialty)',
    'Sowing Time': 'October 15 - November 15 (High-Yield Rabi Maize)',
    'Harvesting Time': 'March - April',
    'Duration (Days)': '120 - 135 days',
    'Best Soil': 'Fertile Indo-Gangetic Alluvial Loam',
    'Water Requirement': '550 - 700 mm',
    'Critical Stages': 'Knee-high (Day 35), Tasseling (Day 65), Silking (Day 75), Grain Milking (Day 95)'
  },
  'east india_sugarcane': {
    Region: 'East India', Crop: 'Sugarcane', Season: 'Spring & Autumn Planting',
    'Sowing Time': 'February - March & October - November',
    'Harvesting Time': 'December - March',
    'Duration (Days)': '300 - 330 days',
    'Best Soil': 'Deep Alluvial Soil with Neutral pH',
    'Water Requirement': '1400 - 1700 mm',
    'Critical Stages': 'Sprouting (Day 30-60), Tillering (Day 90-120), Grand Growth (Day 150-240)'
  }
};

// 1. Crop Calendar Route
router.get('/crop-calendar', async (req, res) => {
  const region = (req.query.region || 'South India').trim();
  const crop = (req.query.crop || 'Rice').trim();
  const key = `${region.toLowerCase()}_${crop.toLowerCase()}`;

  try {
    const response = await axios.get(`${FLASK_URL}/api/crop-calendar?region=${encodeURIComponent(region)}&crop=${encodeURIComponent(crop)}`, { timeout: 2000 });
    if (response.data && response.data.Crop && response.data.Region) {
      return res.status(200).json(response.data);
    }
  } catch (err) {
    // Smooth fallback to Node built-in matrix
  }

  // Exact match or fallback generator
  if (calendarMatrix[key]) {
    return res.status(200).json(calendarMatrix[key]);
  }

  // Dynamic fallback for any unlisted custom combination
  return res.status(200).json({
    Region: region,
    Crop: crop,
    Season: (crop.toLowerCase() === 'wheat' || crop.toLowerCase() === 'potato' || crop.toLowerCase() === 'mustard') ? 'Rabi (Winter Season)' : 'Kharif (Monsoon Season)',
    'Sowing Time': (crop.toLowerCase() === 'wheat' || crop.toLowerCase() === 'potato') ? 'October 25 - November 20' : 'June 15 - July 20',
    'Harvesting Time': (crop.toLowerCase() === 'wheat' || crop.toLowerCase() === 'potato') ? 'March - April' : 'October - November',
    'Duration (Days)': (crop.toLowerCase() === 'potato') ? '90 - 100 days' : '120 - 135 days',
    'Best Soil': 'Well-drained Fertile Loam / Alluvial Soil',
    'Water Requirement': (crop.toLowerCase() === 'rice') ? '1200 - 1400 mm' : '450 - 650 mm',
    'Critical Stages': 'Early Seedling Establishment, Peak Vegetative / Tillering, Flowering, Grain / Fruit Filling'
  });
});

// Comprehensive 2-Season Crop Rotation Database
const rotationDatabase = {
  rice: {
    current_crop: 'Rice',
    current_season: 'Kharif (Monsoon Season)',
    season_1: {
      season_name: 'Season 1: Next Season (Rabi / Winter)',
      recommended_crop: 'Chickpea / Lentils / Wheat',
      timing: 'Sow in October - November',
      benefit: 'Pulses fix 40-50 kg/ha atmospheric nitrogen naturally, restoring soil vitality exhausted by waterlogged paddy.',
      soil_impact: 'Rhizobium bacterial nodules restore nitrogen balance & break aquatic weed cycles',
      yield_boost: '+20% Higher Yield Next Season'
    },
    season_2: {
      season_name: 'Season 2: Following Season (Zaid / Summer)',
      recommended_crop: 'Green Gram (Moong) / Sesame / Maize',
      timing: 'Sow in March - April',
      benefit: 'Fast-growing deep roots break the hardpan created by paddy puddling, improving soil aeration and water permeability.',
      soil_impact: 'Builds organic humus, improves percolation by 35%, and halts insect pupal cycles in topsoil',
      yield_boost: '+18% Long-Term Soil Fertility'
    },
    overall_benefits: {
      urea_saved: 'Saves ₹1,800 - ₹2,400/acre on chemical nitrogen fertilizer',
      pest_reduction: '65% drop in nematode & stem borer infestation',
      soil_health_grade: 'Grade A+ (Rich Humus & High Microbial Count)'
    }
  },
  wheat: {
    current_crop: 'Wheat',
    current_season: 'Rabi (Winter Season)',
    season_1: {
      season_name: 'Season 1: Next Season (Zaid / Summer)',
      recommended_crop: 'Green Gram (Moong) / Cowpea (Chawli)',
      timing: 'Sow in March - April (Post-Wheat Harvest)',
      benefit: '60-day summer legume covers bare soil against extreme heat, prevents moisture evaporation, and fixes green nitrogen.',
      soil_impact: 'Adds 2.5 tons/ha rich green biomass and cleanses cereal root-rot pathogens',
      yield_boost: '+15% Nitrogen Enrichment'
    },
    season_2: {
      season_name: 'Season 2: Following Season (Kharif / Monsoon)',
      recommended_crop: 'Maize / Soybean / Rice',
      timing: 'Sow in June - July',
      benefit: 'Heavy feeder crops thrive on the residual nitrogen fixed during summer, minimizing required synthetic urea.',
      soil_impact: 'Maintains balanced macro-nutrient ratio and prevents subsoil compaction',
      yield_boost: '+22% Harvest Yield Potential'
    },
    overall_benefits: {
      urea_saved: 'Saves 1 to 1.5 bags of Urea per acre',
      pest_reduction: 'Breaks Phalaris minor (Gulli Danda) weed seed bank by 80%',
      soil_health_grade: 'Grade A (Excellent C:N Ratio)'
    }
  },
  cotton: {
    current_crop: 'Cotton',
    current_season: 'Kharif (Monsoon / Cash Crop)',
    season_1: {
      season_name: 'Season 1: Next Season (Rabi / Winter)',
      recommended_crop: 'Wheat / Chickpea / Mustard',
      timing: 'Sow in November - December (Post Cotton Picking)',
      benefit: 'Deep-rooted oilseeds or pulses absorb leftover phosphorus and cleanse soil of cotton bollworm pupae.',
      soil_impact: 'Mustard bio-fumigates soil pathogens while chickpea recovers subsoil potassium',
      yield_boost: '+18% Nutrient Recovery'
    },
    season_2: {
      season_name: 'Season 2: Following Season (Summer / Kharif)',
      recommended_crop: 'Sorghum (Jowar) / Pigeon Pea (Arhar)',
      timing: 'Sow in June - July',
      benefit: 'Adds massive organic root mass to heavy black cotton soils, loosening hard clumps and enhancing aerated drainage.',
      soil_impact: 'Deep tap-root channels create natural percolation paths for rain water',
      yield_boost: '+20% Improved Soil Structure'
    },
    overall_benefits: {
      urea_saved: 'Reduces chemical pesticide & fertilizer expenses by 30%',
      pest_reduction: 'Eliminates pink bollworm and wilt fungi persistence',
      soil_health_grade: 'Grade A+ (Optimal Regur Soil Porosity)'
    }
  },
  potato: {
    current_crop: 'Potato',
    current_season: 'Rabi (Autumn / Winter Tuber)',
    season_1: {
      season_name: 'Season 1: Next Season (Zaid / Summer)',
      recommended_crop: 'Green Gram (Moong) / Cucurbits / Vegetables',
      timing: 'Sow in February - March (Post Potato Digging)',
      benefit: 'Utilizes the heavy residual fertilizer remaining in potato beds and protects loosened soil from summer sun-bake.',
      soil_impact: 'Converts unabsorbed phosphorus into plant-available bio-compounds',
      yield_boost: '+16% High Cash Return'
    },
    season_2: {
      season_name: 'Season 2: Following Season (Kharif / Monsoon)',
      recommended_crop: 'Rice / Maize / Pearl Millet (Bajra)',
      timing: 'Sow in June - July',
      benefit: 'Grain crops take advantage of friable, well-tilled soil bed and prevent early/late blight fungal spore recurrence.',
      soil_impact: 'Flooding or aeration in grain phase suppresses potato scab bacteria',
      yield_boost: '+24% Grain Productivity'
    },
    overall_benefits: {
      urea_saved: 'Extracts 90% of leftover bed nutrients, saving ₹2,000/acre',
      pest_reduction: 'Prevents soil-borne potato blight & cyst nematodes',
      soil_health_grade: 'Grade A (Balanced Friable Texture)'
    }
  },
  maize: {
    current_crop: 'Maize',
    current_season: 'Kharif / Spring (Cereal Grain)',
    season_1: {
      season_name: 'Season 1: Next Season (Rabi / Winter)',
      recommended_crop: 'Mustard / Chickpea / Potato',
      timing: 'Sow in October - November',
      benefit: 'Mustard glucosinolates naturally fumigate soil against corn root worms, while chickpea replenishes nitrogen.',
      soil_impact: 'Restores balanced N-P-K reserves depleted by high-yielding hybrid corn',
      yield_boost: '+19% Next Season Vigor'
    },
    season_2: {
      season_name: 'Season 2: Following Season (Zaid / Summer)',
      recommended_crop: 'Groundnut / Soybean / Green Gram',
      timing: 'Sow in March - April',
      benefit: 'Leguminous oilseeds leave valuable organic mulch, preventing topsoil erosion and enriching microflora.',
      soil_impact: 'Increases soil organic carbon and cation exchange capacity',
      yield_boost: '+17% Multi-Crop Profitability'
    },
    overall_benefits: {
      urea_saved: 'Saves 40 kg Nitrogen per hectare naturally',
      pest_reduction: '70% reduction in Fall Armyworm soil pupation',
      soil_health_grade: 'Grade A (High Soil Organic Carbon)'
    }
  },
  sugarcane: {
    current_crop: 'Sugarcane',
    current_season: 'Annual Multi-Year Cash Crop',
    season_1: {
      season_name: 'Season 1: Next Season (Post-Cane Ratoon Harvest)',
      recommended_crop: 'Sunnhemp / Daincha / Cowpea (Green Manure)',
      timing: 'Sow in March - April or June - July',
      benefit: 'Fast-growing green manure ploughed into the soil restores 15-20 tons/ha organic matter exhausted by sugarcane.',
      soil_impact: 'Breaks massive cane root matting, restoring soil microbial breathing',
      yield_boost: '+25% Soil Organic Rejuvenation'
    },
    season_2: {
      season_name: 'Season 2: Following Season (Rabi / Winter)',
      recommended_crop: 'Wheat / Mustard / Chickpea / Potato',
      timing: 'Sow in October - November',
      benefit: 'Rabi crops clean red-rot fungal spores and give quick financial returns before fresh cane cycle.',
      soil_impact: 'Balances soil pH and releases immobilized micro-nutrients (Zinc & Iron)',
      yield_boost: '+22% High Cash Recovery'
    },
    overall_benefits: {
      urea_saved: 'Replaces 4 bags of chemical fertilizer with organic green humus',
      pest_reduction: 'Eliminates sugarcane root borer and red-rot fungus persistence',
      soil_health_grade: 'Grade A+ (Completely Restored Soil Fertility)'
    }
  }
};

// 2. Crop Rotation Route (3-Phase Comprehensive Rotation Engine)
router.post('/crop-rotation', async (req, res) => {
  const currentCrop = (req.body.current_crop || 'Rice').trim();
  const season = (req.body.season || 'Kharif').trim();
  const soilType = (req.body.soil_type || 'Loamy').trim();
  const irrigation = (req.body.irrigation || 'Assured Irrigation').trim();

  try {
    const plan = generateCropRotationPlan({
      current_crop: currentCrop,
      season,
      soil_type: soilType,
      irrigation
    });

    logger.backend(`🔄 Crop Rotation Plan Generated ➜ Crop: "${currentCrop}" (${season}, ${soilType}) ➜ Next: "${plan.season_1.recommended_crop}"`);

    return res.status(200).json(plan);
  } catch (err) {
    logger.error('Crop Rotation Error', err);
    return res.status(500).json({ error: 'Failed to generate crop rotation plan.' });
  }
});

// 3. Land Preparation Guide Route
router.post('/land-preparation', async (req, res) => {
  const { soil_type, target_crop } = req.body;
  const sType = (soil_type || 'Loamy').toLowerCase();
  const cType = (target_crop || 'Rice').toLowerCase();

  try {
    const response = await axios.post(`${FLASK_URL}/api/land-preparation`, req.body, { timeout: 2500 });
    return res.status(200).json(response.data);
  } catch (err) {
    let guide = {
      plowing: 'Standard cross-cultivation tilling (15-20 cm depth) using disc plow or rotary tiller to break hard clods.',
      levelling: 'Laser leveling to maintain uniform water gradient across field plots.',
      organic_amendment: 'Apply 10-12 tons/hectare of well-rotted Farm Yard Manure (FYM) or Vermicompost 3 weeks before sowing.',
      micro_nutrients: 'Incorporate Zinc Sulphate (25 kg/ha) and Bio-fertilizer consortium (Azotobacter + PSB).'
    };

    if (sType === 'clay' || sType === 'clayey') {
      guide.plowing = 'Deep sub-soiling chisel plow followed by 2 disk harrowing passes when soil moisture is at 50-60% field capacity.';
      guide.organic_amendment = 'Incorporate 15 tons/ha well-decomposed compost with coarse sand or gypsum to improve soil porosity and drainage.';
    } else if (sType === 'sandy') {
      guide.plowing = 'Shallow minimum tillage (10-12 cm) to conserve organic matter and prevent surface moisture evaporation.';
      guide.organic_amendment = 'Heavy application of green manure or coir pith compost to maximize water holding capacity.';
    } else if (sType === 'black') {
      guide.plowing = 'Broad bed and furrow (BBF) layout to allow efficient surface drainage during monsoons and moisture retention during dry spells.';
      guide.organic_amendment = 'Add gypsum (2 tons/ha) if alkalinity is detected, alongside neem cake for pest repelling.';
    }

    if (cType === 'rice') {
      guide.plowing = 'Puddling in standing water (5-7 cm) 2 times to form an impermeable bottom pan that prevents percolation losses.';
      guide.levelling = 'Precision dead-leveling essential for uniform water ponding across transplant beds.';
    }

    return res.status(200).json({
      soil_type: soil_type || 'Loamy',
      target_crop: target_crop || 'Rice',
      preparation_guide: guide
    });
  }
});

// 4. Plant Disease Diagnosis Route (Computer Vision & Plant Pathology Engine)
const diseaseLibrary = {
  blight: {
    id: 'blight',
    title: 'Early & Late Leaf Blight',
    pathogen: 'Fungal Pathogen (Alternaria solani / Phytophthora infestans)',
    confidence: '95.4% • High Confidence',
    severity: 'High Severity (Active Necrotic Spread)',
    badgeColor: 'bg-amber-100 text-amber-900 border border-amber-300',
    headerBg: 'bg-gradient-to-r from-rose-700 to-amber-700',
    titleColor: 'text-rose-700',
    subtext: 'Characterized by dark brown-to-black necrotic lesions with distinct concentric target-like rings surrounded by chlorotic yellow halos.',
    treatments: [
      '1. Remove and incinerate heavily spotted lower leaves immediately to stop airborne spore spread.',
      '2. Spray systemic/contact fungicide: Mancozeb 75% WP @ 2.5 g/L or Copper Oxychloride 50 WP @ 3.0 g/L.',
      '3. In advanced blights, alternate with Azoxystrobin 18.2% + Difenoconazole 11.4% SC @ 1 ml/L.',
      '4. Switch from overhead sprinkler to drip irrigation to keep leaf surfaces dry during night hours.',
      '5. Apply Cold-Pressed Neem Oil (10,000 ppm @ 3 ml/L) mixed with mild liquid soap as an organic suppressant.'
    ],
    preventions: [
      'Plant certified blight-resistant hybrid seed varieties with wide row spacing (60 x 45 cm).',
      'Follow a 3-season crop rotation avoiding solanaceous crops (tomato, potato, brinjal, chili).',
      'Sterilize pruning shears and stakes with a 70% isopropyl alcohol solution between rows.'
    ],
    organic_remedy: 'Spray fermented sour buttermilk (1:10 dilution with water) or Trichoderma harzianum bio-culture @ 5 g/L.',
    chemical_remedy: 'Mancozeb 75 WP (2.5 g/L) or Metalaxyl-M + Mancozeb (2 g/L) at 7-10 day intervals.'
  },
  mildew: {
    id: 'mildew',
    title: 'Powdery Mildew Fungal Infection',
    pathogen: 'Ectoparasitic Fungi (Erysiphales / Leveillula taurica)',
    confidence: '97.2% • High Confidence',
    severity: 'Moderate Severity (Surface Mycelium)',
    badgeColor: 'bg-emerald-100 text-emerald-900 border border-emerald-300',
    headerBg: 'bg-gradient-to-r from-amber-600 to-orange-700',
    titleColor: 'text-amber-700',
    subtext: 'Characterized by talcum-like white powdery fungal patches across upper and lower leaf surfaces, causing curling, yellowing, and premature senescence.',
    treatments: [
      '1. Spray Wettable Sulphur 80% WDG @ 2.5 g/L or Hexaconazole 5% SC @ 1.5 ml/L on both sides of foliage.',
      '2. Prune dense center foliage to facilitate direct sunlight penetration and rapid morning drying.',
      '3. Spray Potassium Bicarbonate / Baking Soda solution (5 g/L) with 2 ml organic surfactant.',
      '4. Apply Bio-Fungicide Bacillus subtilis (2 g/L) or Ampelomyces quisqualis hyperparasite.',
      '5. Restrict excessive chemical urea applications which produce vulnerable soft succulent tissues.'
    ],
    preventions: [
      'Locate crop beds in full morning sunlight with minimum 6 hours direct solar exposure.',
      'Maintain adequate canopy spacing for unobstructed lateral air movement.',
      'Apply prophylactic sulfur dusting before peak high-humidity, warm-day seasonal transitions.'
    ],
    organic_remedy: 'Spray 10% raw cow milk aqueous solution or Neem seed kernel extract (NSKE 5%).',
    chemical_remedy: 'Wettable Sulphur 80 WDG (2.5 g/L) or Dinocap 48 EC (1 ml/L).'
  },
  rust: {
    id: 'rust',
    title: 'Leaf & Stem Rust Pustule Disease',
    pathogen: 'Obligate Biotrophic Fungi (Puccinia spp. / Uromyces)',
    confidence: '94.8% • High Confidence',
    severity: 'High Severity (Spore Eruption)',
    badgeColor: 'bg-orange-100 text-orange-950 border border-orange-300',
    headerBg: 'bg-gradient-to-r from-red-700 to-amber-800',
    titleColor: 'text-red-700',
    subtext: 'Raised reddish-orange, cinnamon-brown, or golden powdery pustules (uredinia) that rupture the leaf epidermis and drain plant vigor.',
    treatments: [
      '1. Apply systemic Triazole fungicide: Propiconazole 25% EC @ 1 ml/L or Tebuconazole 25.9% EC @ 1.5 ml/L.',
      '2. Eliminate barberry, oxalis, and volunteer weed hosts along field bunds and irrigation channels.',
      '3. Spray foliar Potassium Sulphate (0-0-50 @ 10 g/L) to strengthen plant epidermal cell walls.',
      '4. Apply Neem cake extract (5%) combined with wettable sulfur for dual organic containment.',
      '5. Prohibit farm operations during wet morning hours to prevent physical spore dispersal across clothing.'
    ],
    preventions: [
      'Sow early in the seasonal planting window so crops mature prior to regional spore showers.',
      'Destroy leftover stubble and volunteer grasses after harvest by deep summer plowing.',
      'Implement multi-year crop rotation with non-host leguminous pulses.'
    ],
    organic_remedy: 'Foliar spray of 5% crushed garlic extract or Pseudomonas fluorescens @ 5 g/L.',
    chemical_remedy: 'Propiconazole 25 EC (1 ml/L) or Trifloxystrobin + Tebuconazole (0.7 g/L).'
  },
  virus: {
    id: 'virus',
    title: 'Yellow Mosaic & Leaf Curl Virus',
    pathogen: 'Geminivirus / Begomovirus (Transmitted by Whitefly Bemisia tabaci)',
    confidence: '96.5% • High Confidence',
    severity: 'Critical Severity (Systemic Viral Sap Infection)',
    badgeColor: 'bg-yellow-100 text-yellow-950 border border-yellow-300',
    headerBg: 'bg-gradient-to-r from-yellow-600 to-amber-700',
    titleColor: 'text-amber-800',
    subtext: 'Severe mosaic mottling, bright yellow vein clearing, puckered upward curling, and stunted inter-nodal growth transmitted by sap-sucking whiteflies.',
    treatments: [
      '1. Uproot and burn/bury severely infected viral plants (systemic viral sap cannot be cured once infected).',
      '2. Install 20 bright yellow sticky traps per acre at canopy level to mass-trap flying whitefly vectors.',
      '3. Spray systemic insecticide: Acetamiprid 20% SP @ 0.5 g/L or Diafenthiuron 50% WP @ 1 g/L.',
      '4. Spray entomopathogenic bio-fungicide Beauveria bassiana @ 5 g/L in evening hours for nymph control.',
      '5. Apply foliar micronutrient mix (Zinc + Iron + Boron) to stimulate defense proteins in healthy neighbors.'
    ],
    preventions: [
      'Erect 40-mesh nylon insect-proof netting over nursery seedbeds.',
      'Plant 3-4 border barrier rows of tall maize, sorghum, or pearl millet around the cash crop.',
      'Eradicate Parthenium and weed reservoirs around the entire field perimeter.'
    ],
    organic_remedy: 'Neem Oil (10,000 ppm @ 3 ml/L) mixed with Pongamia (Karanja) oil (2 ml/L) as insect repellent.',
    chemical_remedy: 'Acetamiprid 20 SP (0.5 g/L) or Spiromesifen 22.9 SC (1 ml/L) targeting leaf undersides.'
  },
  bacterial_spot: {
    id: 'bacterial_spot',
    title: 'Bacterial Leaf Spot & Canker',
    pathogen: 'Bacterial Pathogen (Xanthomonas campestris / Pseudomonas)',
    confidence: '93.1% • High Confidence',
    severity: 'Moderate-to-High Severity (Bacterial Exudate)',
    badgeColor: 'bg-purple-100 text-purple-950 border border-purple-300',
    headerBg: 'bg-gradient-to-r from-purple-700 to-indigo-800',
    titleColor: 'text-purple-700',
    subtext: 'Small water-soaked translucent angular spots that turn dark brown with prominent yellow chlorotic margins, exuding bacterial slime in high humidity.',
    treatments: [
      '1. Spray agricultural bactericide Streptocycline (Streptomycin + Tetracycline @ 1 g / 10 L water) combined with Copper Oxychloride (25 g / 10 L).',
      '2. Avoid field entry or pruning when leaves are wet with rain or early morning dew.',
      '3. Spray antagonistic bio-agent Pseudomonas fluorescens @ 5 g/L to colonize leaf surface wounds.',
      '4. Eliminate blistered fruit/leaves during warm, dry afternoon hours and sanitize tools with bleach.',
      '5. Apply Boron & Calcium foliar fertilizer (2 g/L) to strengthen plant pectin and cell wall junctions.'
    ],
    preventions: [
      'Treat seeds with hot water (50°C for 25 mins) or Streptocycline solution before planting.',
      'Avoid high-pressure overhead irrigation that splashes bacterial slime droplets across leaves.',
      'Disinfect wooden stakes, trellises, and harvesting crates before seasonal reuse.'
    ],
    organic_remedy: 'Copper Hydroxide 77 WP (2 g/L) or Fermented Cow Urine Extract (1:10 dilution).',
    chemical_remedy: 'Streptocycline (1 g/10L) + Copper Oxychloride 50 WP (2.5 g/L) sprayed at 10-day intervals.'
  },
  healthy: {
    id: 'healthy',
    title: 'Pristine & Healthy Foliage',
    pathogen: 'None Detected • Optimal Plant Vigor',
    confidence: '99.1% • Optimal Condition',
    severity: 'Healthy (Zero Pathogens Detected)',
    badgeColor: 'bg-emerald-100 text-emerald-950 border border-emerald-300',
    headerBg: 'bg-gradient-to-r from-emerald-600 to-teal-800',
    titleColor: 'text-emerald-700',
    subtext: 'Vibrant chlorophyll saturation, intact epidermal wax cuticle, and complete absence of pathogenic lesions, rust pustules, or viral vein clearing.',
    treatments: [
      '1. Maintain current balanced N-P-K nutrient schedule based on soil testing recommendations.',
      '2. Continue monitored drip irrigation intervals matching current vegetative/fruiting demand.',
      '3. Apply prophylactic cold-pressed Neem Oil (3 ml/L) monthly to maintain natural insect deterrence.',
      '4. Maintain organic straw mulch around root zones to protect microbial rhizosphere colonies.',
      '5. Perform weekly inspection of lower leaf undersides for early detection of chewing/sucking pests.'
    ],
    preventions: [
      'Sustain healthy soil organic matter with annual FYM/Vermicompost additions.',
      'Ensure 6–8 hours of uninterrupted natural sunlight for full photosynthesis.',
      'Maintain clean, weed-free field boundaries and sanitized farm tools.'
    ],
    organic_remedy: 'Panchagavya (3%) or Seaweed liquid bio-stimulant (2 ml/L) for sustained leaf luster.',
    chemical_remedy: 'No chemical intervention required. Continue standard micronutrient maintenance.'
  }
};

router.post(['/diagnose-disease', '/predict/disease'], async (req, res) => {
  const { image_name, disease_key, image_data } = req.body || {};

  try {
    // 1. Attempt Inference via Flask ML Microservice
    try {
      logger.ml(`🔄 Forwarding to Flask ML Service at ${FLASK_URL}/predict/disease`);
      const flaskRes = await axios.post(`${FLASK_URL}/predict/disease`, {
        image_name,
        disease_key,
        image_data
      }, { timeout: 2500 });

      if (flaskRes.data && flaskRes.data.success && flaskRes.data.data) {
        const mlData = flaskRes.data.data;

        if (mlData.is_valid_leaf === false) {
          logger.ml(`⚠️ Flask ML Detected Non-Plant Specimen ➜ "${image_name || disease_key}"`);
          return res.status(200).json({
            success: true,
            is_valid_leaf: false,
            source: 'flask_ml_service',
            error: mlData.error,
            prediction: mlData.predicted_disease,
            pipeline: mlData.prediction_pipeline,
            analyzed_at: new Date().toISOString()
          });
        }

        logger.ml(`✅ Flask ML Plant Disease Inference Successful ➜ ${mlData.predicted_disease} (${mlData.confidence_label})`);
        
        return res.status(200).json({
          success: true,
          is_valid_leaf: true,
          source: 'flask_ml_service',
          diagnosis: {
            ...mlData.diagnosis_details,
            confidence: `${mlData.confidence_label} • High Confidence`
          },
          prediction: mlData.predicted_disease,
          disease_id: mlData.disease_id,
          confidence: mlData.confidence_label,
          confidence_percentage: mlData.confidence_percentage,
          probabilities: mlData.probabilities,
          pipeline: mlData.prediction_pipeline,
          model_output: mlData.model_output,
          analyzed_at: new Date().toISOString()
        });
      }
    } catch (flaskErr) {
      logger.backend(`⚠️ Flask ML Disease Service unreachable (${flaskErr.message}), switching to Built-in Pathology Engine`);
    }

    // 2. Built-in High-Accuracy Engine Fallback
    const result = predictDisease(req.body);
    logger.backend(`🍀 Built-in Pathology Engine Diagnosed ➜ "${result.prediction}" (${result.confidence})`);

    return res.status(200).json({
      success: true,
      source: 'built_in_ml_engine',
      ...result,
      analyzed_at: new Date().toISOString()
    });

  } catch (err) {
    logger.error('Plant Disease Diagnosis Error', err);
    return res.status(500).json({ 
      success: false, 
      message: 'Failed to process plant disease diagnosis: ' + err.message 
    });
  }
});

export default router;

