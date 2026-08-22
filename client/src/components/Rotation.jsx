import React, { useState } from 'react';
import { 
  RotateCw, 
  CheckCircle2, 
  ArrowRight, 
  Loader2 
} from 'lucide-react';
import { apiService } from '../services/apiService';
import { getCropLabelWithIcon } from '../constants/cropIcons';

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
      setResult({ error: 'Failed to plan rotation. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-800 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-teal-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-teal-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-teal-400 inline-block mb-2">
            🔄 Next Crop Planner
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Which Crop Should I Plant Next?
          </h1>
          <p className="text-teal-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            Rotating crops stops soil exhaustion, breaks insect pest cycles, and naturally restores soil fertility.
          </p>
        </div>

        <div className="bg-teal-950/60 p-4 rounded-2xl border border-teal-400/40 text-xs text-teal-100 flex items-center gap-3">
          <span className="text-3xl">🌱</span>
          <div>
            <span className="font-bold text-white block">Natural Nitrogen Boost</span>
            <span>Grow pulses after grains to save on urea cost.</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Selectors Left (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border-2 border-teal-200 shadow-sm space-y-5">
          <div className="border-b border-teal-100 pb-3">
            <h2 className="text-lg sm:text-xl font-black text-teal-950">
              Select Your Current Crop
            </h2>
            <p className="text-xs text-slate-500 font-medium">What are you harvesting or currently growing?</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-2.5">
              {currentCrops.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm({ current_crop: c })}
                  className={`p-3 rounded-2xl text-xs sm:text-sm font-bold transition-all border text-center ${
                    form.current_crop === c
                      ? 'border-teal-600 bg-teal-100 text-teal-950 ring-2 ring-teal-500 font-black'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {getCropLabelWithIcon(c)}
                </button>
              ))}
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-teal-700 hover:bg-teal-800 text-white font-black py-4 px-6 rounded-2xl transition-all shadow-lg flex justify-center items-center gap-2 text-base hover:scale-[1.01]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Planning Next Crop...</span>
                </div>
              ) : (
                <>
                  <span>🔄</span>
                  <span>Find Best Next Crop</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Rotation Visual Right (7 cols) */}
        <div className="lg:col-span-7 flex flex-col">
          {result && result.recommended_next ? (
            <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-teal-200 shadow-sm space-y-4 flex-1">
              
              <div className="border-b border-teal-100 pb-4">
                <span className="text-xs font-black uppercase text-teal-800 bg-teal-100 px-3 py-1 rounded-full border border-teal-300">
                  Recommended Crop Sequence
                </span>
                
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-3 bg-teal-50/50 p-4 rounded-2xl border border-teal-200">
                  <div className="text-center sm:text-left">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block">Current Crop</span>
                    <span className="text-base sm:text-lg font-black text-slate-900">{getCropLabelWithIcon(result.current_crop)}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-teal-700 font-black text-xs">
                    <ArrowRight className="hidden sm:block" size={20} />
                    <span className="bg-teal-700 text-white px-2.5 py-1 rounded-full">Next Crop ➔</span>
                  </div>

                  <div className="text-center sm:text-right">
                    <span className="text-[10px] text-teal-800 font-bold uppercase block">Best Next Crop</span>
                    <span className="text-base sm:text-lg font-black text-teal-700">{getCropLabelWithIcon(result.recommended_next)}</span>
                  </div>
                </div>
              </div>

              {/* Benefit Box */}
              <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200">
                <span className="text-[11px] font-black text-amber-900 uppercase tracking-wider block mb-1">
                  🌾 Why This Crop is Best:
                </span>
                <p className="text-xs sm:text-sm text-amber-950 font-bold leading-relaxed">
                  {result.benefit}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase block">Yield Benefit</span>
                  <span className="text-sm font-black text-emerald-950 block mt-0.5">
                    {result.estimatedYieldBoost || '+18% Higher Yield Next Season'}
                  </span>
                </div>

                <div className="bg-teal-50 p-3.5 rounded-2xl border border-teal-200">
                  <span className="text-[10px] font-bold text-teal-800 uppercase block">Soil Benefit</span>
                  <span className="text-xs font-bold text-teal-950 block mt-0.5">
                    Naturally adds nitrogen to soil & breaks weed cycle.
                  </span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-teal-800 font-bold border-t border-slate-100">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={15} /> Recommended by Agronomy Experts
                </span>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-teal-300 flex flex-col items-center justify-center text-center flex-1 shadow-sm min-h-[360px]">
              <div className="w-16 h-16 bg-teal-100 text-teal-700 rounded-3xl flex items-center justify-center text-3xl mb-4">
                🔄
              </div>
              <h3 className="text-xl font-black text-teal-950">Next Crop Planner</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-xs font-medium">
                Select your current crop on the left, then click <strong className="text-teal-700">Find Best Next Crop</strong>.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}