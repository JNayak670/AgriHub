const axios = require('axios');
const Land = require('../models/Land');

exports.getPrediction = async (req, res) => {
  try {
    const { landId, N, P, K, ph, rainfall } = req.body;

    // 1. Fetch the user's land details from MongoDB
    const land = await Land.findById(landId);
    if (!land) {
      return res.status(404).json({ success: false, message: 'Land record not found' });
    }

    // 2. Extract coordinates
    const { lat, lon } = land.location;
    if (!lat || !lon) {
       return res.status(400).json({ success: false, message: 'Land missing GPS coordinates' });
    }

    // 3. Fetch LIVE weather from OpenWeatherMap
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;
    
    const weatherResponse = await axios.get(weatherUrl);
    
    // Extract temperature and humidity from the OpenWeather response
    const liveTemp = weatherResponse.data.main.temp;
    const liveHumidity = weatherResponse.data.main.humidity;

    // 4. Prepare the complete payload for the Python ML Engine
    const predictionPayload = {
      N: N || 90, // In a real app, these would come from an IoT soil sensor or user input
      P: P || 42,
      K: K || 43,
      temperature: liveTemp, 
      humidity: liveHumidity,    
      ph: ph || 6.5,
      rainfall: rainfall || 202.9    
    };

    // 5. Send data to the Python microservice
    const flaskResponse = await axios.post('http://127.0.0.1:8000/predict', predictionPayload);

    // 6. Update the Land document with the recommended crop
    const recommendedCrop = flaskResponse.data.recommended_crop;
    land.currentCrop = recommendedCrop;
    await land.save();

    // 7. Send the final result back to the frontend
    res.status(200).json({ 
      success: true, 
      recommendedCrop,
      liveWeatherUsed: {
          temperature: liveTemp,
          humidity: liveHumidity
      },
      message: 'Prediction successful and saved'
    });

  } catch (error) {
    console.error('Prediction Error:', error.message);
    res.status(500).json({ success: false, message: 'Failed to process prediction' });
  }
};