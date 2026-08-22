import React, { useState } from 'react';
import { 
  TrendingUp, 
  IndianRupee, 
  MapPin, 
  Calendar, 
  Wheat, 
  Sparkles, 
  CheckCircle2, 
  BarChart3, 
  Loader2, 
  Award, 
  Zap, 
  Scale
} from 'lucide-react';
import { apiService } from '../services/apiService';

export default function Yield() {
  const [form, setForm] = useState({ 
    state_name: 'West Bengal', 
    season: 'Kharif', 
    crop_type: 'Rice', 
    area: 2.5 
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const states = [
    'West Bengal', 'Punjab', 'Maharashtra', 'Uttar Pradesh', 
    'Gujarat', 'Karnataka', 'Tamil Nadu', 'Madhya Pradesh', 'Rajasthan'
  ];
  const seasons = ['Kharif (Monsoon)', 'Rabi (Winter)', 'Zaid (Summer)', 'Whole Year'];
  const crops = ['Rice', 'Wheat', 'Maize', 'Cotton', 'Sugarcane', 'Potato', 'Mustard', 'Soybean'];

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const data = await apiService.calculateYield(form);
      setResult(data);
    } catch (err) {
      setResult({ error: 'Failed to calculate yield estimation.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-harvest-900 via-forest-900 to-slate-950 rounded-3xl p-8 text-white shadow-xl shadow-harvest-950/20 relative overflow-hidden border border-harvest-500/20">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-harvest-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-harvest-500/25 text-harvest-300 text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 border border-harvest-400/30 shadow-2xs">
                <TrendingUp size={14} className="text-harvest-400" /> Production & Revenue Forecast
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Crop Yield & Revenue Estimator
            </h1>
            <p className="text-harvest-200/80 text-sm mt-1 max-w-xl font-medium">
              Forecast total harvest tonnage, quintal conversion, and estimated gross mandi market revenue calculated using official Minimum Support Price (MSP) benchmarks.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-xs text-harvest-100 flex items-center gap-3">
            <Scale size={26} className="text-harvest-300 shrink-0" />
            <div>
              <span className="font-bold text-white block">MSP Grounded</span>
              <span>Direct calculation against live market support rates.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Form Left, Results Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Left (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Wheat className="text-harvest-600" size={22} /> Production Parameters
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Select state jurisdiction, season, target crop, and cultivation area</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Target Crop */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                1. Target Crop
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {crops.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({...form, crop_type: c})}
                    className={`p-3 rounded-xl text-xs font-bold transition-all border text-center ${
                      form.crop_type === c
                        ? 'border-harvest-600 bg-harvest-50 text-harvest-950 ring-2 ring-harvest-500/20 shadow-sm font-black'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    🌾 {c}
                  </button>
                ))}
              </div>
            </div>

            {/* State & Season */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  State / Jurisdiction
                </label>
                <select
                  value={form.state_name}
                  onChange={(e) => setForm({...form, state_name: e.target.value})}
                  className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/80 text-slate-800 font-bold text-sm focus:ring-2 focus:ring-harvest-500 focus:bg-white outline-none transition-all"
                >
                  {states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  Cropping Season
                </label>
                <select
                  value={form.season}
                  onChange={(e) => setForm({...form, season: e.target.value})}
                  className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/80 text-slate-800 font-bold text-sm focus:ring-2 focus:ring-harvest-500 focus:bg-white outline-none transition-all"
                >
                  {seasons.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Cultivation Area */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-black text-slate-700 uppercase tracking-wider">
                  Cultivation Area (Hectares)
                </label>
                <span className="text-sm font-black text-harvest-800 bg-harvest-50 px-2.5 py-0.5 rounded-lg border border-harvest-200 shadow-2xs">
                  {form.area} Hectares (~{(form.area * 2.471).toFixed(1)} Acres)
                </span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="25.0" 
                step="0.5"
                value={form.area} 
                onChange={(e) => setForm({...form, area: Number(e.target.value)})}
                className="w-full accent-harvest-600 cursor-pointer"
              />
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-gradient-to-r from-harvest-600 via-amber-600 to-emerald-600 hover:from-harvest-700 hover:to-emerald-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-harvest-600/25 flex justify-center items-center gap-2 text-base hover:scale-[1.01] active:scale-[0.99]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Computing Production & Revenue...</span>
                </div>
              ) : (
                <>
                  <Sparkles size={20} className="text-amber-200" />
                  Calculate Estimated Harvest & Revenue
                </>
              )}
            </button>

          </form>
        </div>

        {/* Results Card Right (5 cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {result && result.total_yield ? (
            <div className="bg-gradient-to-br from-harvest-700 via-amber-800 to-forest-950 text-white rounded-3xl p-8 shadow-xl shadow-harvest-950/20 border border-harvest-400/30 flex flex-col justify-between flex-1 animate-in zoom-in-95 duration-300">
              
              <div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase tracking-widest text-harvest-100 flex items-center gap-1.5">
                    <Award size={16} className="text-harvest-200" /> Yield Forecast
                  </span>
                  <span className="bg-white/20 text-white text-xs font-black px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                    {result.productivity_tier || 'High Productivity'}
                  </span>
                </div>

                {/* Hero Total Production */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 my-6 border border-white/15 text-center">
                  <span className="text-xs uppercase tracking-wider text-harvest-200 block font-bold">Estimated Total Production</span>
                  <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mt-1 drop-shadow-sm">
                    {result.total_yield}
                  </h2>
                  <p className="text-harvest-100 text-xs mt-1 font-medium">
                    Equivalent to <strong className="text-white font-black">{result.total_quintals || 25} Quintals</strong> harvest
                  </p>
                </div>

                {/* Financial and Productivity metrics */}
                <div className="space-y-3">
                  
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-harvest-200 uppercase font-bold block">Avg. Productivity</span>
                      <span className="text-base font-black text-white">{result.yield_per_hectare}</span>
                    </div>
                    <div className="p-2.5 bg-harvest-400/20 rounded-xl text-harvest-300">
                      <BarChart3 size={20} />
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-harvest-200 uppercase font-bold block">Estimated Gross Mandi Revenue</span>
                      <span className="text-xl font-black text-emerald-300 flex items-center">
                        ₹{(result.estimated_market_value || 125000).toLocaleString()}
                      </span>
                    </div>
                    <div className="p-2.5 bg-emerald-400/20 rounded-xl text-emerald-300">
                      <IndianRupee size={20} />
                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between text-xs text-harvest-200">
                <span className="flex items-center gap-1.5 font-bold text-emerald-300">
                  <CheckCircle2 size={16} /> Grounded in {form.state_name} Averages
                </span>
                <span className="text-white/80">{form.season} Season</span>
              </div>

            </div>
          ) : (
            <div className="bg-gradient-to-br from-slate-900 via-forest-950 to-slate-950 rounded-3xl p-8 text-white border border-slate-700/50 flex flex-col items-center justify-center text-center flex-1 shadow-lg min-h-[400px]">
              <div className="w-20 h-20 bg-harvest-500/10 border border-harvest-500/30 rounded-3xl flex items-center justify-center text-harvest-400 mb-6 shadow-inner">
                <Wheat size={40} className="animate-pulse" />
              </div>
              <h3 className="text-2xl font-black">Awaiting Yield Parameters</h3>
              <p className="text-slate-400 text-sm mt-2 max-w-xs">
                Select state, target crop, and cultivation acreage on the left, then click <strong className="text-harvest-400">Calculate Estimated Harvest & Revenue</strong>.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}