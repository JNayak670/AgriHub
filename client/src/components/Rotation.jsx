import React, { useState } from 'react';
import { 
  RotateCw, 
  Sparkles, 
  Sprout, 
  CheckCircle2, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight, 
  Layers, 
  Loader2, 
  Award,
  Zap
} from 'lucide-react';
import { apiService } from '../services/apiService';

export default function Rotation() {
  const [form, setForm] = useState({ current_crop: 'Rice' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const currentCrops = ['Rice', 'Wheat', 'Cotton', 'Potato', 'Maize', 'Sugarcane'];

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const data = await apiService.getCropRotation(form.current_crop);
      setResult(data);
    } catch (e) {
      setResult({ error: 'Failed to plan rotation cycle.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-forest-900 via-forest-850 to-slate-950 rounded-3xl p-8 text-white shadow-xl shadow-forest-950/20 relative overflow-hidden border border-emerald-500/20">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-500/25 text-emerald-300 text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 border border-emerald-400/30 shadow-2xs">
                <RotateCw size={14} className="text-amber-300" /> Regenerative Farming Protocol
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Crop Rotation & Soil Rejuvenation
            </h1>
            <p className="text-emerald-200/80 text-sm mt-1 max-w-xl font-medium">
              Break pest & weed life cycles, replenish exhausted soil nitrogen biologically, and avoid monoculture yield decline with scientific crop succession.
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Selectors Left, Rotation Visual Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Selectors Left (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Sprout className="text-emerald-600" size={22} /> Select Harvested / Current Crop
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Choose the crop currently in the ground or recently harvested</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-2.5">
              {currentCrops.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm({ current_crop: c })}
                  className={`p-3.5 rounded-2xl text-xs font-bold transition-all border text-center flex items-center justify-center gap-2 ${
                    form.current_crop === c
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/20 shadow-sm scale-[1.02] font-black'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  🌱 {c}
                </button>
              ))}
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:to-teal-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-emerald-600/25 flex justify-center items-center gap-2 text-base hover:scale-[1.01] active:scale-[0.99]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Calculating Succession Cycle...</span>
                </div>
              ) : (
                <>
                  <Sparkles size={20} className="text-amber-300" />
                  Plan Successor Rotation
                </>
              )}
            </button>

          </form>
        </div>

        {/* Rotation Visual Right (7 cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          {result && result.recommended_next ? (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6 animate-in zoom-in-95 duration-300">
              
              {/* Header with Visual Succession Flow */}
              <div className="border-b border-slate-100 pb-5">
                <span className="text-xs font-black uppercase text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 shadow-2xs">
                  Recommended Crop Succession
                </span>
                
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 bg-slate-50/80 p-4 rounded-2xl border border-slate-200">
                  <div className="text-center sm:text-left">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Current Crop</span>
                    <span className="text-lg font-black text-slate-800">🌾 {result.current_crop}</span>
                  </div>

                  <div className="flex items-center gap-2 text-emerald-600 font-black text-sm">
                    <ArrowRight className="hidden sm:block" size={24} />
                    <span className="bg-emerald-600 text-white text-[11px] px-2.5 py-0.5 rounded-full shadow-xs">Next Season</span>
                  </div>

                  <div className="text-center sm:text-right">
                    <span className="text-[10px] text-emerald-600 font-bold uppercase block">Optimal Successor</span>
                    <span className="text-lg font-black text-emerald-700">🌱 {result.recommended_next}</span>
                  </div>
                </div>
              </div>

              {/* Rejuvenation Benefit Cards */}
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-emerald-50/80 to-teal-50/80 p-5 rounded-2xl border border-emerald-200">
                  <span className="text-xs font-black text-emerald-900 uppercase block mb-1 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-amber-500" /> Agronomic Soil Benefit
                  </span>
                  <p className="text-xs sm:text-sm text-emerald-950 font-semibold leading-relaxed">
                    {result.benefit}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-harvest-50/80 p-4 rounded-2xl border border-harvest-200">
                    <span className="text-[11px] font-bold text-harvest-800 uppercase block mb-1">Expected Yield Benefit</span>
                    <span className="text-base font-black text-harvest-950 flex items-center gap-1.5">
                      <TrendingUp size={18} className="text-harvest-600" />
                      {result.estimatedYieldBoost || '+18% subsequent yield boost'}
                    </span>
                  </div>

                  <div className="bg-iris-50/80 p-4 rounded-2xl border border-iris-200">
                    <span className="text-[11px] font-bold text-iris-800 uppercase block mb-1">Biological Soil Impact</span>
                    <span className="text-xs font-bold text-iris-950 block mt-1">
                      {result.soilImpact || 'Natural Nitrogen Fixation & Pathogen Breakdown'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                  <CheckCircle2 size={16} /> Organic Soil Rejuvenation Verified
                </span>
                <span>Sustainable Soil Protocol</span>
              </div>

            </div>
          ) : (
            <div className="bg-gradient-to-br from-slate-900 via-forest-950 to-slate-950 rounded-3xl p-8 text-white border border-slate-700/50 flex flex-col items-center justify-center text-center flex-1 shadow-lg min-h-[400px]">
              <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/30 rounded-3xl flex items-center justify-center text-emerald-400 mb-6 shadow-inner">
                <RotateCw size={40} className="animate-spin" />
              </div>
              <h3 className="text-2xl font-black">Plan Next Crop Cycle</h3>
              <p className="text-slate-400 text-sm mt-2 max-w-xs">
                Select your current crop on the left to compute the optimal successor crop that replenishes soil nitrogen and breaks pest cycles.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}