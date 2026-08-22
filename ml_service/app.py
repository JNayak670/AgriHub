from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder
import os

app = Flask(__name__)
CORS(app)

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
    print("Fertilizer model trained successfully from CSV!")
    
except Exception as e:
    print(f"Warning: Could not load or train fertilizer model from CSV. Error: {e}")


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
        
        return jsonify({
            'state_name': state,
            'season': season,
            'crop_type': crop.capitalize(),
            'area_hectares': area,
            'yield_per_hectare': f"{base_yield_per_ha} tons/ha",
            'total_yield': f"{round(total_yield, 2)} tons"
        })
        
    except ValueError:
        return jsonify({"error": "Area must be a valid number."}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500



# ---------------------------------------------------------
# SETUP 2: Load CSV and Train Crop Model on Startup
# ---------------------------------------------------------
CROP_MODEL_AVAILABLE = False

try:
    crop_csv_path = os.path.join(os.path.dirname(__file__), 'Crop_recommendation.csv')
    crop_df = pd.read_csv(crop_csv_path)
    
    # Define Features (X) and Target (y)
    # Ensure these column names match your CSV exactly (often they are lowercase)
    X_crop = crop_df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']]
    y_crop = crop_df['label']
    
    # Train the Decision Tree Classifier
    crop_model = DecisionTreeClassifier()
    crop_model.fit(X_crop, y_crop)
    
    CROP_MODEL_AVAILABLE = True
    print("Crop recommendation model trained successfully from CSV!")
    
except Exception as e:
    print(f"Warning: Could not load or train crop model from CSV. Error: {e}")

# ---------------------------------------------------------
# 3. ENDPOINT: Fertilizer Prediction
# ---------------------------------------------------------
@app.route('/predict/fertilizer', methods=['POST'])
def predict_fertilizer():
    if not FERT_MODEL_AVAILABLE:
        return jsonify({"error": "Fertilizer model is not available. Please check fertilizer.csv"}), 500
        
    try:
        data = request.get_json()
        
        temp = float(data.get('Temperature', 25.0))
        humidity = float(data.get('Humidity', 50.0))
        moisture = float(data.get('Moisture', 30.0))
        soil_type = data.get('Soil_Type', '').capitalize()
        crop_type = data.get('Crop_Type', '').capitalize()
        
        try:
            soil_encoded = le_soil.transform([soil_type])[0]
            crop_encoded = le_crop.transform([crop_type])[0]
        except ValueError:
            return jsonify({"error": f"Unrecognized Soil or Crop Type."}), 400
        
        input_features = [[temp, humidity, moisture, soil_encoded, crop_encoded]]
        prediction = fert_model.predict(input_features)[0]
        
        return jsonify({
            'Temperature': temp,
            'Humidity': humidity,
            'Moisture': moisture,
            'Soil_Type': soil_type,
            'Crop_Type': crop_type,
            'recommended_fertilizer': prediction
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ---------------------------------------------------------
# 4. ENDPOINT: Crop Calendar
# ---------------------------------------------------------
@app.route('/api/crop-calendar', methods=['GET'])
def get_crop_calendar():
    region = request.args.get('region', 'South India')
    crop = request.args.get('crop', 'Rice')
    
    calendar_database = [
        {
            "Region": "South India", 
            "Crop": "Rice", 
            "Season": "Kharif", 
            "Sowing Time": "June-July", 
            "Harvesting Time": "October-November", 
            "Duration (Days)": "120 days", 
            "Best Soil": "Clay/Loamy"
        },
        {
            "Region": "North India", 
            "Crop": "Wheat", 
            "Season": "Rabi", 
            "Sowing Time": "November-December", 
            "Harvesting Time": "April", 
            "Duration (Days)": "130 days", 
            "Best Soil": "Alluvial/Loamy"
        }
    ]
    
    filtered = [
        item for item in calendar_database 
        if item['Region'].lower() == region.lower() and item['Crop'].lower() == crop.lower()
    ]
    
    if not filtered:
        filtered = [calendar_database[0]]
        
    return jsonify(filtered[0])


# ---------------------------------------------------------
# 5. ENDPOINT: Crop Rotation
# ---------------------------------------------------------
@app.route('/api/crop-rotation', methods=['POST'])
def crop_rotation():
    try:
        data = request.get_json()
        current_crop = data.get('current_crop', '').lower()
        
        rotation_db = {
            'rice': {
                'recommended_next': 'Legumes (e.g., Lentils, Chickpeas)', 
                'benefit': 'Restores nitrogen content naturally in the soil.'
            },
            'wheat': {
                'recommended_next': 'Mustard / Soybean', 
                'benefit': 'Breaks weed cycles, improves soil structure.'
            }
        }
        
        suggestion = rotation_db.get(current_crop, {
            'recommended_next': 'Legumes or Cover Crops',
            'benefit': 'Improves soil health, prevents erosion, and fixes nitrogen.'
        })
        
        return jsonify({
            'current_crop': current_crop.capitalize(),
            **suggestion
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500



    # ---------------------------------------------------------
# 6. ENDPOINT: Crop Prediction (Using ML + Condensed Profiles)
# ---------------------------------------------------------
@app.route('/predict/crop', methods=['POST'])
def predict_crop():
    if not CROP_MODEL_AVAILABLE:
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
        # The order of features MUST match the order used during training
        input_features = [[N, P, K, temp, humidity, pH, rainfall]]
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
            
        return jsonify({
            'soil_type': soil_type.capitalize(),
            'target_crop': target_crop.capitalize(),
            'preparation_guide': guide
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(port=port, debug=True)