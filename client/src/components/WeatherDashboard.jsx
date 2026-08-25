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
  Loader2,
  Compass,
  Sunrise,
  Sunset,
  Gauge,
  Sparkles
} from 'lucide-react';
import { apiService } from '../services/apiService';

const WeatherDashboard = () => {
  const [city, setCity] = useState('Kolkata');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [weatherData, setWeatherData] = useState({
    city: 'Kolkata',
    original_query: 'Kolkata',
    corrected_query: 'Kolkata',
    was_corrected: false,
    coordinates: { lat: 22.5726, lon: 88.3639 },
    state: 'West Bengal',
    country: 'IN',
    temp: 28,
    feels_like: 32,
    condition: 'Clouds',
    description: 'Overcast clouds',
    humidity: 85,
    windSpeed: 10,
    pressure: 1008,
    sunrise: '05:22 AM',
    sunset: '06:14 PM',
    forecast: [
      { day: 'Tomorrow', temp: 29, condition: 'Clear Sky', rainProb: 10 },
      { day: 'Day 2', temp: 28, condition: 'Partly Cloudy', rainProb: 25 },
      { day: 'Day 3', temp: 30, condition: 'Sunny', rainProb: 5 },
      { day: 'Day 4', temp: 31, condition: 'Clear', rainProb: 0 }
    ]
  });

  const popularCities = [
    { label: 'Kolkata', query: 'Kolkata' },
    { label: 'Pune', query: 'Pune' },
    { label: 'Nagpur', query: 'Nagpur' },
    { label: 'Punjab (Ludhiana)', query: 'Punjab' },
    { label: 'Jaipur', query: 'Jaipur' },
    { label: 'Bengaluru', query: 'Bangalore' },
    { label: 'Mumbai', query: 'Mumbai' },
    { label: 'Delhi', query: 'Dilli' }
  ];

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

  // Weather Emoji Icon Resolver
  const getWeatherIcon = (condition = '') => {
    const c = condition.toLowerCase();
    if (c.includes('rain') || c.includes('drizzle')) return '🌧️';
    if (c.includes('thunder') || c.includes('storm')) return '⛈️';
    if (c.includes('cloud')) return '⛅';
    if (c.includes('mist') || c.includes('fog') || c.includes('haze')) return '🌫️';
    if (c.includes('snow')) return '❄️';
    return '☀️';
  };

  // Farmer Advisory generation
  const getAdvisory = (temp, humidity, wind, condition = '') => {
    const c = condition.toLowerCase();
    if (c.includes('rain') || c.includes('thunder')) {
      return {
        title: "Rain Imminent - Postpone Spraying & Harvesting",
        desc: "Active rain clouds detected over the field. Do not spray fertilizers or pesticides as rain will wash chemicals away into the soil.",
        color: "bg-blue-50 border-blue-300 text-blue-950",
        icon: <Droplets className="text-blue-600" size={24} />
      };
    }
    if (wind > 20) {
      return {
        title: "High Wind Alert - Do Not Spray Today",
        desc: "Wind speed is over 20 km/h. Spraying pesticides or liquid fertilizers now will cause chemical drift and wastage.",
        color: "bg-rose-50 border-rose-300 text-rose-950",
        icon: <AlertCircle className="text-rose-600" size={24} />
      };
    } else if (humidity > 75) {
      return {
        title: "High Air Moisture - Watch for Fungal Leaf Blight",
        desc: "Elevated air moisture promotes fungal spore germination. Check leaf undersides and ensure proper field drainage.",
        color: "bg-amber-50 border-amber-300 text-amber-950",
        icon: <ShieldAlert className="text-amber-600" size={24} />
      };
    } else if (temp > 35) {
      return {
        title: "High Heat Stress - Irrigate in Evening",
        desc: "High daytime temperature. Schedule irrigation during early morning or late sunset to minimize evaporation loss.",
        color: "bg-orange-50 border-orange-300 text-orange-950",
        icon: <Sun className="text-orange-600" size={24} />
      };
    }
    return {
      title: "Optimal Weather for Farm Operations & Spraying",
      desc: "Mild temperature, calm breeze, and stable atmospheric conditions. Ideal for weeding, fertilizer broadcasting, and crop monitoring.",
      color: "bg-emerald-50 border-emerald-300 text-emerald-950",
      icon: <CheckCircle2 className="text-emerald-600" size={24} />
    };
  };

  const advisory = getAdvisory(weatherData.temp, weatherData.humidity, weatherData.windSpeed, weatherData.condition);

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-sky-800 via-sky-900 to-teal-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-2 border-sky-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-sky-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-sky-400 inline-flex items-center gap-1.5">
              <Sparkles size={12} /> Live Agro-Meteorological Station
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-400/30">
              Auto Spell-Correction Active
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Precision Farm Weather & Spray Advisory
          </h1>
          <p className="text-sky-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            Search any Indian village, mandi, district or misspelling (e.g. <em>"Kolkatta"</em>, <em>"Bnglre"</em>, <em>"Dilli"</em>) — automatically geocoded with live agro-climate metrics.
          </p>
        </div>

        <div className="bg-sky-950/70 p-4 rounded-2xl border border-sky-400/40 text-xs text-sky-100 flex items-center gap-3">
          <span className="text-3xl">{getWeatherIcon(weatherData.condition)}</span>
          <div>
            <span className="font-bold text-white block">Real-Time Geocoding</span>
            <span>Accurate Lat/Lon satellite data for Indian farmers.</span>
          </div>
        </div>
      </div>

      {/* Search and Quick Cities */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-sky-200 shadow-sm space-y-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Type any city or misspelling (e.g. Kolkatta, Bnglre, Mumbay, Dilli, Varanasi)..." 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-sky-50/50 border-2 border-sky-200 rounded-2xl text-sm font-bold text-slate-800 focus:ring-2 focus:ring-sky-500 outline-none transition-all placeholder:text-slate-400"
            />
            <Search className="absolute left-4 top-4 text-sky-600" size={18} />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white px-8 py-3.5 rounded-2xl font-black transition-all shadow-md flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
            Check Weather
          </button>
        </form>

        {/* Spell Correction Notice Banner */}
        {weatherData.was_corrected && (
          <div className="bg-amber-50 border border-amber-300 rounded-2xl px-4 py-2.5 text-xs text-amber-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="text-amber-600 shrink-0" size={16} />
              <span>
                Auto-corrected spelling from <strong className="font-bold text-amber-950">"{weatherData.original_query}"</strong> ➜ <strong className="font-black text-emerald-800">"{weatherData.city}"</strong>
              </span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-200/80 text-amber-900 px-2 py-0.5 rounded-md">
              Spell Resolved
            </span>
          </div>
        )}

        {/* Quick Popular City Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1">
          <span className="text-xs font-black text-sky-950 uppercase tracking-wider whitespace-nowrap">Quick Cities:</span>
          {popularCities.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => {
                setCity(c.query);
                fetchWeather(c.query);
              }}
              className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                weatherData.city.toLowerCase().includes(c.label.toLowerCase()) || city.toLowerCase() === c.query.toLowerCase()
                  ? 'bg-sky-600 text-white border-sky-600 font-black shadow-xs'
                  : 'bg-sky-50 border-sky-200 text-sky-900 hover:bg-sky-100'
              }`}
            >
              📍 {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Weather Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Live Weather Card (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-sky-700 via-sky-800 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-sky-500 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-sky-200 flex items-center gap-1">
                  <MapPin size={14} className="text-amber-300" /> Current Station
                </span>
                <h2 className="text-3xl sm:text-4xl font-black mt-1 text-white tracking-tight">
                  {weatherData.city}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-bold text-sky-200">
                    {weatherData.state}, {weatherData.country}
                  </span>
                  {weatherData.coordinates && (
                    <span className="bg-sky-900/80 text-[10px] text-sky-200 font-mono px-2 py-0.5 rounded-full border border-sky-400/40 inline-flex items-center gap-1">
                      <Compass size={10} className="text-amber-300" />
                      {weatherData.coordinates.lat?.toFixed(2)}°N, {weatherData.coordinates.lon?.toFixed(2)}°E
                    </span>
                  )}
                </div>
              </div>
              <span className="bg-emerald-500/20 text-emerald-300 text-xs font-black px-3 py-1 rounded-full border border-emerald-400/30">
                ● Live
              </span>
            </div>

            <div className="flex items-center justify-between my-6 bg-white/10 p-5 rounded-2xl border border-white/10">
              <div>
                <div className="text-5xl sm:text-6xl font-black text-white">
                  {weatherData.temp}°<span className="text-2xl text-sky-200 font-bold">C</span>
                </div>
                <p className="text-sky-100 text-sm font-bold capitalize mt-1">
                  {weatherData.description || weatherData.condition}
                </p>
                {weatherData.feels_like && (
                  <p className="text-xs text-sky-300 font-semibold mt-0.5">
                    Feels like {weatherData.feels_like}°C
                  </p>
                )}
              </div>

              <div className="text-5xl sm:text-6xl animate-bounce duration-1000">
                {getWeatherIcon(weatherData.condition)}
              </div>
            </div>
          </div>

          {/* 4 Micro-Metric Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="p-2 bg-sky-400/20 text-sky-200 rounded-xl">
                <Droplets size={18} />
              </div>
              <div>
                <span className="text-[10px] text-sky-200 uppercase font-bold block">Air Moisture</span>
                <span className="text-base font-black text-white">{weatherData.humidity}%</span>
              </div>
            </div>

            <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="p-2 bg-teal-400/20 text-teal-200 rounded-xl">
                <Wind size={18} />
              </div>
              <div>
                <span className="text-[10px] text-sky-200 uppercase font-bold block">Wind Speed</span>
                <span className="text-base font-black text-white">{weatherData.windSpeed} km/h</span>
              </div>
            </div>

            <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="p-2 bg-amber-400/20 text-amber-200 rounded-xl">
                <Sunrise size={18} />
              </div>
              <div>
                <span className="text-[10px] text-sky-200 uppercase font-bold block">Sunrise</span>
                <span className="text-sm font-black text-white">{weatherData.sunrise || '05:45 AM'}</span>
              </div>
            </div>

            <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="p-2 bg-indigo-400/20 text-indigo-200 rounded-xl">
                <Gauge size={18} />
              </div>
              <div>
                <span className="text-[10px] text-sky-200 uppercase font-bold block">Air Pressure</span>
                <span className="text-sm font-black text-white">{weatherData.pressure || 1010} hPa</span>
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
                <CloudSun className="text-sky-600" size={20} /> 4-Day Agro-Weather Forecast
              </h3>
              <span className="text-xs font-bold text-slate-400">Satellite Synced</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(weatherData.forecast || []).map((f, idx) => (
                <div key={idx} className="bg-sky-50/60 p-3.5 rounded-2xl border border-sky-200 text-center hover:bg-sky-100/70 transition-all">
                  <span className="text-xs font-bold text-slate-600 block mb-1">{f.day}</span>
                  <span className="text-2xl block mb-1">{getWeatherIcon(f.condition)}</span>
                  <span className="text-base sm:text-lg font-black text-slate-900 block">{f.temp}°C</span>
                  <span className="text-[10px] text-slate-500 font-semibold truncate block mt-0.5">{f.condition}</span>
                  {f.rainProb !== undefined && (
                    <span className="text-[9px] font-bold text-sky-700 bg-sky-200/60 px-1.5 py-0.5 rounded-md inline-block mt-1">
                      💧 {f.rainProb}% Rain
                    </span>
                  )}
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