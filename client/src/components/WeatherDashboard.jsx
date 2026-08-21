import React, { useState } from 'react';
import { Search, CloudSun, Droplets, Wind, Sun, AlertCircle } from 'lucide-react';
import axios from 'axios';

const WeatherDashboard = () => {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Tracks whether a search has been successfully performed
  const [hasSearched, setHasSearched] = useState(false);
  
  const [weatherData, setWeatherData] = useState({
    city: '',
    temp: 0,
    condition: '',
    humidity: 0,
    windSpeed: 0
  });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`http://localhost:5000/api/weather?city=${city}`);

      setWeatherData(response.data.data);
      setHasSearched(true); // Reveal the weather cards
      setLoading(false);
    } catch (err) {
      console.error("Error fetching weather:", err);
      setError("Could not find weather data for this city. Please check the spelling.");
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-8">
        <CloudSun className="text-agriGreen" size={36} />
        <h2 className="text-3xl font-bold text-gray-800">Weather Information</h2>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex flex-col items-center mb-8">
        <div className="flex w-full max-w-xl shadow-sm rounded-lg overflow-hidden border border-gray-200">
          <input 
            type="text" 
            placeholder="Enter city name (e.g., Kolkata, Mumbai)..." 
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-3 outline-none focus:bg-slate-50"
          />
          <button 
            type="submit" 
            className="bg-agriDark hover:bg-green-800 text-white px-6 py-3 font-semibold flex items-center gap-2 transition-colors"
          >
            <Search size={20} />
            {loading ? 'Searching...' : 'Get Weather'}
          </button>
        </div>
        {error && (
          <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
            <AlertCircle size={16} /> {error}
          </p>
        )}
      </form>

      {/* Weather Cards Grid - ONLY rendered after a successful search */}
      {hasSearched && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Left Column: Current Weather */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="bg-blue-600 text-white p-3 font-bold">
              Current Weather
            </div>
            <div className="p-8 flex flex-col items-center flex-1 justify-between">
              <div className="flex flex-col items-center">
                <h3 className="text-2xl font-bold text-gray-800">{weatherData.city}</h3>
                
                <div className="my-4">
                  <CloudSun className="text-yellow-500" size={70} strokeWidth={1.5} />
                </div>
                
                <h1 className="text-5xl font-black text-gray-800 mb-1">
                  {weatherData.temp}°C
                </h1>
                <p className="text-gray-500 text-lg mb-4">{weatherData.condition}</p>
              </div>
              
              <div className="w-full">
                <hr className="w-full border-gray-200 mb-4" />
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-2 text-gray-700 font-bold">
                      <Droplets size={18} className="text-blue-500" /> Humidity:
                    </span>
                    <span className="text-gray-600">{weatherData.humidity}%</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-2 text-gray-700 font-bold">
                      <Wind size={18} className="text-teal-600" /> Wind Speed:
                    </span>
                    <span className="text-gray-600">{weatherData.windSpeed} km/h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Forecast Overview (Matched Height) */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="bg-[#1e8b4e] text-white p-3 font-bold">
              Forecast Overview for {weatherData.city}
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 items-center">
              
              <div className="border border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center shadow-sm bg-white h-full">
                <p className="font-semibold text-gray-700 mb-4">Today</p>
                <Sun className="text-yellow-500 mb-4" size={48} strokeWidth={1.5} />
                <p className="text-xl font-bold text-gray-800">{weatherData.temp}°C</p>
                <p className="text-sm text-gray-400 mt-1">{weatherData.condition}</p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center shadow-sm bg-white h-full">
                <p className="font-semibold text-gray-700 mb-4">Tomorrow</p>
                <Sun className="text-yellow-500 mb-4" size={48} strokeWidth={1.5} />
                <p className="text-xl font-bold text-gray-800">{weatherData.temp + 1}°C</p>
                <p className="text-sm text-gray-400 mt-1">Clear</p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center shadow-sm bg-white h-full">
                <p className="font-semibold text-gray-700 mb-4">Day 2</p>
                <Sun className="text-yellow-500 mb-4" size={48} strokeWidth={1.5} />
                <p className="text-xl font-bold text-gray-800">{weatherData.temp - 1}°C</p>
                <p className="text-sm text-gray-400 mt-1">Sunny</p>
              </div>

            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default WeatherDashboard;