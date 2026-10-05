import React, { useState } from 'react';
import { 
  Tractor, 
  CheckCircle2, 
  Loader2 
} from 'lucide-react';
import { apiService } from '../services/apiService';
import { getCropLabelWithIcon } from '../constants/cropIcons';
import { useLanguage } from '../context/LanguageContext';
import AgriLoader from './AgriLoader';

export default function LandPrep() {
  const { t } = useLanguage();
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
      const [data] = await Promise.all([
        apiService.getLandPreparation(form.soil_type, form.target_crop),
        new Promise((resolve) => setTimeout(resolve, 1100))
      ]);
      setResult(data);
    } catch (e) {
      setResult({ error: 'Failed to generate land preparation guide.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div translate="no" className="notranslate bg-gradient-to-r from-orange-800 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-orange-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-orange-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-orange-400 inline-block mb-2">
            {t('landPrep.badge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t('landPrep.title')}
          </h1>
          <p translate="no" className="notranslate text-orange-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            {t('landPrep.desc')}
          </p>
        </div>

        <div className="bg-orange-950/60 p-4 rounded-2xl border border-orange-400/40 text-xs text-orange-100 flex items-center gap-3">
          <span className="text-3xl">🚜</span>
          <div>
            <span className="font-bold text-white block">{t('landPrep.rightCardTitle', 'Strong Roots & Good Drainage')}</span>
            <span>{t('landPrep.rightCardDesc', 'Proper land preparation gives +20% higher yield.')}</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Selectors Left (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border-2 border-orange-200 shadow-sm space-y-5">
          <div className="border-b border-orange-100 pb-3">
            <h2 className="text-lg sm:text-xl font-black text-orange-950">
              Select Soil & Target Crop
            </h2>
            <p className="text-xs text-slate-500 font-medium">Choose your field soil and planned crop</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Soil Type */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-orange-950 uppercase tracking-wider">
                1. What is Your Soil Type?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {soils.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setForm({...form, soil_type: s})}
                    className={`p-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border text-center ${
                      form.soil_type === s
                        ? 'border-orange-600 bg-orange-100 text-orange-950 ring-2 ring-orange-500 font-black'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {s} Soil
                  </button>
                ))}
              </div>
            </div>

            {/* Target Crop */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-orange-950 uppercase tracking-wider">
                2. What Crop Will You Plant?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {crops.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({...form, target_crop: c})}
                    className={`p-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border text-center ${
                      form.target_crop === c
                        ? 'border-orange-600 bg-orange-100 text-orange-950 ring-2 ring-orange-500 font-black'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {getCropLabelWithIcon(c)}
                  </button>
                ))}
              </div>
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-4 px-6 rounded-2xl transition-all shadow-lg flex justify-center items-center gap-2 text-base hover:scale-[1.01]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Preparing Plowing Steps...</span>
                </div>
              ) : (
                <>
                  <span>🚜</span>
                  <span>View Land Preparation Steps</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Roadmap Display Right (7 cols) */}
        <div className="lg:col-span-7 flex flex-col">
          {loading ? (
            <AgriLoader 
              title="Formulating Field Preparation Guide"
              subtitle={`Analyzing ${form.soil_type} Soil Tilth & Plowing for ${form.target_crop}`}
              theme="amber"
              iconType="tractor"
              steps={[
                `Analyzing ${form.soil_type} soil texture & compaction`,
                `Calculating optimal disk plowing & subsoiling depth`,
                `Formulating laser levelling & water drainage roadmap`,
                `Generating bio-enriched FYM & organic compost dosage`
              ]}
            />
          ) : result && result.preparation_guide ? (
            <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-orange-200 shadow-sm space-y-4 flex-1 animate-in zoom-in-95 duration-200">
              
              <div className="flex justify-between items-center border-b border-orange-100 pb-3">
                <div>
                  <span className="text-xs font-black uppercase text-orange-800 bg-orange-100 px-3 py-1 rounded-full border border-orange-300">
                    Step-by-Step Guide
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-2">
                    {result.soil_type} Soil ➔ {result.target_crop} Field
                  </h3>
                </div>
                <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                  15 Days Before Sowing
                </span>
              </div>

              {/* Steps */}
              <div className="space-y-3">
                
                {/* Step 1 */}
                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-7 h-7 rounded-xl bg-amber-600 text-white font-black flex items-center justify-center text-xs">
                      1
                    </span>
                    <h4 className="text-sm font-black text-slate-900">Plowing & Tillage</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-semibold pl-9 leading-relaxed">
                    {result.preparation_guide.plowing}
                  </p>
                </div>

                {/* Step 2 */}
                <div className="bg-sky-50 p-4 rounded-2xl border border-sky-200">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-7 h-7 rounded-xl bg-sky-600 text-white font-black flex items-center justify-center text-xs">
                      2
                    </span>
                    <h4 className="text-sm font-black text-slate-900">Field Levelling & Beds</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-semibold pl-9 leading-relaxed">
                    {result.preparation_guide.levelling}
                  </p>
                </div>

                {/* Step 3 */}
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center text-xs">
                      3
                    </span>
                    <h4 className="text-sm font-black text-slate-900">Desi Khad & Compost (Organic Manure)</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-semibold pl-9 leading-relaxed">
                    {result.preparation_guide.organic_amendment}
                  </p>
                </div>

              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-emerald-800 font-bold border-t border-slate-100">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={15} /> Recommended Farming Practice
                </span>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-orange-300 flex flex-col items-center justify-center text-center flex-1 shadow-sm min-h-[360px]">
              <div className="w-16 h-16 bg-orange-100 text-orange-700 rounded-3xl flex items-center justify-center text-3xl mb-4">
                🚜
              </div>
              <h3 className="text-xl font-black text-orange-950">Land Preparation Guide</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-xs font-medium">
                Choose your soil and planned crop on the left, then click <strong className="text-orange-700">View Land Preparation Steps</strong>.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}