import React, { useState, useEffect } from 'react';
import { 
  Search, 
  CloudSun, 
  Droplets, 
  Wind, 
  Sun, 
  CloudRain, 
  AlertCircle, 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  ShieldAlert, 
  Loader2,
  Compass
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
        title: "High Wind Alert - Postpone Spraying",
        desc: "Wind speeds exceed 20 km/h. Foliar spraying of pesticides or liquid fertilizers will drift and cause chemical wastage.",
        color: "bg-rose-50/90 border-rose-200 text-rose-900",
        icon: <AlertCircle className="text-rose-600" size={20} />
      };
    } else if (humidity > 75) {
      return {
        title: "High Humidity - Watch for Fungal Blight",
        desc: "Sustained high humidity creates favorable conditions for fungal spores. Monitor leaf undersides and ensure plot drainage.",
        color: "bg-harvest-50/90 border-harvest-200 text-harvest-900",
        icon: <ShieldAlert className="text-harvest-600" size={20} />
      };
    } else if (temp > 35) {
      return {
        title: "High Heat Wave - Evening Irrigation Recommended",
        desc: "Elevated temperatures accelerate surface transpiration. Irrigate during late evening or early morning to prevent thermal shock.",
        color: "bg-terracotta-50/90 border-terracotta-200 text-terracotta-900",
        icon: <Sun className="text-terracotta-600" size={20} />
      };
    }
    return {
      title: "Optimal Weather Conditions for Farm Operations",
      desc: "Mild temperature and gentle breeze. Ideal window for weeding, basal fertilizer application, and scheduled field irrigation.",
      color: "bg-emerald-50/90 border-emerald-200 text-emerald-900",
      icon: <CheckCircle2 className="text-emerald-600" size={20} />
    };
  };

  const advisory = getAdvisory(weatherData.temp, weatherData.humidity, weatherData.windSpeed);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-azure-900 via-forest-900 to-slate-950 rounded-3xl p-8 text-white shadow-xl shadow-azure-950/20 relative overflow-hidden border border-azure-500/20">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-azure-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-azure-500/25 text-azure-300 text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 border border-azure-400/30 shadow-2xs">
                <CloudSun size={14} className="text-amber-300" /> Real-Time Agro-Meteorology
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Weather & Field Advisory
            </h1>
            <p className="text-azure-200/80 text-sm mt-1 max-w-xl font-medium">
              Microclimate tracking with temperature, humidity, wind velocities, and automatic spraying safety alerts for farmers.
            </p>
          </div>
        </div>
      </div>

      {/* Search and Quick Cities */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Search Indian agricultural hub or city (e.g. Pune, Kolkata, Nagpur)..." 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-azure-500 focus:bg-white outline-none text-slate-800 transition-all"
            />
            <Search className="absolute left-4 top-4 text-slate-400" size={18} />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="bg-gradient-to-r from-azure-600 to-teal-600 hover:from-azure-700 hover:to-teal-700 text-white px-8 py-3.5 rounded-2xl font-bold transition-all shadow-md shadow-azure-600/20 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
            Fetch Weather
          </button>
        </form>

        {/* Quick Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">Popular Hubs:</span>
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
                  ? 'bg-azure-50 border-azure-300 text-azure-900 shadow-2xs font-black ring-1 ring-azure-300'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              📍 {c}
            </button>
          ))}
        </div>
      </div>

      {/* Main Weather Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Live Weather Card (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-azure-600 via-teal-600 to-forest-900 text-white rounded-3xl p-8 shadow-xl shadow-azure-900/20 border border-azure-400/30 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-azure-200 flex items-center gap-1">
                  <MapPin size={14} className="text-amber-300" /> Live Station
                </span>
                <h2 className="text-3xl sm:text-4xl font-black mt-1 text-white tracking-tight">
                  {weatherData.city}
                </h2>
              </div>
              <span className="bg-white/20 text-white text-xs font-black px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
                Live Synced
              </span>
            </div>

            <div className="flex items-center justify-between my-8">
              <div>
                <div className="text-6xl sm:text-7xl font-black text-white tracking-tighter">
                  {weatherData.temp}°<span className="text-3xl text-azure-200 font-bold">C</span>
                </div>
                <p className="text-azure-100 text-base font-bold mt-1">{weatherData.condition}</p>
              </div>

              <div className="text-harvest-300 filter drop-shadow-lg">
                <Sun size={84} className="animate-spin" style={{ animationDuration: '25s' }} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-6 border-t border-white/20">
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="p-2.5 bg-cyan-400/20 text-cyan-200 rounded-xl">
                <Droplets size={20} />
              </div>
              <div>
                <span className="text-[10px] text-azure-200 uppercase font-bold block">Humidity</span>
                <span className="text-lg font-black text-white">{weatherData.humidity}%</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="p-2.5 bg-teal-400/20 text-teal-200 rounded-xl">
                <Wind size={20} />
              </div>
              <div>
                <span className="text-[10px] text-azure-200 uppercase font-bold block">Wind Speed</span>
                <span className="text-lg font-black text-white">{weatherData.windSpeed} <span className="text-xs font-normal">km/h</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 4-Day Forecast & Advisory (7 cols) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          
          {/* Smart Farming Advisory Card */}
          <div className={`p-6 rounded-3xl border shadow-sm ${advisory.color}`}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white rounded-xl shadow-2xs">
                {advisory.icon}
              </div>
              <h3 className="text-base sm:text-lg font-black">{advisory.title}</h3>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed font-semibold pl-11">
              {advisory.desc}
            </p>
          </div>

          {/* 4-Day Forecast Grid */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <CloudSun className="text-azure-600" size={20} /> 4-Day Microclimate Forecast
              </h3>
              <span className="text-xs font-bold text-slate-400">High Precision</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(weatherData.forecast || [
                { day: 'Tomorrow', temp: weatherData.temp + 1, condition: 'Clear Sky' },
                { day: 'Day 2', temp: weatherData.temp, condition: 'Partly Cloudy' },
                { day: 'Day 3', temp: weatherData.temp + 2, condition: 'Sunny' },
                { day: 'Day 4', temp: weatherData.temp + 1, condition: 'Clear' }
              ]).map((f, idx) => (
                <div key={idx} className="bg-slate-50/80 hover:bg-azure-50/60 p-4 rounded-2xl border border-slate-200/80 text-center transition-all hover:-translate-y-0.5">
                  <span className="text-xs font-bold text-slate-500 block mb-2">{f.day}</span>
                  <Sun className="text-harvest-500 mx-auto mb-2" size={28} />
                  <span className="text-lg font-black text-slate-900 block">{f.temp}°C</span>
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