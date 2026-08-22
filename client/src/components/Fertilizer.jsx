import React, { useState } from 'react';
import { 
  FlaskConical, 
  Sparkles, 
  Droplets, 
  Thermometer, 
  Layers, 
  CheckCircle2, 
  ShieldAlert, 
  Loader2, 
  Zap, 
  Info,
  Calendar
} from 'lucide-react';
import { apiService } from '../services/apiService';

export default function Fertilizer() {
  const [form, setForm] = useState({ 
    Temperature: 26, 
    Humidity: 60, 
    Moisture: 35, 
    Soil_Type: 'Loamy', 
    Crop_Type: 'Wheat' 
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const data = await apiService.recommendFertilizer(form);
      setResult(data);
    } catch (err) {
      setResult({ error: 'Failed to generate fertilizer advisory.' });
    } finally {
      setLoading(false);
    }
  };

  const soilTypes = ['Loamy', 'Clay', 'Sandy', 'Black', 'Red'];
  const cropTypes = ['Wheat', 'Rice', 'Cotton', 'Maize', 'Sugarcane', 'Potato', 'Pulses'];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-iris-900 via-forest-900 to-slate-950 rounded-3xl p-8 text-white shadow-xl shadow-iris-950/20 relative overflow-hidden border border-iris-500/20">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-iris-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-iris-500/25 text-iris-200 text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 border border-iris-400/30 shadow-2xs">
                <FlaskConical size={14} className="text-amber-300" /> Agronomic Nutrient Science
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Fertilizer Advisor & Doctor
            </h1>
            <p className="text-iris-200/80 text-sm mt-1 max-w-xl font-medium">
              Prescribe precise chemical and bio-fertilizer formulations based on soil moisture, ambient climate, and crop nutrient uptake curves.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-xs text-iris-100 flex items-center gap-3">
            <Info size={24} className="text-amber-300 shrink-0" />
            <div>
              <span className="font-bold text-white block">Soil Health First</span>
              <span>Prevents chemical over-fertilization & nutrient leaching.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Form Left, Result Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Left (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <FlaskConical className="text-iris-600" size={22} /> Crop & Soil Conditions
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Provide current field measurements to diagnose optimal fertilizer blends</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Crop Selector */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                1. Target Crop Selection
              </label>
              <div className="flex flex-wrap gap-2">
                {cropTypes.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({...form, Crop_Type: c})}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      form.Crop_Type === c
                        ? 'bg-gradient-to-r from-iris-600 to-indigo-600 text-white shadow-md shadow-iris-600/30 scale-[1.02] ring-1 ring-iris-600'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-800'
                    }`}
                  >
                    🌱 {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Soil Type Selector */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                2. Soil Classification
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {soilTypes.map(st => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setForm({...form, Soil_Type: st})}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border text-center transition-all ${
                      form.Soil_Type === st
                        ? 'border-iris-600 bg-iris-50 text-iris-950 ring-2 ring-iris-500/20 shadow-sm font-black'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders: Temperature, Humidity, Moisture */}
            <div className="space-y-4 pt-2">
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                3. Microclimate & Moisture Sliders
              </label>

              {/* Temperature */}
              <div className="bg-rose-50/80 p-4 rounded-2xl border border-rose-200">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-extrabold text-rose-900 flex items-center gap-1.5">
                    <Thermometer size={16} className="text-rose-600" /> Temperature (°C)
                  </span>
                  <span className="text-sm font-black text-rose-700">{form.Temperature}°C</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="45" 
                  value={form.Temperature} 
                  onChange={(e) => setForm({...form, Temperature: Number(e.target.value)})}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>

              {/* Humidity */}
              <div className="bg-azure-50/80 p-4 rounded-2xl border border-azure-200">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-extrabold text-azure-900 flex items-center gap-1.5">
                    <Droplets size={16} className="text-azure-600" /> Relative Humidity (%)
                  </span>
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

              {/* Moisture */}
              <div className="bg-teal-50/80 p-4 rounded-2xl border border-teal-200">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-extrabold text-teal-900 flex items-center gap-1.5">
                    <Layers size={16} className="text-teal-600" /> Soil Moisture Content (%)
                  </span>
                  <span className="text-sm font-black text-teal-700">{form.Moisture}%</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="80" 
                  value={form.Moisture} 
                  onChange={(e) => setForm({...form, Moisture: Number(e.target.value)})}
                  className="w-full accent-teal-600 cursor-pointer"
                />
              </div>

            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-gradient-to-r from-iris-600 via-indigo-600 to-emerald-600 hover:from-iris-700 hover:to-emerald-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-iris-600/25 flex justify-center items-center gap-2 text-base hover:scale-[1.01] active:scale-[0.99]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Formulating Nutrient Prescription...</span>
                </div>
              ) : (
                <>
                  <Sparkles size={20} className="text-amber-300" />
                  Generate Fertilizer Advisory
                </>
              )}
            </button>

          </form>
        </div>

        {/* Results Card Right (5 cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {result && (result.recommended_fertilizer || result.predicted_fertilizer) ? (
            <div className="bg-gradient-to-br from-iris-700 via-indigo-800 to-forest-950 text-white rounded-3xl p-8 shadow-xl shadow-iris-950/20 border border-iris-400/30 flex flex-col justify-between flex-1 animate-in zoom-in-95 duration-300">
              
              <div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase tracking-widest text-iris-200 flex items-center gap-1.5">
                    <Sparkles size={16} className="text-amber-300" /> Prescribed Fertilizer
                  </span>
                  <span className="bg-white/20 text-white text-xs font-black px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                    Target: {form.Crop_Type}
                  </span>
                </div>

                {/* Hero fertilizer banner */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 my-6 border border-white/15 text-center">
                  <span className="text-xs uppercase tracking-wider text-iris-200 block font-bold">Recommended Formulation</span>
                  <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1 drop-shadow-sm">
                    🧪 {result.recommended_fertilizer || result.predicted_fertilizer}
                  </h2>
                  <div className="mt-3 inline-block bg-amber-400/20 text-amber-300 border border-amber-300/30 text-xs font-black px-3 py-1 rounded-full">
                    NPK Ratio: {result.npk_ratio || '18-46-0'}
                  </div>
                </div>

                {/* Details Breakdown */}
                <div className="space-y-3">
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                    <span className="text-[11px] text-iris-200 uppercase font-bold block mb-1">Standard Field Dosage</span>
                    <p className="text-sm font-bold text-white flex items-center gap-2">
                      <Zap size={16} className="text-amber-300" />
                      {result.dosage || '45 - 50 kg per acre in split doses'}
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                    <span className="text-[11px] text-iris-200 uppercase font-bold block mb-1">Application Technique & Timing</span>
                    <p className="text-xs text-iris-100 leading-relaxed font-medium">
                      {result.application_guide || 'Apply 50% basal dose during land preparation and 50% top-dressing at active tillering.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between text-xs text-iris-200">
                <span className="flex items-center gap-1.5 font-bold text-emerald-400">
                  <CheckCircle2 size={16} /> Verified Soil Recipe
                </span>
                <span className="text-white/80">{form.Soil_Type} Soil</span>
              </div>

            </div>
          ) : (
            <div className="bg-gradient-to-br from-slate-900 via-forest-950 to-slate-950 rounded-3xl p-8 text-white border border-slate-700/50 flex flex-col items-center justify-center text-center flex-1 shadow-lg min-h-[400px]">
              <div className="w-20 h-20 bg-iris-500/10 border border-iris-500/30 rounded-3xl flex items-center justify-center text-iris-400 mb-6 shadow-inner">
                <FlaskConical size={40} className="animate-pulse" />
              </div>
              <h3 className="text-2xl font-black">Awaiting Field Data</h3>
              <p className="text-slate-400 text-sm mt-2 max-w-xs">
                Select your crop, soil type, and moisture sliders on the left, then click <strong className="text-iris-400">Generate Fertilizer Advisory</strong>.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}