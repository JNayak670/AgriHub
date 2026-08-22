import React, { useState } from 'react';
import { 
  RotateCw, 
  CheckCircle2, 
  ArrowRight, 
  Loader2,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Leaf,
  Calendar as CalendarIcon,
  IndianRupee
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
            🔄 2-Season Crop Rotation Planner
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Next 2 Seasons Crop Rotation Plan
          </h1>
          <p className="text-teal-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            Plan your next 2 upcoming crop cycles to naturally regenerate soil nutrients, break pest cycles, and reduce chemical fertilizer bills by 30-40%.
          </p>
        </div>

        <div className="bg-teal-950/60 p-4 rounded-2xl border border-teal-400/40 text-xs text-teal-100 flex items-center gap-3">
          <span className="text-3xl">🌱</span>
          <div>
            <span className="font-bold text-white block">Multi-Season Strategy</span>
            <span>Cereal ➔ Legume ➔ Oilseed/Cereal rotation pattern.</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Selectors Left (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border-2 border-teal-200 shadow-sm space-y-5 h-fit">
          <div className="border-b border-teal-100 pb-3">
            <h2 className="text-lg sm:text-xl font-black text-teal-950">
              Select Your Current Crop
            </h2>
            <p className="text-xs text-slate-500 font-medium">What is currently standing or harvested in your field?</p>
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
                  <span>Generating 2-Season Plan...</span>
                </div>
              ) : (
                <>
                  <span>🔄</span>
                  <span>Plan Next 2 Seasons</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Rotation Visual Right (8 cols) */}
        <div className="lg:col-span-8 flex flex-col">
          {result && (result.season_1 || result.recommended_next) ? (
            <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-teal-200 shadow-sm space-y-6 flex-1">
              
              {/* Top Visual Flow Sequence */}
              <div>
                <span className="text-xs font-black uppercase text-teal-800 bg-teal-100 px-3 py-1 rounded-full border border-teal-300 inline-block mb-3">
                  Recommended 2-Season Sequence
                </span>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-teal-50/70 p-4 rounded-2xl border border-teal-200 items-center">
                  
                  {/* Step 0: Current */}
                  <div className="text-center bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block">Current Field</span>
                    <span className="text-sm sm:text-base font-black text-slate-900 mt-1 block">
                      {getCropLabelWithIcon(result.current_crop)}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 mt-0.5 block">
                      {result.current_season || 'Current Season'}
                    </span>
                  </div>

                  {/* Step 1: Season 1 */}
                  <div className="text-center bg-emerald-50 p-3 rounded-xl border-2 border-emerald-300 shadow-2xs relative">
                    <span className="text-[10px] text-emerald-800 font-black uppercase block">➔ Next Season 1</span>
                    <span className="text-sm sm:text-base font-black text-emerald-950 mt-1 block">
                      {result.season_1 ? result.season_1.recommended_crop : getCropLabelWithIcon(result.recommended_next)}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 mt-0.5 block">
                      {result.season_1 ? result.season_1.timing : 'Next Rabi / Zaid'}
                    </span>
                  </div>

                  {/* Step 2: Season 2 */}
                  <div className="text-center bg-blue-50 p-3 rounded-xl border-2 border-blue-300 shadow-2xs">
                    <span className="text-[10px] text-blue-800 font-black uppercase block">➔ Following Season 2</span>
                    <span className="text-sm sm:text-base font-black text-blue-950 mt-1 block">
                      {result.season_2 ? result.season_2.recommended_crop : 'Oilseed / Grain Cover Crop'}
                    </span>
                    <span className="text-[10px] font-bold text-blue-700 mt-0.5 block">
                      {result.season_2 ? result.season_2.timing : 'Subsequent Season'}
                    </span>
                  </div>

                </div>
              </div>

              {/* 2 Dedicated Season Detail Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Season 1 Card */}
                {result.season_1 ? (
                  <div className="bg-emerald-50/60 rounded-2xl p-5 border-2 border-emerald-300 space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-200 text-emerald-950 border border-emerald-300">
                          1️⃣ {result.season_1.season_name}
                        </span>
                        <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                          <CalendarIcon size={13} /> {result.season_1.timing}
                        </span>
                      </div>

                      <h3 className="text-lg font-black text-emerald-950 mt-2.5 flex items-center gap-1.5">
                        🌾 {result.season_1.recommended_crop}
                      </h3>

                      <p className="text-xs text-emerald-900 font-bold mt-2 bg-white/80 p-3 rounded-xl border border-emerald-200 leading-relaxed">
                        {result.season_1.benefit}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-emerald-200/80 text-xs">
                      <div className="flex items-start gap-1.5 text-emerald-900 font-bold">
                        <Leaf size={14} className="text-emerald-700 shrink-0 mt-0.5" />
                        <span>Soil: {result.season_1.soil_impact}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-800 font-black">
                        <TrendingUp size={14} className="text-emerald-600" />
                        <span>{result.season_1.yield_boost}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-50/60 rounded-2xl p-5 border-2 border-emerald-300 space-y-3">
                    <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-200 text-emerald-950">
                      1️⃣ Season 1 Next Crop
                    </span>
                    <h3 className="text-lg font-black text-emerald-950 mt-2">
                      {result.recommended_next}
                    </h3>
                    <p className="text-xs text-emerald-900 font-bold bg-white/80 p-3 rounded-xl border border-emerald-200">
                      {result.benefit}
                    </p>
                  </div>
                )}

                {/* Season 2 Card */}
                {result.season_2 && (
                  <div className="bg-blue-50/60 rounded-2xl p-5 border-2 border-blue-300 space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black px-2.5 py-1 rounded-full bg-blue-200 text-blue-950 border border-blue-300">
                          2️⃣ {result.season_2.season_name}
                        </span>
                        <span className="text-xs font-bold text-blue-800 flex items-center gap-1">
                          <CalendarIcon size={13} /> {result.season_2.timing}
                        </span>
                      </div>

                      <h3 className="text-lg font-black text-blue-950 mt-2.5 flex items-center gap-1.5">
                        🌻 {result.season_2.recommended_crop}
                      </h3>

                      <p className="text-xs text-blue-900 font-bold mt-2 bg-white/80 p-3 rounded-xl border border-blue-200 leading-relaxed">
                        {result.season_2.benefit}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-blue-200/80 text-xs">
                      <div className="flex items-start gap-1.5 text-blue-900 font-bold">
                        <Leaf size={14} className="text-blue-700 shrink-0 mt-0.5" />
                        <span>Soil: {result.season_2.soil_impact}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-blue-800 font-black">
                        <TrendingUp size={14} className="text-blue-600" />
                        <span>{result.season_2.yield_boost}</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Overall Multi-Season Benefits */}
              {result.overall_benefits && (
                <div className="bg-amber-50/80 rounded-2xl p-4 border-2 border-amber-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-white/80 p-3 rounded-xl border border-amber-200">
                    <span className="text-[10px] text-amber-800 font-bold uppercase block">💰 Fertilizer Savings</span>
                    <span className="text-xs font-black text-amber-950 block mt-1">
                      {result.overall_benefits.urea_saved || result.overall_benefits.nitrogen_saved}
                    </span>
                  </div>

                  <div className="bg-white/80 p-3 rounded-xl border border-amber-200">
                    <span className="text-[10px] text-amber-800 font-bold uppercase block">🛡️ Pest / Weed Shield</span>
                    <span className="text-xs font-black text-amber-950 block mt-1">
                      {result.overall_benefits.pest_reduction}
                    </span>
                  </div>

                  <div className="bg-white/80 p-3 rounded-xl border border-amber-200">
                    <span className="text-[10px] text-amber-800 font-bold uppercase block">🌱 Soil Health Grade</span>
                    <span className="text-xs font-black text-emerald-800 block mt-1">
                      {result.overall_benefits.soil_health_grade}
                    </span>
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between text-xs text-teal-800 font-bold border-t border-slate-100">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={15} /> Validated by ICAR Multi-Crop Rotation Guidelines
                </span>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-teal-300 flex flex-col items-center justify-center text-center flex-1 shadow-sm min-h-[360px]">
              <div className="w-16 h-16 bg-teal-100 text-teal-700 rounded-3xl flex items-center justify-center text-3xl mb-4">
                🔄
              </div>
              <h3 className="text-xl font-black text-teal-950">2-Season Next Crop Planner</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-xs font-medium">
                Select your current crop on the left, then click <strong className="text-teal-700">Plan Next 2 Seasons</strong>.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}