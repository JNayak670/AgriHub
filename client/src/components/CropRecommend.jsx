import React, { useState } from 'react';
import { 
  Sprout, 
  Sparkles, 
  Droplets, 
  Thermometer, 
  Wind, 
  CloudRain, 
  Zap, 
  CheckCircle2, 
  Award, 
  Layers, 
  Loader2,
  Compass,
  RotateCcw
} from 'lucide-react';
import { apiService } from '../services/apiService';

export default function CropRecommend() {
  const [form, setForm] = useState({ 
    N: 75, 
    P: 45, 
    K: 42, 
    pH: 6.8, 
    Temperature: 26.0, 
    Humidity: 65.0, 
    Rainfall: 1100.0 
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const data = await apiService.recommendCrop(form);
      setResult(data);
    } catch (e) {
      setResult({ error: 'Failed to compute crop recommendation.' });
    } finally {
      setLoading(false);
    }
  };

  const applyPreset = (n, p, k, ph, temp, hum, rain) => {
    setForm({ N: n, P: p, K: k, pH: ph, Temperature: temp, Humidity: hum, Rainfall: rain });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-forest-900 via-forest-850 to-slate-950 rounded-3xl p-8 text-white shadow-xl shadow-forest-950/20 relative overflow-hidden border border-emerald-500/20">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-azure-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-500/25 text-emerald-300 text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 border border-emerald-400/30 shadow-2xs">
                <Sparkles size={14} className="text-amber-300 animate-pulse" /> Decision Tree ML Engine
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              AI Crop Recommender
            </h1>
            <p className="text-emerald-200/80 text-sm mt-1 max-w-xl font-medium">
              Input soil nutrient chemistry (N-P-K), pH, and regional agro-climate metrics to predict the highest-yielding crop for your soil.
            </p>
          </div>

          {/* Quick Presets */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15">
            <span className="text-xs font-bold text-emerald-200 block uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Zap size={14} className="text-amber-300" /> Climate Presets:
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button 
                type="button" 
                onClick={() => applyPreset(90, 45, 40, 6.5, 27, 80, 1400)}
                className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left hover:scale-[1.02]"
              >
                🌊 High Monsoon
              </button>
              <button 
                type="button" 
                onClick={() => applyPreset(110, 50, 45, 7.0, 18, 55, 400)}
                className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left hover:scale-[1.02]"
              >
                ❄️ Winter Rabi
              </button>
              <button 
                type="button" 
                onClick={() => applyPreset(40, 25, 20, 7.5, 32, 40, 350)}
                className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left hover:scale-[1.02]"
              >
                ☀️ Arid / Dryland
              </button>
              <button 
                type="button" 
                onClick={() => applyPreset(120, 60, 55, 6.2, 29, 65, 950)}
                className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left hover:scale-[1.02]"
              >
                🌾 Cash Crop Soil
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Form Inputs on Left, Visual Prediction on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Inputs (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <Layers className="text-emerald-600" size={22} /> Soil & Weather Parameters
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Adjust the values or drag the sliders to fine-tune your parameters</p>
            </div>
            <button
              onClick={() => setForm({ N: 50, P: 50, K: 50, pH: 7.0, Temperature: 25.0, Humidity: 50.0, Rainfall: 1000.0 })}
              className="text-xs font-bold text-slate-400 hover:text-emerald-600 flex items-center gap-1 transition-colors"
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Soil Nutrients (N-P-K) */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-3">
                1. Primary Soil Macronutrients (kg / ha)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Nitrogen */}
                <div className="bg-azure-50/80 p-4 rounded-2xl border border-azure-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-azure-900">Nitrogen (N)</span>
                    <span className="text-sm font-black text-azure-700">{form.N}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="160" 
                    value={form.N} 
                    onChange={(e) => setForm({...form, N: Number(e.target.value)})}
                    className="w-full accent-azure-600 cursor-pointer"
                  />
                  <span className="text-[10px] text-azure-800/80 mt-1 block font-medium">Optimal: 60 - 120</span>
                </div>

                {/* Phosphorus */}
                <div className="bg-iris-50/80 p-4 rounded-2xl border border-iris-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-iris-900">Phosphorus (P)</span>
                    <span className="text-sm font-black text-iris-700">{form.P}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="140" 
                    value={form.P} 
                    onChange={(e) => setForm({...form, P: Number(e.target.value)})}
                    className="w-full accent-iris-600 cursor-pointer"
                  />
                  <span className="text-[10px] text-iris-800/80 mt-1 block font-medium">Optimal: 35 - 75</span>
                </div>

                {/* Potassium */}
                <div className="bg-harvest-50/80 p-4 rounded-2xl border border-harvest-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-harvest-900">Potassium (K)</span>
                    <span className="text-sm font-black text-harvest-700">{form.K}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="160" 
                    value={form.K} 
                    onChange={(e) => setForm({...form, K: Number(e.target.value)})}
                    className="w-full accent-harvest-600 cursor-pointer"
                  />
                  <span className="text-[10px] text-harvest-800/80 mt-1 block font-medium">Optimal: 35 - 80</span>
                </div>

              </div>
            </div>

            {/* pH & Temperature */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-3">
                2. Soil Acidity & Ambient Temperature
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* pH */}
                <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-emerald-900">Soil pH Scale</span>
                    <span className="text-sm font-black text-emerald-700">{form.pH}</span>
                  </div>
                  <input 
                    type="range" 
                    min="3.5" 
                    max="10.0" 
                    step="0.1"
                    value={form.pH} 
                    onChange={(e) => setForm({...form, pH: Number(e.target.value)})}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                  <span className="text-[10px] text-emerald-800 font-semibold mt-1 block">
                    {form.pH < 6.0 ? 'Acidic Soil' : form.pH > 7.5 ? 'Alkaline Soil' : 'Neutral / Ideal Soil'}
                  </span>
                </div>

                {/* Temperature */}
                <div className="bg-rose-50/80 p-4 rounded-2xl border border-rose-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-rose-900">Temperature (°C)</span>
                    <span className="text-sm font-black text-rose-700">{form.Temperature}°C</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="45" 
                    step="0.5"
                    value={form.Temperature} 
                    onChange={(e) => setForm({...form, Temperature: Number(e.target.value)})}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                  <span className="text-[10px] text-rose-800/80 mt-1 block font-medium">Range: 5°C - 45°C</span>
                </div>

              </div>
            </div>

            {/* Humidity & Rainfall */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-3">
                3. Moisture & Precipitation
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Humidity */}
                <div className="bg-azure-50/80 p-4 rounded-2xl border border-azure-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-azure-900">Relative Humidity (%)</span>
                    <span className="text-sm font-black text-azure-700">{form.Humidity}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={form.Humidity} 
                    onChange={(e) => setForm({...form, Humidity: Number(e.target.value)})}
                    className="w-full accent-azure-600 cursor-pointer"
                  />
                </div>

                {/* Rainfall */}
                <div className="bg-indigo-50/80 p-4 rounded-2xl border border-indigo-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-indigo-900">Annual Rainfall (mm)</span>
                    <span className="text-sm font-black text-indigo-700">{form.Rainfall} mm</span>
                  </div>
                  <input 
                    type="range" 
                    min="200" 
                    max="2500" 
                    step="50"
                    value={form.Rainfall} 
                    onChange={(e) => setForm({...form, Rainfall: Number(e.target.value)})}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>

              </div>
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:to-teal-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-emerald-600/25 flex justify-center items-center gap-2 text-base hover:scale-[1.01] active:scale-[0.99]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Computing Multi-Variate ML Model...</span>
                </div>
              ) : (
                <>
                  <Sparkles size={20} className="text-amber-300" />
                  Predict Optimal Crop Selection
                </>
              )}
            </button>

          </form>
        </div>

        {/* Prediction Results Display (5 cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          
          {result && result.predicted_crop ? (
            <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-forest-900 text-white rounded-3xl p-8 shadow-xl shadow-emerald-950/20 border border-emerald-400/30 flex flex-col justify-between flex-1 animate-in zoom-in-95 duration-300">
              
              <div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase tracking-widest text-emerald-200 flex items-center gap-1.5">
                    <Award size={16} className="text-amber-300" /> AI Recommendation
                  </span>
                  <span className="bg-white/20 text-white text-xs font-black px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                    High Confidence
                  </span>
                </div>

                <div className="text-center my-8">
                  <span className="text-6xl block mb-2 filter drop-shadow-md animate-bounce">🌱</span>
                  <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white drop-shadow-sm">
                    {result.predicted_crop}
                  </h2>
                  <p className="text-emerald-200 text-xs mt-2 font-medium">
                    Highest biological match for your specified soil & climate conditions
                  </p>
                </div>

                {/* Profiles badges */}
                <div className="space-y-3 mt-6">
                  <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
                    <div className="p-2 bg-emerald-400/20 rounded-xl text-emerald-300">
                      <Layers size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-200 uppercase font-bold block">Soil Composition</span>
                      <span className="text-sm font-black text-white">{result.condensed_profiles?.soil_profile || 'Balanced Soil'}</span>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
                    <div className="p-2 bg-amber-400/20 rounded-xl text-amber-300">
                      <Thermometer size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-200 uppercase font-bold block">Agro-Climate Zone</span>
                      <span className="text-sm font-black text-white">{result.condensed_profiles?.climate_condition || 'Optimal Climate'}</span>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
                    <div className="p-2 bg-sky-400/20 rounded-xl text-sky-300">
                      <CloudRain size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-200 uppercase font-bold block">Hydrological Status</span>
                      <span className="text-sm font-black text-white">{result.condensed_profiles?.water_availability || 'Moderate Rainfall'}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/20 flex items-center justify-between text-xs text-emerald-200 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-emerald-300" /> Ready for Field Planning
                </span>
                <span className="text-white/80">AgriHub ML v2.4</span>
              </div>

            </div>
          ) : (
            <div className="bg-gradient-to-br from-slate-900 via-forest-950 to-slate-950 rounded-3xl p-8 text-white border border-slate-700/50 flex flex-col items-center justify-center text-center flex-1 shadow-lg min-h-[400px]">
              <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/30 rounded-3xl flex items-center justify-center text-emerald-400 mb-6 shadow-inner">
                <Sprout size={40} className="animate-pulse" />
              </div>
              <h3 className="text-2xl font-black">Awaiting Analysis Parameters</h3>
              <p className="text-slate-400 text-sm mt-2 max-w-xs">
                Adjust the N-P-K nutrients, pH, temperature, and rainfall sliders on the left, then click <strong className="text-emerald-400">Predict Optimal Crop</strong>.
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}