import sys
import os
import time
import warnings
from datetime import datetime

# Filter benign Scikit-Learn UserWarnings
warnings.filterwarnings('ignore', category=UserWarning)

# Ensure Windows terminal standard output handles UTF-8 emojis without charmap encoding errors
if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    except Exception:
        pass
if hasattr(sys.stderr, 'reconfigure'):
    try:
        sys.stderr.reconfigure(encoding='utf-8', errors='replace')
    except Exception:
        pass

from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder

# ANSI Color Codes for ML Service Terminal
C_RESET = '\033[0m'
C_BOLD = '\033[1m'
C_DIM = '\033[2m'
C_MAGENTA = '\033[35m'
C_BG_MAGENTA = '\033[45m\033[97m\033[1m'
C_GREEN = '\033[32m'
C_YELLOW = '\033[33m'
C_CYAN = '\033[36m'
C_RED = '\033[31m'
C_GRAY = '\033[90m'

def ml_log(action, details=""):
    try:
        t = datetime.now().strftime("%H:%M:%S.%f")[:-3]
        details_str = f" {C_DIM}➜ {details}{C_RESET}" if details else ""
        print(f"{C_BG_MAGENTA} ML_SERVICE {C_RESET} {C_GRAY}{t}{C_RESET} {C_MAGENTA}{C_BOLD}{action}{C_RESET}{details_str}", flush=True)
    except Exception:
        try:
            # Safe ASCII fallback for constrained legacy consoles
            safe_action = str(action).encode('ascii', errors='ignore').decode('ascii')
            safe_details = str(details).encode('ascii', errors='ignore').decode('ascii')
            print(f"[ML_SERVICE] {safe_action} {safe_details}", flush=True)
        except Exception:
            pass

app = Flask(__name__)
CORS(app)

@app.before_request
def start_timer():
    request._start_time = time.time()

@app.after_request
def log_request(response):
    if hasattr(request, '_start_time'):
        duration_ms = round((time.time() - request._start_time) * 1000, 2)
    else:
        duration_ms = 0.0
    status_code = response.status_code
    status_color = C_GREEN if status_code < 400 else (C_YELLOW if status_code < 500 else C_RED)
    t = datetime.now().strftime("%H:%M:%S.%f")[:-3]
    method_color = C_CYAN if request.method == 'GET' else C_GREEN
    print(f"{C_BG_MAGENTA} ML_REQ {C_RESET} {C_GRAY}{t}{C_RESET} {method_color}{request.method}{C_RESET} {request.path} -> {status_color}{status_code}{C_RESET} {C_DIM}({duration_ms}ms){C_RESET}", flush=True)
    return response

CROP_ICONS = {
    "wheat": "🌾 Wheat",
    "rice": "🌾 Rice", 
    "cotton": "☁️ Cotton", 
    "maize": "🌽 Maize", 
    "sugarcane": "🌱 Sugarcane", 
    "potato": "🥔 Potato", 
    "pulses": "🫘 Pulses"
}

# ---------------------------------------------------------
# SETUP: Load CSV and Train Fertilizer Model on Startup
# ---------------------------------------------------------
FERT_MODEL_AVAILABLE = False

try:
    # 1. Read the CSV file (case-insensitive filename check)
    csv_filename = 'Fertilizer.csv' if os.path.exists(os.path.join(os.path.dirname(__file__), 'Fertilizer.csv')) else 'fertilizer.csv'
    csv_path = os.path.join(os.path.dirname(__file__), csv_filename)
    df = pd.read_csv(csv_path)
    
    # 2. Initialize LabelEncoders to convert text to numbers
    le_soil = LabelEncoder()
    le_crop = LabelEncoder()
    
    # Fit and transform the text columns
    df['Soil_Type_Encoded'] = le_soil.fit_transform(df['Soil_Type'])
    df['Crop_Type_Encoded'] = le_crop.fit_transform(df['Crop_Type'])
    
    # 3. Define Features (X) and Target (y)
    X = df[['Temperature', 'Humidity', 'Moisture', 'Soil_Type_Encoded', 'Crop_Type_Encoded']]
    y = df['Fertilizer_Name']

    # 4. Train the Decision Tree Classifier
    fert_model = DecisionTreeClassifier()
    fert_model.fit(X, y)
    FERT_MODEL_AVAILABLE = True
    ml_log("📊 Fertilizer Model Trained Successfully", f"Samples={len(df)}, Classes={len(df['Fertilizer_Name'].unique())}")
    
except Exception as e:
    ml_log(f"⚠️ Warning: Could not load fertilizer model", str(e))


# ---------------------------------------------------------
# 1. ENDPOINT: Crop Yield Prediction
# ---------------------------------------------------------
@app.route('/predict/yield', methods=['POST'])
def predict_yield():
    try:
        data = request.get_json()
        state = data.get('state_name', 'Unknown')
        season = data.get('season', 'Unknown')
        crop = data.get('crop_type', '').lower()
        area = float(data.get('area', 1.0)) # Area in Hectares
        
        # Mock historical yield data (tons per hectare)
        yield_benchmarks = {
            'rice': 4.0, 
            'wheat': 3.5, 
            'maize': 5.2, 
            'sugarcane': 70.0,
            'cotton': 2.2, 
            'potato': 20.0
        }
        
        base_yield_per_ha = yield_benchmarks.get(crop, 3.0)
        total_yield = base_yield_per_ha * area

        ml_log(f"💰 Calculated Yield: {crop.capitalize()}", f"Area={area} ha, State={state}, Season={season} ➜ Total={round(total_yield, 2)} tons")
        
        return jsonify({
            'state_name': state,
            'season': season,
            'crop_type': crop.capitalize(),
            'area_hectares': area,
            'yield_per_hectare': f"{base_yield_per_ha} tons/ha",
            'total_yield': f"{round(total_yield, 2)} tons"
        })
        
    except ValueError:
        ml_log("⚠️ Yield Error", "Invalid area provided")
        return jsonify({"error": "Area must be a valid number."}), 400
    except Exception as e:
        ml_log("❌ Yield Exception", str(e))
        return jsonify({"error": str(e)}), 500



# ---------------------------------------------------------
# SETUP 2: Load CSV and Train Crop Model on Startup
# ---------------------------------------------------------
CROP_MODEL_AVAILABLE = False

try:
    crop_csv_path = os.path.join(os.path.dirname(__file__), 'Crop_recommendation.csv')
    crop_df = pd.read_csv(crop_csv_path)
    
    # Define Features (X) and Target (y)
    X_crop = crop_df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']]
    y_crop = crop_df['label']
    
    # Train the Decision Tree Classifier
    crop_model = DecisionTreeClassifier()
    crop_model.fit(X_crop, y_crop)
    
    CROP_MODEL_AVAILABLE = True
    ml_log("🌾 Crop Recommendation Model Trained", f"Dataset={len(crop_df)} rows, Unique Crops={len(crop_df['label'].unique())}")
    
except Exception as e:
    ml_log("⚠️ Warning: Could not train crop model", str(e))

# ---------------------------------------------------------
# 3. ENDPOINT: Fertilizer Prediction
# ---------------------------------------------------------
@app.route('/predict/fertilizer', methods=['POST'])
def predict_fertilizer():
    if not FERT_MODEL_AVAILABLE:
        ml_log("❌ Fertilizer Prediction Failed", "Model not loaded")
        return jsonify({"error": "Fertilizer model is not available. Please check fertilizer.csv"}), 500
        
    try:
        data = request.get_json() or {}
        
        temp = float(data.get('Temperature', data.get('temp', 25.0)))
        humidity = float(data.get('Humidity', data.get('humidity', 50.0)))
        moisture = float(data.get('Moisture', data.get('moisture', 30.0)))
        
        raw_soil = str(data.get('Soil_Type', data.get('soil_type', 'Loamy'))).strip().lower()
        raw_crop = str(data.get('Crop_Type', data.get('crop_type', 'Wheat'))).strip().lower()
        
        # Soil Alias Normalizer
        soil_map = {
            'clay': 'Clayey', 'clayey': 'Clayey',
            'loam': 'Loamy', 'loamy': 'Loamy',
            'sand': 'Sandy', 'sandy': 'Sandy',
            'black': 'Black', 'black soil': 'Black',
            'red': 'Red', 'red soil': 'Red', 'alluvial': 'Loamy'
        }
        soil_type = soil_map.get(raw_soil, 'Loamy')

        # Crop Alias Normalizer
        crop_map = {
            'rice': 'Paddy', 'paddy': 'Paddy',
            'wheat': 'Wheat',
            'cotton': 'Cotton',
            'maize': 'Maize', 'corn': 'Maize',
            'sugarcane': 'Sugarcane',
            'pulses': 'Pulses', 'lentil': 'Pulses', 'chickpea': 'Pulses', 'beans': 'Pulses',
            'groundnut': 'Ground Nuts', 'ground nuts': 'Ground Nuts', 'peanut': 'Ground Nuts',
            'tobacco': 'Tobacco',
            'barley': 'Barley',
            'millets': 'Millets', 'millet': 'Millets',
            'oil seeds': 'Oil seeds', 'oilseed': 'Oil seeds', 'mustard': 'Oil seeds', 'soybean': 'Oil seeds'
        }
        crop_type = crop_map.get(raw_crop, 'Wheat')
        
        try:
            soil_encoded = le_soil.transform([soil_type])[0]
        except Exception:
            soil_encoded = 0

        try:
            crop_encoded = le_crop.transform([crop_type])[0]
        except Exception:
            crop_encoded = 0
        
        input_features = pd.DataFrame(
            [[temp, humidity, moisture, soil_encoded, crop_encoded]],
            columns=['Temperature', 'Humidity', 'Moisture', 'Soil_Type_Encoded', 'Crop_Type_Encoded']
        )
        prediction = fert_model.predict(input_features)[0]

        ml_log(f"🧪 Fertilizer Recommended for {crop_type}", f"Soil={soil_type}, Temp={temp}°C, Moisture={moisture}% ➜ Output={prediction}")
        
        return jsonify({
            'Temperature': temp,
            'Humidity': humidity,
            'Moisture': moisture,
            'Soil_Type': soil_type,
            'Crop_Type': crop_type,
            'recommended_fertilizer': prediction,
            'predicted_fertilizer': prediction
        })
        
    except Exception as e:
        ml_log("❌ Fertilizer Exception", str(e))
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------
# 4. ENDPOINT: Crop Calendar
# ---------------------------------------------------------
@app.route('/api/crop-calendar', methods=['GET'])
def get_crop_calendar():
    region = request.args.get('region', 'South India').strip()
    crop = request.args.get('crop', 'Rice').strip()
    ml_log(f"🗓️ Generating Crop Calendar Advisory", f"Region={region}, Crop={crop}")
    
    calendar_matrix = {
        'south india_rice': {
            "Region": "South India", "Crop": "Rice", "Season": "Kharif / Samba",
            "Sowing Time": "June - July (Kuruvai) & Aug - Sep (Samba)",
            "Harvesting Time": "October - November & January - February",
            "Duration (Days)": "115 - 135 days",
            "Best Soil": "Clayey & Alluvial Loam",
            "Water Requirement": "1200 - 1400 mm",
            "Critical Stages": "Seedling (Day 1-15), Tillering (Day 25-40), Panicle Initiation (Day 60), Flowering (Day 80-90)"
        },
        'south india_wheat': {
            "Region": "South India", "Crop": "Wheat", "Season": "Rabi (Mild Winter)",
            "Sowing Time": "October 25 - November 15",
            "Harvesting Time": "February - March",
            "Duration (Days)": "100 - 110 days",
            "Best Soil": "Well-drained Black Regur / Medium Loam",
            "Water Requirement": "350 - 450 mm",
            "Critical Stages": "Crown Root Initiation (Day 21), Tillering (Day 40), Flowering (Day 65), Milking (Day 80)"
        },
        'south india_cotton': {
            "Region": "South India", "Crop": "Cotton", "Season": "Kharif / Late Kharif",
            "Sowing Time": "July - August",
            "Harvesting Time": "January - March",
            "Duration (Days)": "150 - 170 days",
            "Best Soil": "Deep Black Cotton Soil",
            "Water Requirement": "700 - 900 mm",
            "Critical Stages": "Vegetative (Day 30), Square Formation (Day 50), Boll Development (Day 80-110)"
        },
        'south india_potato': {
            "Region": "South India", "Crop": "Potato", "Season": "Autumn / Hill Seasons",
            "Sowing Time": "April - May & Sep - Oct",
            "Harvesting Time": "July - August & Dec - Jan",
            "Duration (Days)": "90 - 105 days",
            "Best Soil": "Friable Acidic Sandy Loam",
            "Water Requirement": "500 - 600 mm",
            "Critical Stages": "Stolon Emergence (Day 25), Tuber Initiation (Day 40), Tuber Bulking (Day 60-80)"
        },
        'south india_maize': {
            "Region": "South India", "Crop": "Maize", "Season": "Kharif & Rabi",
            "Sowing Time": "June - July & Oct - Nov",
            "Harvesting Time": "September - October & Jan - Feb",
            "Duration (Days)": "95 - 110 days",
            "Best Soil": "Red Sandy Loam / Black Soil",
            "Water Requirement": "500 - 650 mm",
            "Critical Stages": "Knee High (Day 30), Tasseling (Day 50), Silking (Day 58), Grain Filling (Day 75)"
        },
        'south india_sugarcane': {
            "Region": "South India", "Crop": "Sugarcane", "Season": "Eksali & Adsali",
            "Sowing Time": "January - March & July - August",
            "Harvesting Time": "December - April",
            "Duration (Days)": "330 - 365 days",
            "Best Soil": "Deep Fertile Loam",
            "Water Requirement": "1800 - 2200 mm",
            "Critical Stages": "Formative Stage (Day 60-120), Grand Growth (Day 130-250), Ripening (Day 270-360)"
        },
        'north india_rice': {
            "Region": "North India", "Crop": "Rice", "Season": "Kharif (Monsoon)",
            "Sowing Time": "June 10 - July 5",
            "Harvesting Time": "October - November",
            "Duration (Days)": "125 - 145 days",
            "Best Soil": "Fertile Indo-Gangetic Alluvial Clay Loam",
            "Water Requirement": "1250 - 1500 mm",
            "Critical Stages": "Tillering (Day 25-45), Panicle Emergence (Day 65), Flowering (Day 85)"
        },
        'north india_wheat': {
            "Region": "North India", "Crop": "Wheat", "Season": "Rabi (Peak Winter)",
            "Sowing Time": "November 1 - November 25",
            "Harvesting Time": "April 5 - April 30",
            "Duration (Days)": "130 - 145 days",
            "Best Soil": "Well-drained Alluvial Loam",
            "Water Requirement": "450 - 600 mm",
            "Critical Stages": "CRI Stage (Day 21), Tillering (Day 45), Flowering (Day 85), Dough (Day 110)"
        },
        'north india_cotton': {
            "Region": "North India", "Crop": "Cotton", "Season": "Kharif (Early Sown)",
            "Sowing Time": "April 15 - May 15",
            "Harvesting Time": "October - November",
            "Duration (Days)": "150 - 165 days",
            "Best Soil": "Deep Alluvial Sandy Loam",
            "Water Requirement": "650 - 800 mm",
            "Critical Stages": "Square Formation (Day 45), Flowering (Day 70), Boll Opening (Day 110-140)"
        },
        'north india_potato': {
            "Region": "North India", "Crop": "Potato", "Season": "Rabi (Main Autumn)",
            "Sowing Time": "October 10 - October 31",
            "Harvesting Time": "January 15 - February 28",
            "Duration (Days)": "90 - 110 days",
            "Best Soil": "Loose, Friable Sandy Loam",
            "Water Requirement": "450 - 550 mm",
            "Critical Stages": "Stolon Formation (Day 25), Tuber Initiation (Day 35), Peak Bulking (Day 55-75)"
        },
        'north india_maize': {
            "Region": "North India", "Crop": "Maize", "Season": "Kharif & Spring",
            "Sowing Time": "June 20 - July 15 & Feb 15 - March 10",
            "Harvesting Time": "September - October & May - June",
            "Duration (Days)": "90 - 105 days",
            "Best Soil": "Well-drained Silt Loam / Alluvial",
            "Water Requirement": "500 - 600 mm",
            "Critical Stages": "Vegetative (Day 25), Tasseling (Day 50), Silking (Day 58), Dough (Day 80)"
        },
        'north india_sugarcane': {
            "Region": "North India", "Crop": "Sugarcane", "Season": "Autumn & Spring",
            "Sowing Time": "October & February - March",
            "Harvesting Time": "November - March",
            "Duration (Days)": "300 - 340 days",
            "Best Soil": "Deep Alluvial Loam",
            "Water Requirement": "1500 - 1800 mm",
            "Critical Stages": "Tillering (Day 45-90), Grand Growth (Day 120-240), Sugar (Day 260-310)"
        },
        'west india_rice': {
            "Region": "West India", "Crop": "Rice", "Season": "Kharif (Coastal & Konkan)",
            "Sowing Time": "June 1 - June 25",
            "Harvesting Time": "October - November",
            "Duration (Days)": "115 - 130 days",
            "Best Soil": "Coastal Alluvium / Medium Black Soil",
            "Water Requirement": "1100 - 1350 mm",
            "Critical Stages": "Transplanting (Day 20), Tillering (Day 35), Flowering (Day 75)"
        },
        'west india_wheat': {
            "Region": "West India", "Crop": "Wheat", "Season": "Rabi (Winter)",
            "Sowing Time": "November 10 - December 5",
            "Harvesting Time": "March - April",
            "Duration (Days)": "105 - 120 days",
            "Best Soil": "Medium to Deep Black Regur Soil",
            "Water Requirement": "400 - 550 mm",
            "Critical Stages": "CRI (Day 21), Flowering (Day 60), Milking (Day 80)"
        },
        'west india_cotton': {
            "Region": "West India", "Crop": "Cotton", "Season": "Kharif (Black Soil Vertisols)",
            "Sowing Time": "June 15 - July 10",
            "Harvesting Time": "November - February",
            "Duration (Days)": "150 - 180 days",
            "Best Soil": "Deep Black Cotton Soil",
            "Water Requirement": "650 - 850 mm",
            "Critical Stages": "Squaring (Day 40), Flowering (Day 65), Boll Development (Day 90-130)"
        },
        'west india_potato': {
            "Region": "West India", "Crop": "Potato", "Season": "Rabi (Winter)",
            "Sowing Time": "October 25 - November 15",
            "Harvesting Time": "February - March",
            "Duration (Days)": "85 - 100 days",
            "Best Soil": "Sandy Loam & Light Black Loam",
            "Water Requirement": "450 - 500 mm",
            "Critical Stages": "Tuber Initiation (Day 30), Bulking (Day 50-70)"
        },
        'west india_maize': {
            "Region": "West India", "Crop": "Maize", "Season": "Kharif & Rabi",
            "Sowing Time": "June 20 - July 15 & Oct 15 - Nov 15",
            "Harvesting Time": "September - October & Feb - March",
            "Duration (Days)": "95 - 105 days",
            "Best Soil": "Well Drained Red/Black Loam",
            "Water Requirement": "500 - 600 mm",
            "Critical Stages": "Tasseling (Day 48), Silking (Day 55), Grain Filling (Day 80)"
        },
        'west india_sugarcane': {
            "Region": "West India", "Crop": "Sugarcane", "Season": "Suru & Adsali",
            "Sowing Time": "July - August & Oct - Nov",
            "Harvesting Time": "December - March",
            "Duration (Days)": "360 - 450 days",
            "Best Soil": "Deep Well-drained Black Soil",
            "Water Requirement": "2000 - 2500 mm",
            "Critical Stages": "Tillering (Day 60-120), Grand Growth (Day 150-270)"
        },
        'east india_rice': {
            "Region": "East India", "Crop": "Rice", "Season": "Aman (Winter) & Boro (Summer)",
            "Sowing Time": "June - July (Aman) & Nov - Dec (Boro)",
            "Harvesting Time": "Nov - Dec (Aman) & April - May (Boro)",
            "Duration (Days)": "120 - 140 days",
            "Best Soil": "Heavy Alluvial Clay Loam",
            "Water Requirement": "1300 - 1600 mm",
            "Critical Stages": "Tillering (Day 25), Panicle Initiation (Day 55), Flowering (Day 75)"
        },
        'east india_wheat': {
            "Region": "East India", "Crop": "Wheat", "Season": "Rabi (Short Winter)",
            "Sowing Time": "November 15 - December 5",
            "Harvesting Time": "March 15 - April 10",
            "Duration (Days)": "110 - 120 days",
            "Best Soil": "Gangetic Alluvial Silt Loam",
            "Water Requirement": "400 - 500 mm",
            "Critical Stages": "CRI (Day 20), Booting (Day 55), Grain Filling (Day 75)"
        },
        'east india_cotton': {
            "Region": "East India", "Crop": "Cotton", "Season": "Kharif",
            "Sowing Time": "June - July",
            "Harvesting Time": "November - January",
            "Duration (Days)": "145 - 160 days",
            "Best Soil": "Red & Lateritic Loam",
            "Water Requirement": "700 - 850 mm",
            "Critical Stages": "Squaring (Day 45), Boll Formation (Day 80-110)"
        },
        'east india_potato': {
            "Region": "East India", "Crop": "Potato", "Season": "Rabi (Winter Main)",
            "Sowing Time": "October 20 - November 15",
            "Harvesting Time": "January 25 - February 28",
            "Duration (Days)": "85 - 100 days",
            "Best Soil": "Gangetic Alluvial Sandy Silt Loam",
            "Water Requirement": "450 - 520 mm",
            "Critical Stages": "Stolonization (Day 25), Tuberization (Day 35), Bulking (Day 50-75)"
        },
        'east india_maize': {
            "Region": "East India", "Crop": "Maize", "Season": "Rabi (High-Yield Specialty)",
            "Sowing Time": "October 15 - November 15",
            "Harvesting Time": "March - April",
            "Duration (Days)": "120 - 135 days",
            "Best Soil": "Fertile Indo-Gangetic Alluvial Loam",
            "Water Requirement": "550 - 700 mm",
            "Critical Stages": "Knee-high (Day 35), Tasseling (Day 65), Silking (Day 75)"
        },
        'east india_sugarcane': {
            "Region": "East India", "Crop": "Sugarcane", "Season": "Spring & Autumn",
            "Sowing Time": "February - March & Oct - Nov",
            "Harvesting Time": "December - March",
            "Duration (Days)": "300 - 330 days",
            "Best Soil": "Deep Alluvial Soil",
            "Water Requirement": "1400 - 1700 mm",
            "Critical Stages": "Sprouting (Day 30-60), Tillering (Day 90-120), Growth (Day 150-240)"
        }
    }
    
    key = f"{region.lower()}_{crop.lower()}"
    if key in calendar_matrix:
        return jsonify(calendar_matrix[key])
        
    return jsonify({
        "Region": region,
        "Crop": crop,
        "Season": "Rabi (Winter)" if crop.lower() in ['wheat', 'potato', 'mustard'] else "Kharif (Monsoon)",
        "Sowing Time": "October - November" if crop.lower() in ['wheat', 'potato'] else "June - July",
        "Harvesting Time": "March - April" if crop.lower() in ['wheat', 'potato'] else "October - November",
        "Duration (Days)": "90 - 110 days" if crop.lower() == 'potato' else "120 - 135 days",
        "Best Soil": "Well-drained Fertile Loam / Alluvial",
        "Water Requirement": "1200 - 1400 mm" if crop.lower() == 'rice' else "450 - 650 mm",
        "Critical Stages": "Seedling, Active Tillering, Flowering, Grain/Tuber Development"
    })


# ---------------------------------------------------------
# 5. ENDPOINT: Crop Rotation (Next 2 Seasons)
# ---------------------------------------------------------
@app.route('/api/crop-rotation', methods=['POST'])
def crop_rotation():
    try:
        data = request.get_json()
        current_crop = data.get('current_crop', 'Rice').lower().strip()
        
        rotation_db = {
            'rice': {
                'current_crop': 'Rice',
                'current_season': 'Kharif (Monsoon Season)',
                'season_1': {
                    'season_name': 'Season 1: Next Season (Rabi / Winter)',
                    'recommended_crop': 'Chickpea / Lentils / Wheat',
                    'timing': 'Sow in October - November',
                    'benefit': 'Pulses fix 40-50 kg/ha atmospheric nitrogen naturally, restoring soil vitality exhausted by waterlogged paddy.',
                    'soil_impact': 'Rhizobium bacterial nodules restore nitrogen balance & break aquatic weed cycles',
                    'yield_boost': '+20% Higher Yield Next Season'
                },
                'season_2': {
                    'season_name': 'Season 2: Following Season (Zaid / Summer)',
                    'recommended_crop': 'Green Gram (Moong) / Sesame / Maize',
                    'timing': 'Sow in March - April',
                    'benefit': 'Fast-growing deep roots break the hardpan created by paddy puddling, improving soil aeration and water permeability.',
                    'soil_impact': 'Builds organic humus, improves percolation by 35%, and halts insect pupal cycles in topsoil',
                    'yield_boost': '+18% Long-Term Soil Fertility'
                },
                'overall_benefits': {
                    'urea_saved': 'Saves ₹1,800 - ₹2,400/acre on chemical nitrogen fertilizer',
                    'pest_reduction': '65% drop in nematode & stem borer infestation',
                    'soil_health_grade': 'Grade A+ (Rich Humus & High Microbial Count)'
                }
            },
            'wheat': {
                'current_crop': 'Wheat',
                'current_season': 'Rabi (Winter Season)',
                'season_1': {
                    'season_name': 'Season 1: Next Season (Zaid / Summer)',
                    'recommended_crop': 'Green Gram (Moong) / Cowpea (Chawli)',
                    'timing': 'Sow in March - April (Post-Wheat Harvest)',
                    'benefit': '60-day summer legume covers bare soil against extreme heat, prevents moisture evaporation, and fixes green nitrogen.',
                    'soil_impact': 'Adds 2.5 tons/ha rich green biomass and cleanses cereal root-rot pathogens',
                    'yield_boost': '+15% Nitrogen Enrichment'
                },
                'season_2': {
                    'season_name': 'Season 2: Following Season (Kharif / Monsoon)',
                    'recommended_crop': 'Maize / Soybean / Rice',
                    'timing': 'Sow in June - July',
                    'benefit': 'Heavy feeder crops thrive on the residual nitrogen fixed during summer, minimizing required synthetic urea.',
                    'soil_impact': 'Maintains balanced macro-nutrient ratio and prevents subsoil compaction',
                    'yield_boost': '+22% Harvest Yield Potential'
                },
                'overall_benefits': {
                    'urea_saved': 'Saves 1 to 1.5 bags of Urea per acre',
                    'pest_reduction': 'Breaks Phalaris minor (Gulli Danda) weed seed bank by 80%',
                    'soil_health_grade': 'Grade A (Excellent C:N Ratio)'
                }
            },
            'cotton': {
                'current_crop': 'Cotton',
                'current_season': 'Kharif (Monsoon / Cash Crop)',
                'season_1': {
                    'season_name': 'Season 1: Next Season (Rabi / Winter)',
                    'recommended_crop': 'Wheat / Chickpea / Mustard',
                    'timing': 'Sow in November - December',
                    'benefit': 'Deep-rooted oilseeds or pulses absorb leftover phosphorus and cleanse soil of cotton bollworm pupae.',
                    'soil_impact': 'Mustard bio-fumigates soil pathogens while chickpea recovers subsoil potassium',
                    'yield_boost': '+18% Nutrient Recovery'
                },
                'season_2': {
                    'season_name': 'Season 2: Following Season (Summer / Kharif)',
                    'recommended_crop': 'Sorghum (Jowar) / Pigeon Pea (Arhar)',
                    'timing': 'Sow in June - July',
                    'benefit': 'Adds massive organic root mass to heavy black cotton soils, loosening hard clumps and enhancing aerated drainage.',
                    'soil_impact': 'Deep tap-root channels create natural percolation paths for rain water',
                    'yield_boost': '+20% Improved Soil Structure'
                },
                'overall_benefits': {
                    'urea_saved': 'Reduces chemical pesticide & fertilizer expenses by 30%',
                    'pest_reduction': 'Eliminates pink bollworm and wilt fungi persistence',
                    'soil_health_grade': 'Grade A+ (Optimal Regur Soil Porosity)'
                }
            },
            'potato': {
                'current_crop': 'Potato',
                'current_season': 'Rabi (Autumn / Winter Tuber)',
                'season_1': {
                    'season_name': 'Season 1: Next Season (Zaid / Summer)',
                    'recommended_crop': 'Green Gram (Moong) / Cucurbits / Vegetables',
                    'timing': 'Sow in February - March (Post Potato Digging)',
                    'benefit': 'Utilizes the heavy residual fertilizer remaining in potato beds and protects loosened soil from summer sun-bake.',
                    'soil_impact': 'Converts unabsorbed phosphorus into plant-available bio-compounds',
                    'yield_boost': '+16% High Cash Return'
                },
                'season_2': {
                    'season_name': 'Season 2: Following Season (Kharif / Monsoon)',
                    'recommended_crop': 'Rice / Maize / Pearl Millet (Bajra)',
                    'timing': 'Sow in June - July',
                    'benefit': 'Grain crops take advantage of friable, well-tilled soil bed and prevent early/late blight fungal spore recurrence.',
                    'soil_impact': 'Flooding or aeration in grain phase suppresses potato scab bacteria',
                    'yield_boost': '+24% Grain Productivity'
                },
                'overall_benefits': {
                    'urea_saved': 'Extracts 90% of leftover bed nutrients, saving ₹2,000/acre',
                    'pest_reduction': 'Prevents soil-borne potato blight & cyst nematodes',
                    'soil_health_grade': 'Grade A (Balanced Friable Texture)'
                }
            },
            'maize': {
                'current_crop': 'Maize',
                'current_season': 'Kharif / Spring (Cereal Grain)',
                'season_1': {
                    'season_name': 'Season 1: Next Season (Rabi / Winter)',
                    'recommended_crop': 'Mustard / Chickpea / Potato',
                    'timing': 'Sow in October - November',
                    'benefit': 'Mustard glucosinolates naturally fumigate soil against corn root worms, while chickpea replenishes nitrogen.',
                    'soil_impact': 'Restores balanced N-P-K reserves depleted by high-yielding hybrid corn',
                    'yield_boost': '+19% Next Season Vigor'
                },
                'season_2': {
                    'season_name': 'Season 2: Following Season (Zaid / Summer)',
                    'recommended_crop': 'Groundnut / Soybean / Green Gram',
                    'timing': 'Sow in March - April',
                    'benefit': 'Leguminous oilseeds leave valuable organic mulch, preventing topsoil erosion and enriching microflora.',
                    'soil_impact': 'Increases soil organic carbon and cation exchange capacity',
                    'yield_boost': '+17% Multi-Crop Profitability'
                },
                'overall_benefits': {
                    'urea_saved': 'Saves 40 kg Nitrogen per hectare naturally',
                    'pest_reduction': '70% reduction in Fall Armyworm soil pupation',
                    'soil_health_grade': 'Grade A (High Soil Organic Carbon)'
                }
            },
            'sugarcane': {
                'current_crop': 'Sugarcane',
                'current_season': 'Annual Multi-Year Cash Crop',
                'season_1': {
                    'season_name': 'Season 1: Next Season (Post-Cane Ratoon Harvest)',
                    'recommended_crop': 'Sunnhemp / Daincha / Cowpea (Green Manure)',
                    'timing': 'Sow in March - April or June - July',
                    'benefit': 'Fast-growing green manure ploughed into the soil restores 15-20 tons/ha organic matter exhausted by sugarcane.',
                    'soil_impact': 'Breaks massive cane root matting, restoring soil microbial breathing',
                    'yield_boost': '+25% Soil Organic Rejuvenation'
                },
                'season_2': {
                    'season_name': 'Season 2: Following Season (Rabi / Winter)',
                    'recommended_crop': 'Wheat / Mustard / Chickpea / Potato',
                    'timing': 'Sow in October - November',
                    'benefit': 'Rabi crops clean red-rot fungal spores and give quick financial returns before fresh cane cycle.',
                    'soil_impact': 'Balances soil pH and releases immobilized micro-nutrients (Zinc & Iron)',
                    'yield_boost': '+22% High Cash Recovery'
                },
                'overall_benefits': {
                    'urea_saved': 'Replaces 4 bags of chemical fertilizer with organic green humus',
                    'pest_reduction': 'Eliminates sugarcane root borer and red-rot fungus persistence',
                    'soil_health_grade': 'Grade A+ (Completely Restored Soil Fertility)'
                }
            }
        }
        
        suggestion = rotation_db.get(current_crop, {
            'current_crop': current_crop.capitalize(),
            'current_season': 'Current Growing Cycle',
            'season_1': {
                'season_name': 'Season 1: Next Season (Rabi / Winter)',
                'recommended_crop': 'Legumes (Chickpea / Lentils / Green Gram)',
                'timing': 'Sow in October - November',
                'benefit': 'Restores nitrogen naturally into the soil, enriches humus, and prevents weed multiplication.',
                'soil_impact': 'Natural biological nitrogen fixation with Rhizobium',
                'yield_boost': '+18% Higher Yield Next Season'
            },
            'season_2': {
                'season_name': 'Season 2: Following Season (Summer / Kharif)',
                'recommended_crop': 'Oilseeds / Cover Crops (Mustard / Soybean / Sesame)',
                'timing': 'Sow in March - April or June - July',
                'benefit': 'Diversifies root depth zone, utilizing deeper soil nutrients and loosening hard soil crusts.',
                'soil_impact': 'Improves water percolation and suppresses persistent fungal spores',
                'yield_boost': '+15% Sustained Soil Health'
            },
            'overall_benefits': {
                'urea_saved': 'Saves 30-40% expenditure on chemical urea',
                'pest_reduction': '60% drop in crop-specific pest recurrence',
                'soil_health_grade': 'Grade A (Balanced Soil Fertility)'
            }
        })
        
        ml_log(f"🔄 Crop Rotation Advisory Computed", f"CurrentCrop={current_crop} ➜ NextSeason={suggestion['season_1']['recommended_crop']}")
        return jsonify(suggestion)
        
    except Exception as e:
        ml_log("❌ Rotation Advisory Exception", str(e))
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------
# 6. ENDPOINT: Crop Prediction (Using ML + Condensed Profiles)
# ---------------------------------------------------------
@app.route('/predict/crop', methods=['POST'])
def predict_crop():
    if not CROP_MODEL_AVAILABLE:
        ml_log("❌ Crop Prediction Failed", "Crop recommendation model not loaded")
        return jsonify({"error": "Crop model is not available. Please check Crop_recommendation.csv"}), 500

    try:
        data = request.get_json()
        
        # 1. Extract raw inputs
        N = float(data.get('N', 50))
        P = float(data.get('P', 50))
        K = float(data.get('K', 50))
        pH = float(data.get('pH', 7.0))
        temp = float(data.get('Temperature', 25.0))
        humidity = float(data.get('Humidity', 50.0))
        rainfall = float(data.get('Rainfall', 1000.0)) # in mm
        
        # 2. Predict the crop using the trained ML model
        input_features = pd.DataFrame(
            [[N, P, K, temp, humidity, pH, rainfall]],
            columns=['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
        )
        predicted_crop = crop_model.predict(input_features)[0]
        
        # 3. Condense 4 nutrient metrics into 1 overall 'soil_profile'
        nutrient_status = "Balanced"
        if N > 80 and P > 50 and K > 50:
            nutrient_status = "Nutrient-Rich"
        elif N < 40 or P < 20 or K < 20:
            nutrient_status = "Nutrient-Deficient"
            
        ph_status = "Neutral"
        if pH < 5.5:
            ph_status = "Acidic"
        elif pH > 7.5:
            ph_status = "Alkaline"
            
        soil_profile = f"{nutrient_status} and {ph_status} Soil"
        
        # 4. Condense Temperature & Humidity into 1 'climate_condition'
        if temp >= 30 and humidity >= 70:
            climate_condition = "Hot & Humid"
        elif temp >= 30 and humidity < 50:
            climate_condition = "Hot & Dry"
        elif temp <= 20 and humidity >= 70:
            climate_condition = "Cool & Humid"
        elif temp <= 20 and humidity < 50:
            climate_condition = "Cool & Dry"
        else:
            climate_condition = "Moderate Climate"
            
        # 5. Condense Rainfall (mm) into 3 distinct 'water_availability' styles
        if rainfall < 500:
            water_availability = "Low Water Availability (Dryland/Arid)"
        elif rainfall <= 1500:
            water_availability = "Moderate Water Availability (Rainfed)"
        else:
            water_availability = "High Water Availability (Heavy Monsoon/Flooded)"
                    
        ml_log(f"🌾 Predicted Crop: {predicted_crop.capitalize()}", f"N={N}, P={P}, K={K}, pH={pH}, Temp={temp}°C, Hum={humidity}%, Rain={rainfall}mm ➜ Soil={soil_profile}, Climate={climate_condition}")

        return jsonify({
            'raw_inputs': {
                'N': N, 'P': P, 'K': K, 'pH': pH, 
                'Temperature': temp, 'Humidity': humidity, 'Rainfall': rainfall
            },
            'condensed_profiles': {
                'soil_profile': soil_profile,
                'climate_condition': climate_condition,
                'water_availability': water_availability
            },
            'predicted_crop': predicted_crop.capitalize()
        })
        
    except Exception as e:
        ml_log("❌ Crop Prediction Exception", str(e))
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------
# 7. ENDPOINT: Dynamic Land Preparation Guide
# ---------------------------------------------------------
@app.route('/api/land-preparation', methods=['POST'])
def land_preparation():
    try:
        data = request.get_json()
        soil_type = data.get('soil_type', '').lower()
        target_crop = data.get('target_crop', '').lower()
        
        guide = {
            "plowing": "Standard cross-cultivation tilling to 15-20 cm depth.",
            "levelling": "Standard leveling for uniform irrigation flow.",
            "organic_amendment": "Apply well-rotted farmyard manure (FYM) evenly."
        }
        
        # Modify by SOIL TYPE
        if soil_type == 'clay':
            guide["plowing"] = "Deep primary tillage when moisture is moderate."
            guide["organic_amendment"] = "Add coarse sand and heavy organic compost."
        elif soil_type == 'sandy':
            guide["plowing"] = "Light shallow tilling to preserve moisture."
            guide["levelling"] = "Minimal compaction."
            
        # Modify by CROP TYPE
        if target_crop == 'rice':
            guide["plowing"] = "Puddling (tilling in standing water) is required."
            guide["levelling"] = "Perfect leveling is critical for uniform water depth."
            
        ml_log(f"🚜 Land Preparation Guide Generated", f"Soil={soil_type.capitalize()}, Crop={target_crop.capitalize()}")
        return jsonify({
            'soil_type': soil_type.capitalize(),
            'target_crop': target_crop.capitalize(),
            'preparation_guide': guide
        })
        
    except Exception as e:
        ml_log("❌ Land Prep Exception", str(e))
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    ml_log("🚀 Flask ML Microservice Initialized", f"Listening on http://127.0.0.1:{port}")
    app.run(host='0.0.0.0', port=port, debug=False)