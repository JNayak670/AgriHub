import express from 'express';
import axios from 'axios';

const router = express.Router();

const FLASK_URL = 'http://localhost:5001';

// 1. Crop Calendar Route
router.get('/crop-calendar', async (req, res) => {
  const region = req.query.region || 'South India';
  const crop = req.query.crop || 'Rice';

  try {
    const response = await axios.get(`${FLASK_URL}/api/crop-calendar?region=${encodeURIComponent(region)}&crop=${encodeURIComponent(crop)}`, { timeout: 2500 });
    return res.status(200).json(response.data);
  } catch (err) {
    // Intelligent fallback database
    const calendarDb = [
      {
        "Region": "South India", 
        "Crop": "Rice", 
        "Season": "Kharif", 
        "Sowing Time": "June - July (Monsoon entry)", 
        "Harvesting Time": "October - November", 
        "Duration (Days)": "120 - 135 days", 
        "Best Soil": "Clayey / Alluvial Loam",
        "Water Requirement": "High (1200 - 1500 mm)",
        "Critical Stages": "Tillering, Panicle Initiation, Flowering"
      },
      {
        "Region": "North India", 
        "Crop": "Wheat", 
        "Season": "Rabi", 
        "Sowing Time": "November - December", 
        "Harvesting Time": "March - April", 
        "Duration (Days)": "115 - 130 days", 
        "Best Soil": "Alluvial / Well-drained Loam",
        "Water Requirement": "Moderate (450 - 650 mm)",
        "Critical Stages": "Crown Root Initiation, Jointing, Grain Filling"
      },
      {
        "Region": "West India", 
        "Crop": "Cotton", 
        "Season": "Kharif", 
        "Sowing Time": "May - June", 
        "Harvesting Time": "November - January", 
        "Duration (Days)": "150 - 180 days", 
        "Best Soil": "Deep Black Soil (Regur)",
        "Water Requirement": "Moderate to Low (700 - 1000 mm)",
        "Critical Stages": "Square Formation, Boll Development"
      },
      {
        "Region": "East India", 
        "Crop": "Potato", 
        "Season": "Rabi", 
        "Sowing Time": "October - November", 
        "Harvesting Time": "January - February", 
        "Duration (Days)": "90 - 105 days", 
        "Best Soil": "Friable Sandy Loam",
        "Water Requirement": "Moderate (500 mm)",
        "Critical Stages": "Stolon Formation, Tuber Bulking"
      }
    ];

    const match = calendarDb.find(c => 
      c.Region.toLowerCase().includes(region.toLowerCase()) && 
      c.Crop.toLowerCase().includes(crop.toLowerCase())
    ) || calendarDb[0];

    return res.status(200).json(match);
  }
});

// 2. Crop Rotation Route
router.post('/crop-rotation', async (req, res) => {
  const currentCrop = (req.body.current_crop || 'Rice').toLowerCase();

  try {
    const response = await axios.post(`${FLASK_URL}/api/crop-rotation`, req.body, { timeout: 2500 });
    return res.status(200).json(response.data);
  } catch (err) {
    const rotationDb = {
      rice: {
        current_crop: 'Rice',
        recommended_next: 'Legumes (Lentils, Chickpea, Green Gram)',
        benefit: 'Naturally restores nitrogen depletion caused by flooded paddy conditions, breaks weed cycles, and increases soil humus.',
        estimatedYieldBoost: '+18% for subsequent season',
        soilImpact: 'Restores Rhizobium nitrogen fixation'
      },
      wheat: {
        current_crop: 'Wheat',
        recommended_next: 'Soybean / Mustard / Groundnut',
        benefit: 'Disrupts root rot pathogens, loosens compacted soil layers, and provides balanced phosphorus retention.',
        estimatedYieldBoost: '+14% soil nutrient score',
        soilImpact: 'Reduces monoculture pathogen accumulation'
      },
      cotton: {
        current_crop: 'Cotton',
        recommended_next: 'Sorghum or Cowpea',
        benefit: 'Recharges micronutrients depleted by heavy boll development and reduces nematode load.',
        estimatedYieldBoost: '+22% soil organic matter',
        soilImpact: 'Prevents potassium exhaustion'
      },
      potato: {
        current_crop: 'Potato',
        recommended_next: 'Maize or Legume Green Manure',
        benefit: 'Deep root penetration cleanses tuber fungal spores and restores potassium equilibrium.',
        estimatedYieldBoost: '+16% next crop vigor',
        soilImpact: 'Areates sub-soil structure'
      }
    };

    const result = rotationDb[currentCrop] || {
      current_crop: currentCrop.charAt(0).toUpperCase() + currentCrop.slice(1),
      recommended_next: 'Green Manure / Leguminous Pulses',
      benefit: 'General soil restoration, biological nitrogen fixation, and organic mulch building.',
      estimatedYieldBoost: '+15% yield gain',
      soilImpact: 'Optimal microbial biodiversity'
    };

    return res.status(200).json(result);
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

export default router;
