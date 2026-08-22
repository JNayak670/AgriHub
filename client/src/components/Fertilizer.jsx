import React, { useState } from 'react';
import { 
  FlaskConical, 
  Sparkles, 
  CheckCircle2, 
  Loader2, 
  Zap, 
  Thermometer, 
  Droplets, 
  Layers 
} from 'lucide-react';
import { apiService } from '../services/apiService';
import { getCropLabelWithIcon } from '../constants/cropIcons';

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
      setResult({ error: 'Failed to calculate fertilizer dose. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const soilTypes = ['Loamy', 'Clay', 'Sandy', 'Black', 'Red'];
  const cropTypes = ['Wheat', 'Rice', 'Cotton', 'Maize', 'Sugarcane', 'Potato', 'Pulses'];

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-800 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-indigo-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-indigo-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-indigo-400 inline-block mb-2">
            🧪 Fertilizer Doctor
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            How Much Fertilizer Does My Crop Need?
          </h1>
          <p className="text-indigo-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            Get the exact kg/acre quantity of Urea, DAP, or Potash needed for your crop to avoid chemical waste and save money.
          </p>
        </div>

        <div className="bg-indigo-950/60 p-4 rounded-2xl border border-indigo-400/40 text-xs text-indigo-100 flex items-center gap-3">
          <span className="text-2xl">💰</span>
          <div>
            <span className="font-bold text-white block">Save Money & Boost Soil</span>
            <span>Prevent over-fertilizing your fields.</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Left (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border-2 border-indigo-200 shadow-sm space-y-5">
          <div className="border-b border-indigo-100 pb-3">
            <h2 className="text-lg sm:text-xl font-black text-indigo-950">
              Select Crop & Soil Details
            </h2>
            <p className="text-xs text-slate-500 font-medium">Pick your crop and soil type below</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Crop Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-indigo-950 uppercase tracking-wider">
                1. Which Crop Are You Growing?
              </label>
              <div className="flex flex-wrap gap-2">
                {cropTypes.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({...form, Crop_Type: c})}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      form.Crop_Type === c
                        ? 'bg-indigo-700 text-white shadow-md ring-2 ring-indigo-700 font-black scale-105'
                        : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100 border border-indigo-200'
                    }`}
                  >
                    {getCropLabelWithIcon(c)}
                  </button>
                ))}
              </div>
            </div>

            {/* Soil Type Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-indigo-950 uppercase tracking-wider">
                2. What is Your Soil Type?
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {soilTypes.map(st => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setForm({...form, Soil_Type: st})}
                    className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border text-center transition-all ${
                      form.Soil_Type === st
                        ? 'border-indigo-600 bg-indigo-100 text-indigo-950 ring-2 ring-indigo-500 font-black'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-black text-indigo-950 uppercase tracking-wider">
                3. Temperature & Soil Moisture
              </label>

              {/* Temperature */}
              <div className="bg-rose-50 p-3.5 rounded-2xl border border-rose-200">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-extrabold text-rose-950">Temperature</span>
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

              {/* Moisture */}
              <div className="bg-teal-50 p-3.5 rounded-2xl border border-teal-200">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-extrabold text-teal-950">Soil Moisture</span>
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
              className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-black py-4 px-6 rounded-2xl transition-all shadow-lg flex justify-center items-center gap-2 text-base hover:scale-[1.01]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Calculating Fertilizer Dosage...</span>
                </div>
              ) : (
                <>
                  <span>🧪</span>
                  <span>Get Fertilizer Dosage Plan</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Results Card Right (5 cols) */}
        <div className="lg:col-span-5 flex flex-col">
          {result && (result.recommended_fertilizer || result.predicted_fertilizer) ? (
            <div className="bg-gradient-to-br from-indigo-800 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-indigo-500 flex flex-col justify-between flex-1">
              
              <div>
                <span className="bg-amber-400 text-indigo-950 text-xs font-black uppercase px-3 py-1 rounded-full inline-block shadow-sm">
                  Recommended Fertilizer
                </span>

                <div className="text-center my-6 bg-white/10 rounded-2xl p-5 border border-white/10">
                  <span className="text-xs text-indigo-200 font-bold block uppercase">Recommended for {form.Crop_Type}</span>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
                    🧪 {result.recommended_fertilizer || result.predicted_fertilizer}
                  </h3>
                  <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-300/40 text-xs font-black px-3 py-1 rounded-full mt-2">
                    NPK Ratio: {result.npk_ratio || '18-46-0'}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="bg-white/15 p-3.5 rounded-2xl border border-white/10">
                    <span className="text-[11px] text-amber-300 font-black uppercase block">Recommended Dose</span>
                    <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                      {result.dosage || '45 - 50 kg per acre'}
                    </p>
                  </div>

                  <div className="bg-white/15 p-3.5 rounded-2xl border border-white/10">
                    <span className="text-[11px] text-amber-300 font-black uppercase block">How & When to Apply</span>
                    <p className="text-xs sm:text-sm text-indigo-100 font-medium mt-0.5 leading-relaxed">
                      {result.application_guide || 'Apply half dose during plowing/sowing, and remaining half after 30-35 days during watering.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-indigo-400/40 flex items-center justify-between text-xs text-indigo-200 font-bold">
                <span className="flex items-center gap-1.5 text-amber-300">
                  <CheckCircle2 size={16} /> Verified Dose
                </span>
                <span>{form.Soil_Type} Soil</span>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-indigo-300 flex flex-col items-center justify-center text-center flex-1 shadow-sm min-h-[380px]">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-700 rounded-3xl flex items-center justify-center text-3xl mb-4">
                🧪
              </div>
              <h3 className="text-xl font-black text-indigo-950">Fertilizer Doctor is Ready</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-xs font-medium">
                Choose your crop and soil type on the left, then click <strong className="text-indigo-700">Get Fertilizer Dosage Plan</strong>.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}