from flask import Flask, request, jsonify
import pickle
import pandas as pd

app = Flask(__name__)

# Load the trained model into memory
with open('model.pkl', 'rb') as f:
    model = pickle.load(f)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        # 1. Extract the 7 features in the EXACT order they were trained
        # Replace the np.array with a pd.DataFrame
        features = pd.DataFrame([{
            'N': data.get('N'),
            'P': data.get('P'),
            'K': data.get('K'),
            'temperature': data.get('temperature'),
            'humidity': data.get('humidity'),
            'ph': data.get('ph'),
            'rainfall': data.get('rainfall')
        }])
        
        # 2. Make the real prediction 
        prediction = model.predict(features)
        recommended_crop = prediction[0]
        
        return jsonify({
            "success": True, 
            "recommended_crop": recommended_crop
        })
        
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)

