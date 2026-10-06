// Source: Adapted with Google Maps Platform Code Assist
// client/src/components/WeatherDashboard.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  CloudSun, 
  Droplets, 
  Wind, 
  Sun, 
  AlertCircle, 
  AlertTriangle,
  MapPin, 
  CheckCircle2, 
  ShieldAlert, 
  Loader2,
  Compass, 
  Sunrise, 
  Sunset, 
  Gauge, 
  Sparkles,
  ExternalLink,
  Map as MapIcon,
  Layers
} from 'lucide-react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { apiService } from '../services/apiService';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedCityName } from '../constants/indianPlaces';
import GooglePlaceAutocomplete from './GooglePlaceAutocomplete';
import GoogleWeatherMap from './GoogleWeatherMap';
import { telemetry } from '../services/telemetry';

// Error Boundary to prevent weather search crashes from blanking the page
class WeatherErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.warn('WeatherDashboard ErrorBoundary caught error:', error, errorInfo);
    try {
      telemetry.trackError('WeatherDashboard ErrorBoundary', error);
    } catch (e) {}
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-300 text-center space-y-4 max-w-lg mx-auto my-8 shadow-xl">
          <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto text-3xl font-black">
            ⛅
          </div>
          <h3 className="text-xl font-black text-slate-900">Weather Station Recovered</h3>
          <p className="text-xs text-slate-600">
            A temporary map synchronization issue occurred during the search.
          </p>
          <button
            type="button"
            onClick={() => {
              try {
                sessionStorage.removeItem('agrihub_weather_city');
                sessionStorage.removeItem('agrihub_weather_lat');
                sessionStorage.removeItem('agrihub_weather_lon');
              } catch (e) {}
              this.setState({ hasError: false, error: null });
            }}
            className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-black transition-all shadow-md cursor-pointer"
          >
            Reset Weather Station
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const WeatherDashboardContent = () => {
  const { t, language } = useLanguage();
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const locationRequestIdRef = useRef(0);

  // Google Maps API Key (configured via client/.env: VITE_GOOGLE_MAPS_API_KEY)
  const googleMapsKey = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GOOGLE_MAPS_API_KEY)
    || (typeof localStorage !== 'undefined' ? localStorage.getItem('agrihub_google_maps_key') : '')
    || '';
  
  // Read saved weather location if available from prior session / language reload
  const getInitialWeather = () => {
    try {
      const savedCity = sessionStorage.getItem('agrihub_weather_city');
      const savedLat = sessionStorage.getItem('agrihub_weather_lat');
      const savedLon = sessionStorage.getItem('agrihub_weather_lon');
      const numLat = Number(savedLat);
      const numLon = Number(savedLon);

      if (savedCity && typeof savedCity === 'string' && savedCity !== '[object Object]' && !isNaN(numLat) && !isNaN(numLon) && isFinite(numLat) && isFinite(numLon)) {
        return {
          city: savedCity,
          coordinates: { lat: numLat, lon: numLon },
          state: 'India',
          country: 'IN',
          temp: 28,
          feels_like: 30,
          condition: 'Clear',
          description: 'Clear sky',
          humidity: 60,
          windSpeed: 10,
          pressure: 1010,
          sunrise: '05:30 AM',
          sunset: '06:15 PM',
          forecast: [
            { day: 'Tomorrow', temp: 29, condition: 'Clear Sky', rainProb: 10 },
            { day: 'Day 2', temp: 28, condition: 'Partly Cloudy', rainProb: 25 },
            { day: 'Day 3', temp: 30, condition: 'Sunny', rainProb: 5 },
            { day: 'Day 4', temp: 31, condition: 'Clear', rainProb: 0 }
          ]
        };
      }
    } catch (e) {}

    return {
      city: 'Kolkata',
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
    };
  };

  const [weatherData, setWeatherData] = useState(getInitialWeather);
  const [invalidLocationError, setInvalidLocationError] = useState(null);

  // Restore weather on initial load if location was saved
  useEffect(() => {
    try {
      const savedCity = sessionStorage.getItem('agrihub_weather_city');
      const savedLat = sessionStorage.getItem('agrihub_weather_lat');
      const savedLon = sessionStorage.getItem('agrihub_weather_lon');
      if (savedCity && savedLat && savedLon) {
        fetchWeather(savedCity, Number(savedLat), Number(savedLon));
      }
    } catch (e) {}
  }, []);

  const popularCities = [
    { key: 'kolkata', label: getLocalizedCityName('Kolkata', language), query: 'Kolkata', lat: 22.5726, lon: 88.3639 },
    { key: 'bardhaman', label: getLocalizedCityName('Bardhaman', language), query: 'Bardhaman', lat: 23.2324, lon: 87.8615 },
    { key: 'pune', label: getLocalizedCityName('Pune', language), query: 'Pune', lat: 18.5204, lon: 73.8567 },
    { key: 'nashik', label: getLocalizedCityName('Nashik', language), query: 'Nashik', lat: 19.9975, lon: 73.7898 },
    { key: 'nagpur', label: getLocalizedCityName('Nagpur', language), query: 'Nagpur', lat: 21.1458, lon: 79.0882 },
    { key: 'ludhiana', label: getLocalizedCityName('Ludhiana', language), query: 'Ludhiana', lat: 30.9010, lon: 75.8573 },
    { key: 'jaipur', label: getLocalizedCityName('Jaipur', language), query: 'Jaipur', lat: 26.9124, lon: 75.7873 },
    { key: 'bengaluru', label: getLocalizedCityName('Bengaluru', language), query: 'Bengaluru', lat: 12.9716, lon: 77.5946 },
    { key: 'mumbai', label: getLocalizedCityName('Mumbai', language), query: 'Mumbai', lat: 19.0760, lon: 72.8777 },
    { key: 'delhi', label: getLocalizedCityName('Delhi', language), query: 'Delhi', lat: 28.6139, lon: 77.2090 }
  ];

  const parseCoord = (val, fallback) => {
    if (val === null || val === undefined || val === '') return fallback;
    const n = Number(val);
    return (!isNaN(n) && isFinite(n)) ? n : fallback;
  };

  const fetchWeather = async (targetCity = city, targetLat = null, targetLon = null, requestId = null) => {
    const currentRequestId = requestId || ++locationRequestIdRef.current;
    const rawCityName = typeof targetCity === 'string' 
      ? targetCity.trim() 
      : (targetCity?.name || targetCity?.mainText || '');
    const cleanCityName = (rawCityName && rawCityName !== '[object Object]') ? rawCityName : (city || 'Kolkata');

    if (!cleanCityName && (targetLat === null || targetLon === null || targetLat === undefined || targetLon === undefined)) return;
    setLoading(true);
    setError(null);

    try {
      const response = await apiService.getWeather(cleanCityName, targetLat, targetLon);
      // Discard response if a newer location selection has taken place
      if (currentRequestId !== locationRequestIdRef.current) {
        return;
      }

      // Check if location was explicitly rejected or unrecognized
      if (response && response.success === false) {
        setInvalidLocationError(
          response.message || `Location "${cleanCityName}" not found. Please enter a valid place name or select from Google Maps recommendations.`
        );
        return;
      }

      if (response && response.data) {
        // Clear any previous error on success
        setInvalidLocationError(null);
        setError(null);

        const d = response.data;
        const newCity = (typeof d.city === 'string' && d.city && d.city !== '[object Object]') ? d.city : cleanCityName;
        const newLat = parseCoord(targetLat, parseCoord(d.coordinates?.lat, 22.5726));
        const newLon = parseCoord(targetLon, parseCoord(d.coordinates?.lon, 88.3639));

        try {
          sessionStorage.setItem('agrihub_weather_city', newCity);
          sessionStorage.setItem('agrihub_weather_lat', String(newLat));
          sessionStorage.setItem('agrihub_weather_lon', String(newLon));
        } catch (e) {}

        setWeatherData(prev => ({
          ...prev,
          ...d,
          city: newCity,
          condition: d.condition || prev?.condition || 'Clear',
          description: d.description || d.condition || prev?.description || 'Clear sky',
          temp: (typeof d.temp === 'number' && !isNaN(d.temp)) ? d.temp : (prev?.temp ?? 28),
          humidity: (typeof d.humidity === 'number' && !isNaN(d.humidity)) ? d.humidity : (prev?.humidity ?? 60),
          windSpeed: (typeof d.windSpeed === 'number' && !isNaN(d.windSpeed)) ? d.windSpeed : (prev?.windSpeed ?? 10),
          state: d.state || prev?.state || 'India',
          country: d.country || prev?.country || 'IN',
          coordinates: { lat: newLat, lon: newLon },
          forecast: (Array.isArray(d.forecast) && d.forecast.length > 0) ? d.forecast : (prev?.forecast || [])
        }));
      }
    } catch (err) {
      if (currentRequestId !== locationRequestIdRef.current) return;
      console.warn("Weather fetch fallback engaged:", err);
      setInvalidLocationError(`Could not find weather for "${cleanCityName}". Please enter a valid place name or use Google Maps recommendations.`);
    } finally {
      if (currentRequestId === locationRequestIdRef.current) {
        setLoading(false);
      }
    }
  };

  // Handle selection from Google Places Autocomplete
  const handlePlaceSelect = ({ name, address, lat, lon }) => {
    const reqId = ++locationRequestIdRef.current;
    setInvalidLocationError(null);
    if (typeof name === 'string' && name.trim()) {
      setCity(name.trim());
    }
    const safeCityName = typeof name === 'string' && name.trim() ? name.trim() : (city || 'Kolkata');
    fetchWeather(safeCityName, lat, lon, reqId);
  };

  // Handle click on the Google Map
  const handleMapLocationSelect = ({ name, lat, lon }) => {
    const reqId = ++locationRequestIdRef.current;
    setInvalidLocationError(null);
    if (typeof name === 'string' && name.trim()) {
      setCity(name.trim());
    }
    const safeCityName = typeof name === 'string' && name.trim() ? name.trim() : (city || 'Kolkata');
    fetchWeather(safeCityName, lat, lon, reqId);
  };

  // Weather Emoji Icon Resolver (Fail-safe against null / undefined / objects)
  const getWeatherIcon = (condition) => {
    if (!condition || typeof condition !== 'string') return '⛅';
    const c = condition.toLowerCase();
    if (c.includes('rain') || c.includes('drizzle')) return '🌧️';
    if (c.includes('thunder') || c.includes('storm')) return '⛈️';
    if (c.includes('cloud')) return '⛅';
    if (c.includes('mist') || c.includes('fog') || c.includes('haze')) return '🌫️';
    if (c.includes('snow')) return '❄️';
    return '☀️';
  };

  // Farmer Advisory generation (Fail-safe against non-numeric or null fields)
  const getAdvisory = (temp, humidity, wind, condition) => {
    const t = (typeof temp === 'number' && !isNaN(temp)) ? temp : 28;
    const h = (typeof humidity === 'number' && !isNaN(humidity)) ? humidity : 60;
    const w = (typeof wind === 'number' && !isNaN(wind)) ? wind : 10;
    const c = (typeof condition === 'string' ? condition : '').toLowerCase();

    if (c.includes('rain') || c.includes('thunder')) {
      return {
        title: "Rain Imminent - Postpone Spraying & Harvesting",
        desc: "Active rain clouds detected over the field. Do not spray fertilizers or pesticides as rain will wash chemicals away into the soil.",
        color: "bg-blue-50 border-blue-300 text-blue-950",
        icon: <Droplets className="text-blue-600" size={24} />
      };
    }
    if (w > 20) {
      return {
        title: "High Wind Alert - Do Not Spray Today",
        desc: "Wind speed is over 20 km/h. Spraying pesticides or liquid fertilizers now will cause chemical drift and wastage.",
        color: "bg-rose-50 border-rose-300 text-rose-950",
        icon: <AlertCircle className="text-rose-600" size={24} />
      };
    } else if (h > 75) {
      return {
        title: "High Air Moisture - Watch for Fungal Leaf Blight",
        desc: "Elevated air moisture promotes fungal spore germination. Check leaf undersides and ensure proper field drainage.",
        color: "bg-amber-50 border-amber-300 text-amber-950",
        icon: <ShieldAlert className="text-amber-600" size={24} />
      };
    } else if (t > 35) {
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

  const advisory = getAdvisory(weatherData?.temp, weatherData?.humidity, weatherData?.windSpeed, weatherData?.condition);
  const currentLat = parseCoord(weatherData?.coordinates?.lat, 22.5726);
  const currentLon = parseCoord(weatherData?.coordinates?.lon, 88.3639);

  // Content body
  const content = (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Hero Banner with Google Maps Integration Highlight */}
      <div translate="no" className="notranslate bg-gradient-to-r from-sky-800 via-sky-900 to-teal-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-2 border-sky-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="bg-sky-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-sky-400 inline-flex items-center gap-1.5">
              <Sparkles size={12} /> {t('weather.badge')}
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-400/30">
              {t('weather.liveBadge', 'Live Weather')}
            </span>
            <span className="bg-blue-500/20 text-blue-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-blue-400/30 inline-flex items-center gap-1">
              <MapIcon size={11} /> {t('weather.mapsSynced', 'Google Maps Synced')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t('weather.title')}
          </h1>
          <p translate="no" className="notranslate text-sky-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            {t('weather.desc')}
          </p>
        </div>

        <div className="bg-sky-950/70 p-4 rounded-2xl border border-sky-400/40 text-xs text-sky-100 flex items-center gap-3">
          <span className="text-3xl">{getWeatherIcon(weatherData.condition)}</span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white block">{t('weather.mapsCardTitle', 'Google Maps Intelligence')}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <span>{t('weather.mapsCardDesc', 'Type any place to suggest locations & load instant satellite weather.')}</span>
          </div>
        </div>
      </div>

      {/* Google Maps Search Bar and Quick City Chips */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-sky-200 shadow-sm space-y-4">
        
        <div className="flex flex-col sm:flex-row gap-3 items-stretch">
          {/* Google Place Autocomplete Input Component */}
          <div className="flex-1">
            <GooglePlaceAutocomplete 
              onPlaceSelect={handlePlaceSelect} 
              onQueryChange={(val) => {
                setCity(val);
                if (invalidLocationError) setInvalidLocationError(null);
              }}
              onInvalidPlace={(msg) => setInvalidLocationError(msg)}
              initialValue={city}
              disabled={loading}
            />
          </div>

          {/* Search Button */}
          <button 
            type="button" 
            onClick={() => {
              const rawCity = typeof city === 'string' ? city.trim() : '';
              if (!rawCity) {
                setInvalidLocationError(t('weather.emptyPlaceError', 'Please enter a valid place name or select from Google Maps recommendations.'));
                return;
              }
              setInvalidLocationError(null);
              const fallbackCity = (typeof weatherData?.city === 'string' && weatherData.city !== '[object Object]') ? weatherData.city : 'Kolkata';
              const target = rawCity || fallbackCity;
              const isSameCity = (fallbackCity || '').toLowerCase() === target.toLowerCase();
              
              const geocodeReqId = ++locationRequestIdRef.current;

              if (isSameCity) {
                fetchWeather(target, currentLat, currentLon, geocodeReqId);
                return;
              }

              // Use Google Maps Geocoder if available to pinpoint village / district GPS
              if (window.google?.maps?.Geocoder) {
                try {
                  const geocoder = new window.google.maps.Geocoder();
                  geocoder.geocode({ address: target, region: 'in' }, (results, status) => {
                    // Discard a geocoding response after a newer location selection
                    if (geocodeReqId !== locationRequestIdRef.current) {
                      return;
                    }

                    if (status === 'OK' && results && results[0]?.geometry?.location) {
                      setInvalidLocationError(null);
                      const loc = results[0].geometry.location;
                      const rawLat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
                      const rawLng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
                      const latVal = typeof rawLat === 'number' && !isNaN(rawLat) && isFinite(rawLat) ? rawLat : null;
                      const lonVal = typeof rawLng === 'number' && !isNaN(rawLng) && isFinite(rawLng) ? rawLng : null;
                      const placeName = results[0].address_components?.[0]?.long_name || target;
                      fetchWeather(placeName, latVal, lonVal, geocodeReqId);
                    } else {
                      // Try backend geocoding if Google Geocoder fails
                      fetchWeather(target, null, null, geocodeReqId);
                    }
                  });
                  return;
                } catch (e) {}
              }

              fetchWeather(target, null, null, geocodeReqId);
            }}
            disabled={loading}
            className="bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white px-7 py-3.5 rounded-2xl font-black transition-all shadow-md flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <CloudSun size={18} />}
            <span>{t('weather.searchBtn', 'Get Agro Weather')}</span>
          </button>
        </div>

        {/* Invalid Location Error Notification Banner */}
        {invalidLocationError && (
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-400 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h4 className="font-bold text-amber-950 text-sm flex items-center gap-1.5">
                  <span>{t('weather.invalidLocationTitle', 'Location Not Recognized')}</span>
                  <span className="text-[10px] bg-amber-200 text-amber-900 font-extrabold uppercase px-1.5 py-0.5 rounded-md">
                    Check Spelling
                  </span>
                </h4>
                <p className="text-amber-900 text-xs mt-0.5 font-medium">
                  {invalidLocationError}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={() => {
                  setInvalidLocationError(null);
                  const inp = document.getElementById('google-place-input');
                  if (inp) {
                    inp.focus();
                    inp.select();
                  }
                }}
                className="w-full sm:w-auto text-xs font-black bg-amber-600 hover:bg-amber-700 active:scale-95 text-white px-4 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles size={14} />
                <span>{t('weather.useRecommendation', 'Take Help of Maps Suggestions')}</span>
              </button>
            </div>
          </div>
        )}

        {/* Quick Popular Agricultural City Buttons */}
        <div translate="no" className="notranslate flex items-center gap-2 overflow-x-auto pt-1 pb-1 no-scrollbar">
          <span className="text-xs font-black text-sky-950 uppercase tracking-wider whitespace-nowrap flex items-center gap-1">
            <Compass size={12} className="text-sky-600" />
            {t('weather.popularTitle', 'Quick Farm Hubs:')}
          </span>
          {popularCities.map((c) => {
            const isCurrent = (weatherData.city || '').toLowerCase().includes(c.query.toLowerCase()) || 
                              (city || '').toLowerCase().includes(c.query.toLowerCase());
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => {
                  const reqId = ++locationRequestIdRef.current;
                  setInvalidLocationError(null);
                  setCity(c.query);
                  fetchWeather(c.query, c.lat, c.lon, reqId);
                }}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
                  isCurrent
                    ? 'bg-sky-600 text-white border-sky-600 font-black shadow-xs'
                    : 'bg-sky-50 border-sky-200 text-sky-900 hover:bg-sky-100'
                }`}
              >
                <span>📍</span>
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Weather Display & Advisory Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Live Weather Card (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-sky-700 via-sky-800 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-sky-500 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-sky-200 flex items-center gap-1">
                  <MapPin size={14} className="text-amber-300" /> Selected Google Maps Station
                </span>
                <h2 translate="no" className="notranslate text-3xl sm:text-4xl font-black mt-1 text-white tracking-tight">
                  {getLocalizedCityName(String(weatherData?.city || 'Kolkata'), language) || String(weatherData?.city || 'Kolkata')}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span translate="no" className="notranslate text-xs font-bold text-sky-200">
                    {weatherData.state}, {weatherData.country}
                  </span>
                  {weatherData.coordinates && (
                    <span translate="no" className="notranslate bg-sky-900/80 text-[10px] text-sky-200 font-mono px-2 py-0.5 rounded-full border border-sky-400/40 inline-flex items-center gap-1">
                      <Compass size={10} className="text-amber-300" />
                      {Number(currentLat).toFixed(3)}°N, {Number(currentLon).toFixed(3)}°E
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
                <div translate="no" className="notranslate text-5xl sm:text-6xl font-black text-white">
                  {weatherData.temp}°<span className="text-2xl text-sky-200 font-bold">C</span>
                </div>
                <p className="text-sky-100 text-sm font-bold capitalize mt-1">
                  {weatherData.description || weatherData.condition}
                </p>
                {weatherData.feels_like && (
                  <p translate="no" className="notranslate text-xs text-sky-300 font-semibold mt-0.5">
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

      {/* Google Map Section: Interactive Agro-Station Navigator */}
      <div className="space-y-2">
        <GoogleWeatherMap
          lat={currentLat}
          lon={currentLon}
          cityName={weatherData.city}
          temperature={weatherData.temp}
          condition={weatherData.description || weatherData.condition}
          onLocationSelect={handleMapLocationSelect}
          apiKeyPresent={Boolean(googleMapsKey && googleMapsKey.trim().length > 5)}
        />
      </div>

    </div>
  );

  // If a Google Maps API Key is active, wrap with APIProvider to load Google Maps JS SDK
  const renderedContent = (googleMapsKey && googleMapsKey.trim().length > 5) ? (
    <APIProvider 
      apiKey={googleMapsKey.trim()} 
      libraries={['places', 'marker']}
      solutionChannel="GMP_visgl_reactgooglemaps_v1"
      region="IN"
    >
      {content}
    </APIProvider>
  ) : content;

  return renderedContent;
};

const WeatherDashboard = () => (
  <WeatherErrorBoundary>
    <WeatherDashboardContent />
  </WeatherErrorBoundary>
);

export default WeatherDashboard;