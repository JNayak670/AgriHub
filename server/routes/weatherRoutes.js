const express = require('express');
const router = express.Router();
const axios = require('axios');

// GET /api/weather?city=Kolkata
router.get('/', async (req, res) => {
  try {
    const cityName = req.query.city;
    if (!cityName) {
      return res.status(400).json({ success: false, message: 'City name is required' });
    }

    const apiKey = process.env.OPENWEATHER_API_KEY; // Ensure this is in your .env file
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`;




    const response = await axios.get(url);
    
    res.status(200).json({
      success: true,
      data: {
        city: response.data.name,
        temp: Math.round(response.data.main.temp),
        condition: response.data.weather[0].main,
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed
      }
    });
  } catch (error) {
    console.error('Weather API Error:', error.response?.data || error.message);
    res.status(500).json({ success: false, message: 'Failed to fetch weather data from external API' });
  }
});

exports = module.exports = router;