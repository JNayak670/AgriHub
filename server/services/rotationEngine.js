// server/services/rotationEngine.js
// Comprehensive Agro-Ecological Crop Rotation Engine for 25+ Indian Crops, Soils & Seasons

export const CROP_CATEGORIES = {
  cereals: ['rice', 'paddy', 'wheat', 'maize', 'barley', 'millets', 'sugarcane'],
  pulses: ['chickpea', 'lentil', 'pigeonpeas', 'mungbean', 'blackgram', 'mothbeans', 'kidneybeans', 'pulses'],
  oilseeds: ['mustard', 'ground nuts', 'groundnut', 'soybean', 'oil seeds', 'sesame'],
  fibers: ['cotton', 'jute'],
  tubers: ['potato'],
  cucurbits: ['watermelon', 'muskmelon'],
  perennials: ['banana', 'papaya', 'mango', 'apple', 'grapes', 'pomegranate', 'coconut', 'coffee', 'tobacco']
};

/**
 * Generate a comprehensive, non-repetitive, full-length 3-Phase Crop Rotation Plan
 */
export function generateCropRotationPlan(params) {
  const cropRaw = String(params.current_crop || 'Rice').toLowerCase().trim();
  const season = String(params.season || 'Kharif').trim();
  const soil = String(params.soil_type || 'Loamy').trim();
  const irrigation = String(params.irrigation || 'Assured Irrigation').trim();

  // Normalize crop alias
  const crop = cropRaw.replace(/[^a-z\s]/g, '').trim();

  // 1. RICE / PADDY
  if (crop.includes('rice') || crop.includes('paddy')) {
    return {
      current_crop: 'Rice (Paddy)',
      current_season: season.includes('Kharif') ? 'Kharif (Monsoon Puddled Field)' : 'Summer (Boro Paddy)',
      soil_profile: `${soil} Soil with ${irrigation}`,
      rotation_title: 'Paddy ➔ Legume / Oilseed ➔ Summer Green Manure Rejuvenation',
      summary: 'Continuous wetland paddy puddling degrades soil structure, causes subsoil hardpan compaction, and depletes natural nitrogen. Rotating with deep-rooted legumes and winter oilseeds shatters the compacted plow pan, restores 45–60 kg/ha organic nitrogen, and halts aquatic weeds.',
      season_1: {
        phase: 'Phase 1: Immediate Next Season (Rabi / Winter)',
        recommended_crop: soil.toLowerCase().includes('clay') ? 'Chickpea (Gram) / Field Peas' : 'Wheat (PBW-725 / HD-3086) or Mustard',
        sowing_window: 'October 25 – November 20 (Immediately following Paddy harvest)',
        duration_days: '115 – 130 days',
        water_need: '3 – 4 light irrigations (350–450 mm)',
        agronomic_role: 'Rhizobium Legume Biological Nitrogen Fixation & Weed Suppression',
        nitrogen_fixed: '45 – 55 kg/ha pure biological Nitrogen added to root zone',
        action_plan: 'Direct drill seeds with zero-till happy seeder to utilize residual paddy soil moisture and avoid stubble burning.',
        soil_impact: 'Penetrates wet-soil crust, balances soil C:N ratio, and dissolves fixed phosphates into bio-available forms.',
        pest_break: 'Starves paddy stem borers (Scirpophaga incertulas) and breaks brown planthopper (BPH) overwintering cycles.',
        yield_boost: '+22% higher grain yield compared to continuous rice-rice monocropping'
      },
      season_2: {
        phase: 'Phase 2: Following Season (Zaid / Summer Catch Crop)',
        recommended_crop: 'Green Gram (Moong PDM-139) or Cowpea (Lobia)',
        sowing_window: 'March 15 – April 10 (Short 60-day window)',
        duration_days: '60 – 65 days',
        water_need: '2 – 3 light irrigations (200–250 mm)',
        agronomic_role: 'Summer Soil Canopy Cover & Green Biomass Incorporation',
        nitrogen_fixed: '30 – 40 kg/ha atmospheric nitrogen fixed',
        action_plan: 'Harvest first 2 pod pickings for high-profit market sale, then incorporate green plant residue into soil 10 days before monsoon paddy transplanting.',
        soil_impact: 'Adds 2.5 to 3.5 tons/acre of lush organic humus, increasing soil microbial biodiversity by 40%.',
        pest_break: 'Exposes soil-dwelling root-knot nematode cysts to intense solarization during post-harvest tillage.',
        yield_boost: '+18% reduction in basal urea requirement for subsequent Kharif crop'
      },
      season_3: {
        phase: 'Phase 3: Restored Kharif Cycle (Year 2 Cycle)',
        recommended_crop: 'High-Yielding Rice / Maize or Soybean (Crop Diversification)',
        sowing_window: 'June 15 – July 15',
        agronomic_role: 'Harvesting the accumulated multi-season soil health dividends',
        expected_results: 'Vigorous crop tillering, zero iron/zinc deficiency symptoms, and robust lodging resistance.'
      },
      economic_benefits: {
        fertilizer_savings: 'Saves ₹2,400 – ₹3,200 per acre (replaces 2 full bags of Urea & 1 bag of DAP)',
        pest_expenditure_reduction: '45% lower insecticide cost due to disrupted pest host cycle',
        net_profit_boost: '+28% higher annual net farmer income over rice-rice cycle',
        soil_health_grade: 'Grade A+ (Rich Humus & Active Mycorrhizal Flora)'
      }
    };
  }

  // 2. WHEAT
  if (crop.includes('wheat')) {
    return {
      current_crop: 'Wheat',
      current_season: 'Rabi (Peak Winter Cereal)',
      soil_profile: `${soil} Soil with ${irrigation}`,
      rotation_title: 'Wheat ➔ Summer Legume ➔ Kharif Maize / Soybean / Cotton',
      summary: 'Wheat is an exhaustive cereal crop that draws heavy Nitrogen and Phosphorus from the top 30 cm soil layer. Rotating with short-duration summer Moong followed by Kharif legumes or cash crops stops Phalaris minor weed infestation and builds strong soil organic carbon.',
      season_1: {
        phase: 'Phase 1: Immediate Next Season (Zaid / Summer)',
        recommended_crop: 'Summer Mung Bean (Moong - SML-668 / Samrat) or Cowpea',
        sowing_window: 'March 25 – April 20 (Immediately after wheat combine harvesting)',
        duration_days: '60 – 65 days',
        water_need: '3 light irrigations (250 mm)',
        agronomic_role: 'Summer Solar Cover & Biological Nitrogen Enrichment',
        nitrogen_fixed: '35 – 45 kg/ha active atmospheric Nitrogen',
        action_plan: 'Broadcast or seed-drill inoculated seeds treated with Rhizobium and PSB bio-fertilizers. Mulch with wheat straw.',
        soil_impact: 'Prevents summer soil baking, protects beneficial earthworms, and adds rich green manure upon plowing.',
        pest_break: 'Breaks cereal cyst nematode life cycle and smothers noxious winter weed seeds (Gulli Danda / Phalaris minor).',
        yield_boost: '+15% yield boost for subsequent Kharif crop'
      },
      season_2: {
        phase: 'Phase 2: Following Season (Kharif / Monsoon)',
        recommended_crop: soil.toLowerCase().includes('black') ? 'Cotton / Soybean (JS-9560)' : 'Maize (Hybrid DHM-117) or Pigeon Pea (Arhar)',
        sowing_window: 'June 20 – July 15',
        duration_days: '100 – 125 days',
        water_need: 'Monsoon rainfall supported (450–600 mm)',
        agronomic_role: 'Heavy Biomas Feeder Utilizing Summer Residual Nitrogen',
        nitrogen_fixed: 'Consumes residual legume nitrogen, requiring 35% less chemical fertilizer',
        action_plan: 'Plant on raised ridges or Broad Bed Furrows (BBF) to prevent waterlogging during heavy monsoon spells.',
        soil_impact: 'Deep taproot system opens tight soil pore channels, allowing deep water infiltration.',
        pest_break: 'Starves wheat foliar rust (Puccinia triticina) and root-rot fungal spores.',
        yield_boost: '+20% higher Kharif crop vigor'
      },
      season_3: {
        phase: 'Phase 3: Returning Rabi Cycle (Year 2)',
        recommended_crop: 'Wheat / Mustard or Chickpea',
        sowing_window: 'November 01 – November 25',
        agronomic_role: 'Renewed high-yield cereal cycle in fertile soil bed',
        expected_results: 'Eliminates herbicide resistance in weeds and produces thicker golden grain heads.'
      },
      economic_benefits: {
        fertilizer_savings: 'Saves 1.5 to 2.0 bags of Urea per acre (₹1,500 – ₹2,200/acre savings)',
        pest_expenditure_reduction: '80% decline in herbicide cost for Phalaris minor control',
        net_profit_boost: '+24% extra profit from bonus summer Moong harvest',
        soil_health_grade: 'Grade A (Balanced C:N Ratio & Loamy Friability)'
      }
    };
  }

  // 3. COTTON
  if (crop.includes('cotton')) {
    return {
      current_crop: 'Cotton',
      current_season: 'Kharif / Long Duration Cash Crop',
      soil_profile: `${soil} Soil with ${irrigation}`,
      rotation_title: 'Cotton ➔ Rabi Mustard / Chickpea ➔ Summer Fodder / Green Manure',
      summary: 'Cotton remains in the field for 150–180 days and depletes deep soil moisture and potassium reserves while harbouring bollworm pupae. Rotating with bio-fumigating mustard or deep-nodulating chickpea clears soil-borne pathogens and rejuvenates heavy soils.',
      season_1: {
        phase: 'Phase 1: Immediate Next Season (Rabi / Winter)',
        recommended_crop: 'Chickpea (Desi / Kabuli) or Mustard (Pusa Bold)',
        sowing_window: 'November 15 – December 10 (Post 2nd/3rd Cotton picking)',
        duration_days: '110 – 125 days',
        water_need: '2 – 3 irrigations (300–400 mm)',
        agronomic_role: 'Bio-Fumigation of Soil & Deep Subsoil Potassium Recycling',
        nitrogen_fixed: '40 – 50 kg/ha Nitrogen fixed (if Chickpea) or Sulfur enriched (if Mustard)',
        action_plan: 'Shred cotton stalks with rotavator to incorporate organic lignin into soil. Do not burn stalks.',
        soil_impact: 'Mustard root glucosinolates act as a natural bio-fumigant against Fusarium wilt and root-rot fungi.',
        pest_break: 'Disrupts the overwintering diapause of Pink Bollworm (Pectinophora gossypiella) and whitefly vectors.',
        yield_boost: '+25% reduction in cotton root disease incidence'
      },
      season_2: {
        phase: 'Phase 2: Following Season (Zaid / Summer)',
        recommended_crop: 'Sesame (Til) / Sorghum (Jowar Fodder) or Dhaincha (Green Manure)',
        sowing_window: 'March 20 – April 25',
        duration_days: '65 – 75 days',
        water_need: '2 irrigations (180–220 mm)',
        agronomic_role: 'Organic Bulk Builder for Heavy Black Cotton Soils',
        nitrogen_fixed: 'Ploughing Dhaincha adds 15–20 tons/ha green organic biomass',
        action_plan: 'Plough down green manure crop 45 days after sowing at flowering stage prior to next monsoon planting.',
        soil_impact: 'Increases heavy clay porosity, eliminates hardpan compaction, and enhances rain water percolation by 45%.',
        pest_break: 'Cleanses soil of nematode eggs and soil-borne fungal spores.',
        yield_boost: '+20% higher boll retention and fiber strength in next cotton crop'
      },
      season_3: {
        phase: 'Phase 3: Next Kharif Cash Crop (Year 2)',
        recommended_crop: 'Soybean / Groundnut or Rotational Cotton',
        sowing_window: 'June 15 – July 10',
        agronomic_role: 'High-vigor pest-free vegetative emergence',
        expected_results: 'Fast early canopy closure and 30% lower sucking pest pressure.'
      },
      economic_benefits: {
        fertilizer_savings: 'Saves ₹3,500/acre in chemical NPK and micronutrient sprays',
        pest_expenditure_reduction: '60% drop in synthetic pyrethroid and pesticide sprays',
        net_profit_boost: '+32% overall farm profit via extra rabi oilseed income',
        soil_health_grade: 'Grade A+ (Superior Vertisol Porosity & Aeration)'
      }
    };
  }

  // 4. CHICKPEA / PULSES / LENTILS / GREEN GRAM / BLACKGRAM
  if (CROP_CATEGORIES.pulses.some(p => crop.includes(p))) {
    const pulseName = crop.charAt(0).toUpperCase() + crop.slice(1);
    return {
      current_crop: pulseName,
      current_season: season.includes('Rabi') ? 'Rabi (Winter Pulse)' : 'Kharif (Monsoon Legume)',
      soil_profile: `${soil} Soil with ${irrigation}`,
      rotation_title: `${pulseName} ➔ Heavy Feeder Cereal (Wheat / Rice / Maize) ➔ Oilseed Cover`,
      summary: `${pulseName} has enriched your topsoil with 40–55 kg/ha of biological nitrogen and increased beneficial Rhizobium bacteria. Capitalize on this free fertility by following up with high-yielding heavy feeder cereals that absorb the organic nitrogen with minimal urea purchases.`,
      season_1: {
        phase: 'Phase 1: Immediate Next Season',
        recommended_crop: season.includes('Rabi') ? 'Zaid Maize / Green Fodder or Summer Sesame' : 'Wheat (HD-2967) or Rabi Sorghum (Maldandi)',
        sowing_window: season.includes('Rabi') ? 'March 15 – April 15' : 'October 25 – November 20',
        duration_days: '95 – 120 days',
        water_need: '4 – 5 irrigations (400–550 mm)',
        agronomic_role: 'Nutrient-Extraction Cereal Capitalizing on Fixed Organic Nitrogen',
        nitrogen_fixed: 'Absorbs 45 kg/ha residual nitrogen left by the previous pulse crop',
        action_plan: 'Reduce basal nitrogen fertilizer application by 40%. Apply only maintenance phosphorus and zinc.',
        soil_impact: 'Fibrous cereal root systems stabilize topsoil structure and bind organic carbon into stable micro-aggregates.',
        pest_break: 'Interrupts pulse-specific pod borer (Helicoverpa armigera) and wilt (Fusarium oxysporum) propagation.',
        yield_boost: '+26% higher cereal grain weight and protein content'
      },
      season_2: {
        phase: 'Phase 2: Following Season',
        recommended_crop: 'Mustard / Groundnut or Sunflower',
        sowing_window: 'October 15 – November 10 or June 15 – July 15',
        duration_days: '100 – 115 days',
        water_need: '2 – 3 light irrigations (300–400 mm)',
        agronomic_role: 'Deep-Rooted Oilseed Nutrient Scavenger',
        nitrogen_fixed: 'Balanced nutrient absorption across diverse soil horizons',
        action_plan: 'Intercrop with coriander or marigold on field boundaries to attract beneficial predator insects.',
        soil_impact: 'Extracts deep subsoil potassium and sulfur without depleting topsoil reserves.',
        pest_break: 'Prevents cereal leaf rust and root blight spore survival.',
        yield_boost: '+18% oil content improvement in seeds'
      },
      season_3: {
        phase: 'Phase 3: Restorative Cycle (Year 2)',
        recommended_crop: 'Leguminous Pulse / Green Manure Fallow',
        sowing_window: 'June – July or October – November',
        agronomic_role: 'Re-initiating the biological nitrogen replenishment cycle',
        expected_results: 'Sustained peak soil fertility with zero chemical fertilizer dependency.'
      },
      economic_benefits: {
        fertilizer_savings: 'Saves 2 full bags of chemical urea (₹2,200/acre saved)',
        pest_expenditure_reduction: '50% reduction in fungicide applications',
        net_profit_boost: '+25% higher profit margin due to lower input costs',
        soil_health_grade: 'Grade A+ (Rich Microbial Active Carbon)'
      }
    };
  }

  // 5. MAIZE
  if (crop.includes('maize') || crop.includes('corn')) {
    return {
      current_crop: 'Maize (Corn)',
      current_season: 'Kharif / Spring Cereal',
      soil_profile: `${soil} Soil with ${irrigation}`,
      rotation_title: 'Maize ➔ Mustard / Potato / Chickpea ➔ Summer Legume (Moong)',
      summary: 'High-yielding hybrid maize extracts substantial Nitrogen and Zinc from topsoil. Rotating with deep-rooted taproot crops like Mustard or nitrogen-fixing Chickpea balances soil nutrients and stops Fall Armyworm pupae persistence in the soil.',
      season_1: {
        phase: 'Phase 1: Immediate Next Season (Rabi / Winter)',
        recommended_crop: soil.toLowerCase().includes('sandy') ? 'Potato (Kufri Pukhraj) or Mustard' : 'Chickpea (JG-11) or Rabi Wheat',
        sowing_window: 'October 15 – November 15 (Immediately following maize harvest)',
        duration_days: '90 – 115 days',
        water_need: '3 – 4 light irrigations (350–450 mm)',
        agronomic_role: 'Nutrient Replenishment & Soil Fumigation',
        nitrogen_fixed: '40 – 50 kg/ha nitrogen returned (if Chickpea) or Sulfur enriched (if Mustard)',
        action_plan: 'Chop maize stubble into soil using disc harrow to build organic carbon mulch.',
        soil_impact: 'Loosens soil density, improves aeration, and recharges beneficial soil microbes.',
        pest_break: 'Destroys Fall Armyworm (Spodoptera frugiperda) and stem borer soil pupae.',
        yield_boost: '+20% higher rabi crop harvest'
      },
      season_2: {
        phase: 'Phase 2: Following Season (Zaid / Summer)',
        recommended_crop: 'Green Gram (Moong) / Cowpea or Groundnut',
        sowing_window: 'March 15 – April 10',
        duration_days: '60 – 65 days',
        water_need: '2 – 3 light irrigations (200–250 mm)',
        agronomic_role: 'Catch Legume Crop & Topsoil Heat Shield',
        nitrogen_fixed: '30 – 35 kg/ha pure green Nitrogen added',
        action_plan: 'Pick pods at 60 days, then plough entire leafy biomass into the soil before next monsoon.',
        soil_impact: 'Adds 2.5 tons/acre organic matter, preventing summer wind erosion and moisture loss.',
        pest_break: 'Starves cereal root rot pathogens and breaks weed propagation.',
        yield_boost: '+18% reduction in required chemical nitrogen for next crop'
      },
      season_3: {
        phase: 'Phase 3: Next Kharif Maize / Soybean (Year 2)',
        recommended_crop: 'Hybrid Maize / Soybean or Cotton',
        sowing_window: 'June 20 – July 15',
        agronomic_role: 'Vigorous crop emergence on rejuvenated soil bed',
        expected_results: 'Thick robust stalks, larger cob size, and complete resistance to lodging.'
      },
      economic_benefits: {
        fertilizer_savings: 'Saves ₹2,000 – ₹2,800/acre in urea & zinc sulfate applications',
        pest_expenditure_reduction: '55% reduction in Fall Armyworm pesticide sprays',
        net_profit_boost: '+30% higher total farm income over monocropping',
        soil_health_grade: 'Grade A (High Organic Carbon & Porosity)'
      }
    };
  }

  // 6. POTATO
  if (crop.includes('potato')) {
    return {
      current_crop: 'Potato',
      current_season: 'Rabi (Winter Tuber Crop)',
      soil_profile: `${soil} Soil with ${irrigation}`,
      rotation_title: 'Potato ➔ Summer Green Gram / Cucurbits ➔ Kharif Rice / Maize / Bajra',
      summary: 'Potato fields receive exceptionally high basal fertilizer doses (DAP, Potash, FYM). After potato harvest, 35–45% of these expensive nutrients remain unabsorbed in the loose, friable bed. Rotating with summer Moong or cucurbits extracts this residual fertilizer with zero extra cost, followed by Kharif grains to prevent bacterial scab and blight.',
      season_1: {
        phase: 'Phase 1: Immediate Next Season (Zaid / Summer)',
        recommended_crop: 'Summer Mung Bean (Moong) / Watermelon / Cucumber (Cucurbits)',
        sowing_window: 'February 15 – March 10 (Immediately after potato digging)',
        duration_days: '60 – 75 days',
        water_need: '3 – 4 light furrow irrigations (250–300 mm)',
        agronomic_role: 'Residual Nutrient Scavenger & High-Value Cash Booster',
        nitrogen_fixed: 'Requires 0 kg added fertilizer — feeds entirely on leftover potato bed nutrients',
        action_plan: 'Directly plant into loosened potato furrows without extra deep tillage to save tractor fuel costs.',
        soil_impact: 'Converts unabsorbed chemical phosphates into organic plant-available nutrients.',
        pest_break: 'Intense summer solarization and tillage kills early/late blight (Phytophthora infestans) spores.',
        yield_boost: '+100% bonus cash crop return with near-zero fertilizer cost'
      },
      season_2: {
        phase: 'Phase 2: Following Season (Kharif / Monsoon)',
        recommended_crop: soil.toLowerCase().includes('clay') ? 'Paddy (Rice)' : 'Maize / Pearl Millet (Bajra) or Soybean',
        sowing_window: 'June 20 – July 15',
        duration_days: '95 – 110 days',
        water_need: 'Rainfall supported (500–650 mm)',
        agronomic_role: 'Grain Rotational Phase Breaking Tuber Disease Cycles',
        nitrogen_fixed: 'Flooding in rice phase or high aeration in maize suppresses potato scab bacteria',
        action_plan: 'Maintain field drainage channels to prevent water stagnation in potato growing zones.',
        soil_impact: 'Consolidates soil structure and balances electrical conductivity (EC).',
        pest_break: 'Completely eliminates potato cyst nematodes (Globodera spp.) and soil grubs.',
        yield_boost: '+22% higher grain yield on fertile residual bed'
      },
      season_3: {
        phase: 'Phase 3: Next Rabi Potato Cycle (Year 2)',
        recommended_crop: 'Seed Potato / Table Potato (Kufri Jyoti / Chipsona)',
        sowing_window: 'October 15 – November 05',
        agronomic_role: 'Disease-free potato production with premium grade tubers',
        expected_results: 'Zero tuber skin blemishes, uniform grade-A tuber size, and high market value.'
      },
      economic_benefits: {
        fertilizer_savings: 'Saves ₹3,800/acre by fully utilizing leftover potato fertilizers',
        pest_expenditure_reduction: '70% drop in fungicide expenditure for blight control',
        net_profit_boost: '+35% annual net farm profit via 3-crop intensive rotation',
        soil_health_grade: 'Grade A+ (Highly Friable Silt-Loam Texture)'
      }
    };
  }

  // 7. SUGARCANE
  if (crop.includes('sugarcane')) {
    return {
      current_crop: 'Sugarcane',
      current_season: 'Annual Multi-Year Cash Crop (Post Ratoon)',
      soil_profile: `${soil} Soil with ${irrigation}`,
      rotation_title: 'Sugarcane ➔ Green Manure (Sunnhemp) ➔ Rabi Wheat / Mustard / Potato',
      summary: 'Sugarcane stays in the soil for 12–36 months (plant + ratoon crops), exhausting deep subsoil reserves, creating thick root matting, and encouraging red rot and borer pests. An intensive green manure and rabi break crop fully rejuvenates the soil before starting a new cane cycle.',
      season_1: {
        phase: 'Phase 1: Immediate Next Season (Summer / Kharif)',
        recommended_crop: 'Green Manure: Sunnhemp (Sanai) / Dhaincha or Cowpea',
        sowing_window: 'March – April or June – July (Post final ratoon harvest)',
        duration_days: '50 – 60 days',
        water_need: '2 – 3 light irrigations (200–250 mm)',
        agronomic_role: 'Massive Organic Biomass Incorporation & Soil De-Compaction',
        nitrogen_fixed: 'Adds 60 – 80 kg/ha organic nitrogen and 15–20 tons/ha green biomass',
        action_plan: 'Chop ratoon root clumps with heavy disc harrow, broadcast Sunnhemp at 25 kg/ha, and plough in at flowering (day 50).',
        soil_impact: 'Breaks heavy cane root-bound soil, unlocks immobilized micronutrients (Iron & Zinc), and revitalizes soil microbes.',
        pest_break: 'Starves sugarcane root borer (Emmalocera depressella) and destroys red rot (Colletotrichum falcatum) fungal mycelium.',
        yield_boost: '+25% soil rejuvenation index'
      },
      season_2: {
        phase: 'Phase 2: Following Season (Rabi / Winter)',
        recommended_crop: 'Wheat (HD-3086) / Mustard (Pusa Mustard-25) or Potato / Chickpea',
        sowing_window: 'October 25 – November 20',
        duration_days: '110 – 125 days',
        water_need: '3 – 4 irrigations (350–450 mm)',
        agronomic_role: 'High-Value Short Rabi Cash Break Crop',
        nitrogen_fixed: 'Feeds on decomposing Sunnhemp biomass with 50% less chemical fertilizer',
        action_plan: 'Prepare a fine seedbed; use certified seeds treated with bio-fungicide.',
        soil_impact: 'Balances soil pH and optimizes microbial Carbon:Nitrogen equilibrium.',
        pest_break: 'Ensures a completely sterile disease-free soil foundation for the next cane planting.',
        yield_boost: '+20% higher rabi crop productivity'
      },
      season_3: {
        phase: 'Phase 3: Next Fresh Sugarcane Cycle (Year 2 Spring)',
        recommended_crop: 'Sugarcane (Co-0238 / Co-86032) + Intercropped Pulses / Potato',
        sowing_window: 'February 15 – March 20 (Spring Planting)',
        agronomic_role: 'Starting a high-sugar, disease-free cane cycle',
        expected_results: 'Over 85–95 tons/hectare cane yield with thick, juicy, high-sucrose stalks.'
      },
      economic_benefits: {
        fertilizer_savings: 'Saves ₹4,500/acre in chemical fertilizers and soil conditioners',
        pest_expenditure_reduction: '75% reduction in pesticide sprays for root/shoot borers',
        net_profit_boost: '+30% higher cane recovery and bonus income from rabi wheat/potato',
        soil_health_grade: 'Grade A+ (Completely Restored Deep Root Porosity)'
      }
    };
  }

  // 8. OILSEEDS (MUSTARD / GROUNDNUT / SOYBEAN / SESAME)
  if (CROP_CATEGORIES.oilseeds.some(o => crop.includes(o))) {
    const oilseedName = crop.charAt(0).toUpperCase() + crop.slice(1);
    return {
      current_crop: oilseedName,
      current_season: season.includes('Kharif') ? 'Kharif (Monsoon Oilseed)' : 'Rabi (Winter Oilseed)',
      soil_profile: `${soil} Soil with ${irrigation}`,
      rotation_title: `${oilseedName} ➔ Cereal / Legume Rotation ➔ Catch Crop`,
      summary: `${oilseedName} extracts heavy sulfur and potassium while providing excellent bio-fumigation and soil porosity. Rotating with cereals and legumes replenishes nitrogen and balances soil macro-nutrients.`,
      season_1: {
        phase: 'Phase 1: Immediate Next Season',
        recommended_crop: season.includes('Rabi') ? 'Zaid Moong / Maize or Summer Vegetables' : 'Wheat (HD-2967) / Chickpea (JG-11) or Barley',
        sowing_window: season.includes('Rabi') ? 'March 15 – April 10' : 'October 25 – November 20',
        duration_days: '95 – 115 days',
        water_need: '3 – 4 light irrigations (350–450 mm)',
        agronomic_role: 'Nutrient Balancing & Weed Suppression',
        nitrogen_fixed: '35 – 45 kg/ha nitrogen fixed if rotated with Legumes',
        action_plan: 'Use zero-till seed drill; incorporate residual oilseed mulch to conserve soil moisture.',
        soil_impact: 'Sulfur residues from oilseeds enhance protein synthesis in subsequent cereal grains.',
        pest_break: 'Breaks Sclerotinia stem rot and Alternaria leaf spot fungal spore cycles.',
        yield_boost: '+22% higher crop vigor'
      },
      season_2: {
        phase: 'Phase 2: Following Season',
        recommended_crop: 'Pigeon Pea (Arhar) / Pearl Millet (Bajra) or Cotton',
        sowing_window: 'June 15 – July 15',
        duration_days: '110 – 140 days',
        water_need: 'Monsoon supported (450–600 mm)',
        agronomic_role: 'Deep-Root Subsoil Channeling',
        nitrogen_fixed: 'Draws deep potassium without competing with topsoil nutrients',
        action_plan: 'Intercrop pulses with cereals in 1:2 row ratio for maximum risk mitigation.',
        soil_impact: 'Taproot channels improve water retention and soil crumb structure.',
        pest_break: 'Disrupts aphid and caterpillar host cycles.',
        yield_boost: '+18% sustained yield gain'
      },
      season_3: {
        phase: 'Phase 3: Returning Cycle (Year 2)',
        recommended_crop: 'Oilseed / Pulse Diversified Sowing',
        sowing_window: 'October – November or June – July',
        agronomic_role: 'Sustainable long-term oilseed profitability',
        expected_results: 'Higher oil concentration in seeds with minimal disease incidence.'
      },
      economic_benefits: {
        fertilizer_savings: 'Saves ₹2,000 – ₹2,600/acre in sulfur and urea applications',
        pest_expenditure_reduction: '50% decline in pesticide expenditure',
        net_profit_boost: '+26% higher net farm profit',
        soil_health_grade: 'Grade A (Balanced Organic Sulfur & Carbon)'
      }
    };
  }

  // 9. MILLETS / BARLEY / JUTE / TOBACCO / CUCURBITS / PERENNIALS & GENERAL CROPS
  const genericName = crop.charAt(0).toUpperCase() + crop.slice(1);
  return {
    current_crop: genericName,
    current_season: season,
    soil_profile: `${soil} Soil with ${irrigation}`,
    rotation_title: `${genericName} ➔ Legume Restorative Phase ➔ Diversified Cash / Grain Crop`,
    summary: `Rotating ${genericName} with deep-rooted leguminous pulses and restorative green cover crops breaks soil pest monoculture, restores biological nitrogen fixation, and optimizes soil moisture retention.`,
    season_1: {
      phase: 'Phase 1: Immediate Next Season (Phase 1 Rotation)',
      recommended_crop: season.includes('Kharif') ? 'Chickpea (Gram) / Lentil (Masoor) or Mustard' : 'Green Gram (Moong) / Cowpea or Groundnut',
      sowing_window: season.includes('Kharif') ? 'October 20 – November 20 (Rabi Window)' : 'March 15 – April 15 (Zaid / Summer Window)',
      duration_days: '65 – 110 days',
      water_need: '2 – 3 light irrigations (250–350 mm)',
      agronomic_role: 'Leguminous Nitrogen Replenishment & Soil De-Compaction',
      nitrogen_fixed: '40 – 50 kg/ha active biological nitrogen added to topsoil',
      action_plan: 'Treat seeds with Rhizobium and Trichoderma bio-inoculants prior to sowing.',
      soil_impact: 'Re-establishes beneficial mycorrhizal root colonies and solubilizes bound phosphorus.',
      pest_break: 'Disrupts crop-specific root grubs, wilt pathogens, and parasitic nematodes.',
      yield_boost: '+20% higher yield in next season'
    },
    season_2: {
      phase: 'Phase 2: Following Season (Phase 2 Rotation)',
      recommended_crop: 'Diversified Cereal / Cash Crop: Maize / Wheat / Soybean or Cotton',
      sowing_window: 'June 15 – July 15 or November 01 – November 25',
      duration_days: '100 – 125 days',
      water_need: '3 – 5 irrigations (400–600 mm)',
      agronomic_role: 'Nutrient-Heavy Feeder Capitalizing on Restored Soil Reserves',
      nitrogen_fixed: 'Thrives on biological nitrogen with 35% less synthetic chemical urea',
      action_plan: 'Adopt ridge-and-furrow planting to optimize root aeration and water drainage.',
      soil_impact: 'Balances macro-nutrient ratios and increases soil organic matter.',
      pest_break: 'Starves foliar pathogens and soil-borne fungal spore reservoirs.',
      yield_boost: '+18% higher harvest output'
    },
    season_3: {
      phase: 'Phase 3: Sustainable Future Cycle (Year 2)',
      recommended_crop: 'High-Value Horticultural or Sustainable Grain Cycle',
      sowing_window: 'Optimal Seasonal Window',
      agronomic_role: 'Long-term agro-ecological stability',
      expected_results: 'Zero soil fatigue, resilient root depth, and maximum profit per acre.'
    },
    economic_benefits: {
      fertilizer_savings: 'Saves ₹2,200 – ₹3,000/acre in chemical fertilizers',
      pest_expenditure_reduction: '50% reduction in chemical pesticide applications',
      net_profit_boost: '+25% higher annual net returns',
      soil_health_grade: 'Grade A (Balanced & Fertile Soil Biome)'
    }
  };
}
