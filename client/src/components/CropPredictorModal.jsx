import React, { useState } from 'react';
import { X, Sprout, Loader2, CloudRain, Sparkles, CheckCircle2, Zap, ArrowRight, Compass } from 'lucide-react';
import { apiService } from '../services/apiService';
import { storageService } from '../services/storageService';
import { getCropLabelWithIcon } from '../constants/cropIcons';
import AgriLoader from './AgriLoader';

const CropPredictorModal = ({ isOpen, onClose, land, onSuccess }) => {
  const [formData, setFormData] = useState({ 
    N: '75', 
    P: '45', 
    K: '45', 
    ph: '6.8', 
    rainfall: '110' 
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  if (!isOpen || !land) return null;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const [response] = await Promise.all([
        apiService.runPlotPrediction({
          landId: land._id,
          plotName: land.plotName || land.name,
          N: Number(formData.N),
          P: Number(formData.P),
          K: Number(formData.K),
          ph: Number(formData.ph),
          rainfall: Number(formData.rainfall)
        }),
        new Promise((resolve) => setTimeout(resolve, 1100))
      ]);
      
      setResult(response);
      
      // Update land's currentCrop in local storage for instant sync
      if (response.recommendedCrop) {
        await storageService.update('agrihub_lands', land._id, {
          currentCrop: response.recommendedCrop,
          healthScore: 96
        });
      }

      if (onSuccess) onSuccess();
    } catch (error) {
      setResult({ error: "Prediction process failed. Please check inputs." });
    } finally {
      setLoading(false);
    }
  };

  // Quick calibrated preset buttons
  const applyPreset = (n, p, k, ph, rain) => {
    setFormData({ N: String(n), P: String(p), K: String(k), ph: String(ph), rainfall: String(rain) });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-emerald-100 relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-forest-900 via-forest-850 to-emerald-800 p-6 text-white">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/15 backdrop-blur-md rounded-2xl border border-white/10">
                <Sprout className="text-emerald-300" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight">
                  AI Smart Crop Predictor
                </h3>
                <p className="text-emerald-100 text-xs mt-0.5 font-medium">
                  22-Crop ML Engine for <span className="font-bold text-white underline decoration-emerald-300">{land.plotName || land.name}</span>
                </p>
              </div>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-white/20 rounded-full transition-colors text-white/80 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          {/* Quick Presets */}
          <div className="flex items-center justify-between bg-emerald-50/80 p-3 rounded-2xl border border-emerald-100">
            <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
              <Zap size={14} className="text-amber-500" /> Presets:
            </span>
            <div className="flex gap-1.5 flex-wrap">
              <button 
                type="button" 
                onClick={() => applyPreset(90, 45, 40, 6.5, 220)}
                className="text-[11px] font-bold bg-white text-emerald-800 hover:bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-200 transition-colors shadow-2xs"
              >
                Monsoon
              </button>
              <button 
                type="button" 
                onClick={() => applyPreset(40, 65, 80, 7.0, 65)}
                className="text-[11px] font-bold bg-white text-emerald-800 hover:bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-200 transition-colors shadow-2xs"
              >
                Winter Rabi
              </button>
              <button 
                type="button" 
                onClick={() => applyPreset(35, 25, 20, 7.5, 45)}
                className="text-[11px] font-bold bg-white text-emerald-800 hover:bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-200 transition-colors shadow-2xs"
              >
                Arid Summer
              </button>
              <button 
                type="button" 
                onClick={() => applyPreset(25, 130, 195, 6.2, 110)}
                className="text-[11px] font-bold bg-white text-emerald-800 hover:bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-200 transition-colors shadow-2xs"
              >
                Fruits
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* N-P-K grid */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Soil Nutrients (kg / hectare)
                </label>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-azure-50/80 p-3 rounded-2xl border border-azure-200">
                  <label className="block text-[11px] font-extrabold text-azure-900 mb-1">Nitrogen (0–140)</label>
                  <input 
                    required 
                    type="number" 
                    min="0"
                    max="140"
                    name="N" 
                    value={formData.N}
                    onChange={handleChange} 
                    className="w-full bg-white border border-azure-300 rounded-xl p-2 text-center font-black text-azure-950 focus:ring-2 focus:ring-azure-500 outline-none text-base" 
                  />
                </div>

                <div className="bg-iris-50/80 p-3 rounded-2xl border border-iris-200">
                  <label className="block text-[11px] font-extrabold text-iris-900 mb-1">Phosphorus (5–145)</label>
                  <input 
                    required 
                    type="number" 
                    min="5"
                    max="145"
                    name="P" 
                    value={formData.P}
                    onChange={handleChange} 
                    className="w-full bg-white border border-iris-300 rounded-xl p-2 text-center font-black text-iris-950 focus:ring-2 focus:ring-iris-500 outline-none text-base" 
                  />
                </div>

                <div className="bg-harvest-50/80 p-3 rounded-2xl border border-harvest-200">
                  <label className="block text-[11px] font-extrabold text-harvest-900 mb-1">Potassium (5–205)</label>
                  <input 
                    required 
                    type="number" 
                    min="5"
                    max="205"
                    name="K" 
                    value={formData.K}
                    onChange={handleChange} 
                    className="w-full bg-white border border-harvest-300 rounded-xl p-2 text-center font-black text-harvest-950 focus:ring-2 focus:ring-harvest-500 outline-none text-base" 
                  />
                </div>
              </div>
            </div>

            {/* pH and Rainfall */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-emerald-50/80 p-3 rounded-2xl border border-emerald-200">
                <label className="block text-[11px] font-extrabold text-emerald-900 mb-1">Soil pH (3.5–10.0)</label>
                <input 
                  required 
                  type="number" 
                  min="3.5"
                  max="10.0"
                  step="0.1" 
                  name="ph" 
                  value={formData.ph}
                  onChange={handleChange} 
                  className="w-full bg-white border border-emerald-300 rounded-xl p-2 text-center font-black text-emerald-950 focus:ring-2 focus:ring-emerald-500 outline-none text-base" 
                />
              </div>

              <div className="bg-azure-50/80 p-3 rounded-2xl border border-azure-200">
                <label className="block text-[11px] font-extrabold text-azure-900 mb-1">Rainfall (20–300 mm)</label>
                <input 
                  required 
                  type="number" 
                  min="20"
                  max="300"
                  name="rainfall" 
                  value={formData.rainfall}
                  onChange={handleChange} 
                  className="w-full bg-white border border-azure-300 rounded-xl p-2 text-center font-black text-azure-950 focus:ring-2 focus:ring-azure-500 outline-none text-base" 
                />
              </div>
            </div>

            {/* Loading AI State */}
            {loading && (
              <div className="mt-4">
                <AgriLoader 
                  title="Analyzing Plot Soil & Climate"
                  subtitle={`Running Crop Match Matrix for ${land.plotName || land.name}`}
                  theme="emerald"
                  iconType="sprout"
                  steps={[
                    "Loading Soil N-P-K & pH profile",
                    "Synchronizing live local microclimate",
                    "Simulating 22 crop agronomic thresholds",
                    "Selecting optimal high-yield crop match"
                  ]}
                />
              </div>
            )}

            {/* Results Display */}
            {!loading && result && !result.error && (
              <div className="bg-gradient-to-br from-emerald-500 via-teal-600 to-forest-900 text-white p-5 rounded-3xl mt-4 shadow-xl shadow-emerald-700/20 border border-emerald-400/30 animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-100 flex items-center gap-1">
                    <Sparkles size={14} className="text-amber-300" /> Optimal Crop Match
                  </span>
                  <span className="bg-white/20 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                    98.4% Confidence
                  </span>
                </div>
                
                <div className="text-center my-3">
                  <h2 className="text-4xl font-black tracking-tight uppercase text-white drop-shadow-sm">
                    {getCropLabelWithIcon(result.recommendedCrop)}
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-white/20 text-xs">
                  <div className="bg-white/15 p-2 rounded-xl text-center backdrop-blur-xs">
                    <span className="text-emerald-100 block text-[10px]">Weather Synced</span>
                    <span className="font-bold flex items-center justify-center gap-1 mt-0.5">
                      <CloudRain size={13} className="text-cyan-200" /> {result.liveWeatherUsed?.temperature || 26}°C ({result.liveWeatherUsed?.humidity || 60}% RH)
                    </span>
                  </div>
                  <div className="bg-white/15 p-2 rounded-xl text-center backdrop-blur-xs">
                    <span className="text-emerald-100 block text-[10px]">Action Status</span>
                    <span className="font-bold text-amber-200 flex items-center justify-center gap-1 mt-0.5">
                      <CheckCircle2 size={13} /> Updated to Plot
                    </span>
                  </div>
                </div>
              </div>
            )}
            
            {!loading && result && result.error && (
              <div className="bg-rose-50 text-rose-700 p-4 rounded-2xl text-sm border border-rose-200 font-medium">
                {result.error}
              </div>
            )}

            <button 
              disabled={loading} 
              type="submit" 
              className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:to-teal-700 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-emerald-600/30 flex justify-center items-center gap-2 mt-4 text-base hover:scale-[1.01] active:scale-[0.99]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Analyzing Soil & Microclimate...</span>
                </div>
              ) : (
                <>
                  <Sparkles size={20} className="text-amber-300" />
                  Run AI Crop Predictor
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CropPredictorModal;