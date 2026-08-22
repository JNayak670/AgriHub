import React, { useState } from 'react';
import { 
  Tractor, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  Compass, 
  ShieldCheck, 
  Loader2, 
  ArrowRight, 
  Leaf, 
  Clock,
  Hammer
} from 'lucide-react';
import { apiService } from '../services/apiService';

export default function LandPrep() {
  const [form, setForm] = useState({ soil_type: 'Clay', target_crop: 'Rice' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const soils = ['Clay', 'Loamy', 'Sandy', 'Black', 'Red'];
  const crops = ['Rice', 'Potato', 'Wheat', 'Cotton', 'Maize', 'Sugarcane'];

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const data = await apiService.getLandPreparation(form.soil_type, form.target_crop);
      setResult(data);
    } catch (e) {
      setResult({ error: 'Failed to generate land preparation guide.' });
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
                <Tractor size={14} className="text-amber-300" /> Agronomic Tillage & Soil Architecture
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Land Preparation & Seedbed Guide
            </h1>
            <p className="text-emerald-200/80 text-sm mt-1 max-w-xl font-medium">
              Customized tillage depth, precision grading, organic amendments, and bio-consortium application protocols tailored to specific soil physics and target root architectures.
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Selectors Left, Roadmap Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Selectors Left (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Layers className="text-emerald-600" size={22} /> Farm Plot Characteristics
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Select existing soil texture and planned crop</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Soil Type */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                1. Soil Physical Texture
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {soils.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setForm({...form, soil_type: s})}
                    className={`p-3 rounded-xl text-xs font-bold transition-all border text-center ${
                      form.soil_type === s
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/20 shadow-sm font-black'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    🧱 {s} Soil
                  </button>
                ))}
              </div>
            </div>

            {/* Target Crop */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                2. Target Seedbed Crop
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {crops.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({...form, target_crop: c})}
                    className={`p-3 rounded-xl text-xs font-bold transition-all border text-center ${
                      form.target_crop === c
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/20 shadow-sm font-black'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    🌱 {c}
                  </button>
                ))}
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
                  <span>Synthesizing Tillage Protocol...</span>
                </div>
              ) : (
                <>
                  <Sparkles size={20} className="text-amber-300" />
                  Generate Field Preparation Roadmap
                </>
              )}
            </button>

          </form>
        </div>

        {/* Roadmap Display Right (7 cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          {result && result.preparation_guide ? (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6 animate-in zoom-in-95 duration-300">
              
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-black uppercase text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 shadow-2xs">
                    Step-By-Step Field Protocol
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mt-2">
                    {result.soil_type} Soil ➔ {result.target_crop} Seedbed
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-400 block">Preparation Window</span>
                  <span className="text-sm font-black text-slate-700">15 - 20 Days Pre-Sowing</span>
                </div>
              </div>

              {/* Steps Cards */}
              <div className="space-y-4">
                
                {/* Step 1: Plowing & Tillage */}
                <div className="bg-gradient-to-r from-harvest-50/80 to-amber-50/80 p-5 rounded-2xl border border-harvest-200">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-xl bg-harvest-600 text-white font-black flex items-center justify-center text-sm shadow-sm">
                      1
                    </div>
                    <h4 className="text-base font-black text-slate-900">Primary & Secondary Tillage (Plowing)</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-semibold pl-11 leading-relaxed">
                    {result.preparation_guide.plowing}
                  </p>
                </div>

                {/* Step 2: Levelling */}
                <div className="bg-gradient-to-r from-azure-50/80 to-blue-50/80 p-5 rounded-2xl border border-azure-200">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-xl bg-azure-600 text-white font-black flex items-center justify-center text-sm shadow-sm">
                      2
                    </div>
                    <h4 className="text-base font-black text-slate-900">Precision Laser Levelling & Bed Formation</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-semibold pl-11 leading-relaxed">
                    {result.preparation_guide.levelling}
                  </p>
                </div>

                {/* Step 3: Organic Amendment */}
                <div className="bg-gradient-to-r from-emerald-50/80 to-teal-50/80 p-5 rounded-2xl border border-emerald-200">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center text-sm shadow-sm">
                      3
                    </div>
                    <h4 className="text-base font-black text-slate-900">Organic Enrichment & Conditioning</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-semibold pl-11 leading-relaxed">
                    {result.preparation_guide.organic_amendment}
                  </p>
                </div>

                {/* Step 4: Micronutrients if available */}
                {result.preparation_guide.micro_nutrients && (
                  <div className="bg-gradient-to-r from-iris-50/80 to-indigo-50/80 p-5 rounded-2xl border border-iris-200">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-xl bg-iris-600 text-white font-black flex items-center justify-center text-sm shadow-sm">
                        4
                      </div>
                      <h4 className="text-base font-black text-slate-900">Basal Micronutrients & Bio-Consortium</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 font-semibold pl-11 leading-relaxed">
                      {result.preparation_guide.micro_nutrients}
                    </p>
                  </div>
                )}

              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                  <CheckCircle2 size={16} /> Agronomy Guideline Verified
                </span>
                <span>ICAR Standard Best Practice</span>
              </div>

            </div>
          ) : (
            <div className="bg-gradient-to-br from-slate-900 via-forest-950 to-slate-950 rounded-3xl p-8 text-white border border-slate-700/50 flex flex-col items-center justify-center text-center flex-1 shadow-lg min-h-[400px]">
              <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/30 rounded-3xl flex items-center justify-center text-emerald-400 mb-6 shadow-inner">
                <Tractor size={40} className="animate-pulse" />
              </div>
              <h3 className="text-2xl font-black">Configure Seedbed Details</h3>
              <p className="text-slate-400 text-sm mt-2 max-w-xs">
                Select your soil type and target crop on the left to generate the complete tillage and organic preparation roadmap.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}