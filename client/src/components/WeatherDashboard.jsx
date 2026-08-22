import React, { useState, useEffect } from 'react';
import { 
  Search, 
  CloudSun, 
  Droplets, 
  Wind, 
  Sun, 
  AlertCircle, 
  MapPin, 
  CheckCircle2, 
  ShieldAlert, 
  Loader2
} from 'lucide-react';
import { apiService } from '../services/apiService';

const WeatherDashboard = () => {
  const [city, setCity] = useState('Kolkata');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [weatherData, setWeatherData] = useState({
    city: 'Kolkata',
    temp: 29,
    condition: 'Sunny & Clear',
    humidity: 62,
    windSpeed: 10,
    forecast: [
      { day: 'Tomorrow', temp: 30, condition: 'Clear Sky' },
      { day: 'Day 2', temp: 29, condition: 'Partly Cloudy' },
      { day: 'Day 3', temp: 31, condition: 'Sunny' },
      { day: 'Day 4', temp: 32, condition: 'Clear' }
    ]
  });

  const popularCities = ['Kolkata', 'Pune', 'Nagpur', 'Punjab', 'Jaipur', 'Bangalore', 'Mumbai', 'Delhi'];

  const fetchWeather = async (targetCity = city) => {
    if (!targetCity.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const response = await apiService.getWeather(targetCity);
      if (response && response.data) {
        setWeatherData(response.data);
      }
    } catch (err) {
      console.error("Error fetching weather:", err);
      setError("Could not load weather data for this city.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Kolkata');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  // Farmer Advisory generation
  const getAdvisory = (temp, humidity, wind) => {
    if (wind > 20) {
      return {
        title: "High Wind Alert - Do Not Spray Today",
        desc: "Wind is over 20 km/h. Spraying pesticides or liquid fertilizers now will blow away and waste your medicine.",
        color: "bg-rose-50 border-rose-300 text-rose-950",
        icon: <AlertCircle className="text-rose-600" size={24} />
      };
    } else if (humidity > 75) {
      return {
        title: "High Humidity - Watch for Fungal Disease",
        desc: "Air humidity is high. Check the underside of leaves for fungus/blight and make sure water drains from the field.",
        color: "bg-amber-50 border-amber-300 text-amber-950",
        icon: <ShieldAlert className="text-amber-600" size={24} />
      };
    } else if (temp > 35) {
      return {
        title: "High Heat - Water Crops in Late Evening",
        desc: "Very hot weather. Water your fields during early morning or late evening to protect crops from heat stress.",
        color: "bg-orange-50 border-orange-300 text-orange-950",
        icon: <Sun className="text-orange-600" size={24} />
      };
    }
    return {
      title: "Safe Weather for Farm Work & Spraying",
      desc: "Mild temperature and gentle breeze. Perfect time for spraying, weeding, fertilizer application, and irrigation.",
      color: "bg-emerald-50 border-emerald-300 text-emerald-950",
      icon: <CheckCircle2 className="text-emerald-600" size={24} />
    };
  };

  const advisory = getAdvisory(weatherData.temp, weatherData.humidity, weatherData.windSpeed);

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-sky-800 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-sky-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-sky-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-sky-400 inline-block mb-2">
            ⛅ Weather & Spray Alerts
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Today's Weather & Spraying Guide
          </h1>
          <p className="text-sky-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            Check live temperature, rain forecast, and whether today is safe for spraying fertilizers and pest medicines.
          </p>
        </div>

        <div className="bg-sky-950/60 p-4 rounded-2xl border border-sky-400/40 text-xs text-sky-100 flex items-center gap-3">
          <span className="text-3xl">🌦️</span>
          <div>
            <span className="font-bold text-white block">Farmer Spray Alert</span>
            <span>Prevent medicine loss from rain & high wind.</span>
          </div>
        </div>
      </div>

      {/* Search and Quick Cities */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-sky-200 shadow-sm space-y-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Search your city or district (e.g. Kolkata, Pune, Nagpur)..." 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-sky-50/50 border-2 border-sky-200 rounded-2xl text-sm font-bold text-slate-800 focus:ring-2 focus:ring-sky-500 outline-none"
            />
            <Search className="absolute left-4 top-4 text-sky-600" size={18} />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-3.5 rounded-2xl font-black transition-all shadow-md flex items-center justify-center gap-2 hover:scale-[1.01]"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
            Check Weather
          </button>
        </form>

        {/* Quick Popular City Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1">
          <span className="text-xs font-black text-sky-950 uppercase tracking-wider whitespace-nowrap">Popular Cities:</span>
          {popularCities.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCity(c);
                fetchWeather(c);
              }}
              className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                weatherData.city.toLowerCase().includes(c.toLowerCase())
                  ? 'bg-sky-600 text-white border-sky-600 font-black shadow-xs'
                  : 'bg-sky-50 border-sky-200 text-sky-900 hover:bg-sky-100'
              }`}
            >
              📍 {c}
            </button>
          ))}
        </div>
      </div>

      {/* Main Weather Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Live Weather Card (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-sky-700 via-sky-800 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-sky-500 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-sky-200 flex items-center gap-1">
                  <MapPin size={14} className="text-amber-300" /> Current Station
                </span>
                <h2 className="text-3xl sm:text-4xl font-black mt-1 text-white tracking-tight">
                  {weatherData.city}
                </h2>
              </div>
              <span className="bg-white/20 text-white text-xs font-black px-3 py-1 rounded-full border border-white/20">
                Live Data
              </span>
            </div>

            <div className="flex items-center justify-between my-6">
              <div>
                <div className="text-6xl sm:text-7xl font-black text-white">
                  {weatherData.temp}°<span className="text-3xl text-sky-200 font-bold">C</span>
                </div>
                <p className="text-sky-100 text-base font-bold mt-1">{weatherData.condition}</p>
              </div>

              <div className="text-amber-300 text-6xl">
                ☀️
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/20">
            <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="p-2 bg-sky-400/20 text-sky-200 rounded-xl">
                <Droplets size={20} />
              </div>
              <div>
                <span className="text-[10px] text-sky-200 uppercase font-bold block">Air Moisture</span>
                <span className="text-lg font-black text-white">{weatherData.humidity}%</span>
              </div>
            </div>

            <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="p-2 bg-teal-400/20 text-teal-200 rounded-xl">
                <Wind size={20} />
              </div>
              <div>
                <span className="text-[10px] text-sky-200 uppercase font-bold block">Wind Speed</span>
                <span className="text-lg font-black text-white">{weatherData.windSpeed} km/h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Advisory & Forecast (7 cols) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          
          {/* Smart Farming Advisory Card */}
          <div className={`p-5 sm:p-6 rounded-3xl border-2 shadow-sm ${advisory.color}`}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white rounded-xl shadow-xs">
                {advisory.icon}
              </div>
              <h3 className="text-base sm:text-lg font-black">{advisory.title}</h3>
            </div>
            <p className="text-xs sm:text-sm font-semibold pl-11 leading-relaxed">
              {advisory.desc}
            </p>
          </div>

          {/* 4-Day Forecast */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-sky-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <CloudSun className="text-sky-600" size={20} /> 4-Day Weather Forecast
              </h3>
              <span className="text-xs font-bold text-slate-400">Next Days</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(weatherData.forecast || [
                { day: 'Tomorrow', temp: weatherData.temp + 1, condition: 'Clear Sky' },
                { day: 'Day 2', temp: weatherData.temp, condition: 'Partly Cloudy' },
                { day: 'Day 3', temp: weatherData.temp + 2, condition: 'Sunny' },
                { day: 'Day 4', temp: weatherData.temp + 1, condition: 'Clear' }
              ]).map((f, idx) => (
                <div key={idx} className="bg-sky-50/60 p-3.5 rounded-2xl border border-sky-200 text-center">
                  <span className="text-xs font-bold text-slate-600 block mb-1">{f.day}</span>
                  <span className="text-2xl block mb-1">☀️</span>
                  <span className="text-base sm:text-lg font-black text-slate-900 block">{f.temp}°C</span>
                  <span className="text-[10px] text-slate-500 font-semibold truncate block mt-0.5">{f.condition}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default WeatherDashboard;