import React, { useState } from 'react';
import { 
  Sprout, 
  Sparkles, 
  Droplets, 
  Thermometer, 
  CloudRain, 
  CheckCircle2, 
  Loader2, 
  RotateCcw, 
  Zap,
  Info,
  Layers,
  BookOpen
} from 'lucide-react';
import { apiService } from '../services/apiService';
import { getCropOnlyIcon, getCropLabelWithIcon, CROP_DESCRIPTIONS } from '../constants/cropIcons';
import { useLanguage } from '../context/LanguageContext';
import AgriLoader from './AgriLoader';

export default function CropRecommend() {
  const { t } = useLanguage();
  // Calibrated default values matching Crop_recommendation.csv standard ranges
  const [form, setForm] = useState({ 
    N: 75, 
    P: 45, 
    K: 45, 
    pH: 6.8, 
    Temperature: 26.0, 
    Humidity: 65.0, 
    Rainfall: 110.0 
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const [data] = await Promise.all([
        apiService.recommendCrop(form),
        new Promise((resolve) => setTimeout(resolve, 1100))
      ]);
      setResult(data);
    } catch (e) {
      setResult({ error: 'Could not calculate crop recommendation. Please verify inputs and try again.' });
    } finally {
      setLoading(false);
    }
  };

  const applyPreset = (n, p, k, ph, temp, hum, rain) => {
    setForm({ N: n, P: p, K: k, pH: ph, Temperature: temp, Humidity: hum, Rainfall: rain });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div translate="no" className="notranslate bg-gradient-to-r from-emerald-800 via-teal-900 to-forest-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-emerald-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-emerald-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-emerald-500 inline-block mb-2">
            {t('cropRecommend.badge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t('cropRecommend.title')}
          </h1>
          <p translate="no" className="notranslate text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            {t('cropRecommend.desc')}
          </p>
        </div>

        {/* Quick Season Presets */}
        <div className="bg-emerald-900/60 p-4 rounded-2xl border border-emerald-500/40 w-full md:w-auto">
          <span className="text-xs font-black text-amber-300 block uppercase tracking-wider mb-2">
            {t('cropRecommend.presetsTitle')}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button 
              type="button" 
              onClick={() => applyPreset(90, 45, 40, 6.5, 27.0, 82.0, 220.0)}
              className="text-xs font-bold bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              {t('cropRecommend.presetMonsoon')}
            </button>
            <button 
              type="button" 
              onClick={() => applyPreset(40, 65, 80, 7.0, 18.0, 55.0, 65.0)}
              className="text-xs font-bold bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              {t('cropRecommend.presetWinter')}
            </button>
            <button 
              type="button" 
              onClick={() => applyPreset(35, 25, 20, 7.5, 34.0, 45.0, 45.0)}
              className="text-xs font-bold bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              {t('cropRecommend.presetArid')}
            </button>
            <button 
              type="button" 
              onClick={() => applyPreset(120, 60, 55, 6.8, 28.0, 70.0, 160.0)}
              className="text-xs font-bold bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              {t('cropRecommend.presetCash')}
            </button>
            <button 
              type="button" 
              onClick={() => applyPreset(25, 130, 195, 6.2, 22.0, 80.0, 110.0)}
              className="text-xs font-bold bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              🍎 Fruits (Apple / Grapes)
            </button>
            <button 
              type="button" 
              onClick={() => applyPreset(20, 60, 30, 6.8, 28.0, 85.0, 75.0)}
              className="text-xs font-bold bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              🫘 Pulses (Urad / Moong)
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Inputs (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border-2 border-emerald-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-emerald-950">
                Soil & Weather Values
              </h2>
              <p className="text-xs text-slate-500 font-medium">Calibrated to standard dataset bounds (0-140 N, 5-145 P, 5-205 K, 20-300mm Rain)</p>
            </div>
            <button
              onClick={() => setForm({ N: 75, P: 45, K: 45, pH: 6.8, Temperature: 26.0, Humidity: 65.0, Rainfall: 110.0 })}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1"
            >
              <RotateCcw size={13} /> Reset Defaults
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Soil Nutrients (N-P-K) */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-emerald-950 uppercase tracking-wider">
                1. Soil Nutrients (N-P-K Ratio kg/ha)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* Nitrogen */}
                <div className="bg-sky-50 p-3.5 rounded-2xl border border-sky-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-sky-950">Nitrogen (N)</span>
                    <span className="text-sm font-black text-sky-700">{form.N}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="140" 
                    value={form.N} 
                    onChange={(e) => setForm({...form, N: Number(e.target.value)})}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-sky-800 font-semibold mt-0.5">
                    <span>Min: 0</span>
                    {/* <span className="text-sky-950 font-bold">Range: 0–140</span> */}
                    <span>Max: 140</span>
                  </div>
                </div>

                {/* Phosphorus */}
                <div className="bg-indigo-50 p-3.5 rounded-2xl border border-indigo-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-indigo-950">Phosphorus (P)</span>
                    <span className="text-sm font-black text-indigo-700">{form.P}</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="145" 
                    value={form.P} 
                    onChange={(e) => setForm({...form, P: Number(e.target.value)})}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-indigo-800 font-semibold mt-0.5">
                    <span>Min: 5</span>
                    {/* <span className="text-indigo-950 font-bold">Range: 5–145</span> */}
                    <span>Max: 145</span>
                  </div>
                </div>

                {/* Potassium */}
                <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-amber-950">Potassium (K)</span>
                    <span className="text-sm font-black text-amber-700">{form.K}</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="205" 
                    value={form.K} 
                    onChange={(e) => setForm({...form, K: Number(e.target.value)})}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-amber-800 font-semibold mt-0.5">
                    <span>Min: 5</span>
                    {/* <span className="text-amber-950 font-bold">Range: 5–205</span> */}
                    <span>Max: 205</span>
                  </div>
                </div>

              </div>
            </div>

            {/* pH & Temperature */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-emerald-950 uppercase tracking-wider">
                2. Soil pH & Microclimate Temperature
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                {/* pH */}
                <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-emerald-950">Soil pH</span>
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
                  <div className="flex justify-between text-[10px] text-emerald-800 font-semibold mt-0.5">
                    <span>3.5 (Acidic)</span>
                    <span className="font-black text-emerald-900">{form.pH < 5.5 ? 'Acidic' : form.pH > 7.5 ? 'Alkaline' : 'Neutral / Best'}</span>
                    <span>10.0 (Alkaline)</span>
                  </div>
                </div>

                {/* Temperature */}
                <div className="bg-rose-50 p-3.5 rounded-2xl border border-rose-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-rose-950">Temperature (°C)</span>
                    <span className="text-sm font-black text-rose-700">{form.Temperature}°C</span>
                  </div>
                  <input 
                    type="range" 
                    min="8.0" 
                    max="45.0" 
                    step="0.5" 
                    value={form.Temperature} 
                    onChange={(e) => setForm({...form, Temperature: Number(e.target.value)})}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-rose-800 font-semibold mt-0.5">
                    <span>8.8°C (Cold/Hill)</span>
                    {/* <span className="font-bold text-rose-950">Dataset: 8.8–43.7°C</span> */}
                    <span>43.7°C (Heat)</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Rainfall & Humidity */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-emerald-950 uppercase tracking-wider">
                3. Rainfall & Air Humidity
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                {/* Rainfall */}
                <div className="bg-teal-50 p-3.5 rounded-2xl border border-teal-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-teal-950">Rainfall (mm)</span>
                    <span className="text-sm font-black text-teal-700">{form.Rainfall} mm</span>
                  </div>
                  <input 
                    type="range" 
                    min="20" 
                    max="300" 
                    step="1" 
                    value={form.Rainfall} 
                    onChange={(e) => setForm({...form, Rainfall: Number(e.target.value)})}
                    className="w-full accent-teal-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-teal-800 font-semibold mt-0.5">
                    <span>20 mm (Arid)</span>
                   {/*  <span className="font-bold text-teal-950">Dataset: 20–298.6 mm</span> */}
                    <span>300 mm (Heavy Rain)</span>
                  </div>
                </div>

                {/* Humidity */}
                <div className="bg-sky-50 p-3.5 rounded-2xl border border-sky-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-sky-950">Air Humidity (%)</span>
                    <span className="text-sm font-black text-sky-700">{form.Humidity}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="14" 
                    max="100" 
                    value={form.Humidity} 
                    onChange={(e) => setForm({...form, Humidity: Number(e.target.value)})}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-sky-800 font-semibold mt-0.5">
                    <span>14% (Dry Air)</span>
                    {/* <span className="font-bold text-sky-950">Dataset: 14.3–99.9%</span> */}
                    <span>100% (Saturated)</span>
                  </div>
                </div>

              </div>
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 px-6 rounded-2xl transition-all shadow-lg flex justify-center items-center gap-2 text-base hover:scale-[1.01] cursor-pointer"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>{t('cropRecommend.calculating')}</span>
                </div>
              ) : (
                <>
                  <Sparkles size={18} className="text-amber-300" />
                  <span>{t('cropRecommend.btnSubmit')}</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Prediction Results Display (5 cols) */}
        <div className="lg:col-span-5 flex flex-col">
          
          {loading ? (
            <AgriLoader 
              title="Selecting Optimal Crop"
              subtitle="Evaluating 7 Soil & Weather Parameters with ML"
              theme="emerald"
              iconType="sprout"
              steps={[
                "Scanning Soil N-P-K Nutrients & pH",
                "Matching Local Temperature & Humidity",
                "Assessing Rainfall & Water Tolerance",
                "Selecting Highest-Yielding Crop Recommendation"
              ]}
            />
          ) : result && result.predicted_crop ? (
            <div className="bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-emerald-500 flex flex-col justify-between flex-1 animate-in zoom-in-95 duration-200">
              
              <div>
                <div className="flex items-center justify-between">
                  <span className="bg-amber-400 text-emerald-950 text-xs font-black uppercase px-3 py-1 rounded-full inline-block shadow-sm">
                    {t('cropRecommend.resultBadge')}
                  </span>
                  <span className="bg-white/20 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                    22-Species Model
                  </span>
                </div>

                <div className="text-center my-6">
                  <span className="text-6xl block mb-2">{getCropOnlyIcon(result.predicted_crop)}</span>
                  <h3 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
                    {result.predicted_crop}
                  </h3>
                  <p className="text-emerald-200 text-xs sm:text-sm mt-2 font-medium max-w-sm mx-auto">
                    {CROP_DESCRIPTIONS[result.predicted_crop?.toLowerCase()] || 'High-yielding crop suited for your current soil and climate profile.'}
                  </p>
                </div>

                <div className="space-y-2.5 mt-4">
                  <div className="bg-white/15 p-3.5 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
                    <span className="text-emerald-200 font-bold">Soil Nutrients Compatibility</span>
                    <span className="text-white font-black">{result.condensed_profiles?.soil_profile || 'Balanced NPK'}</span>
                  </div>

                  <div className="bg-white/15 p-3.5 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
                    <span className="text-emerald-200 font-bold">Microclimate Condition</span>
                    <span className="text-white font-black">{result.condensed_profiles?.climate_condition || 'Ideal Temp & Humidity'}</span>
                  </div>

                  <div className="bg-white/15 p-3.5 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
                    <span className="text-emerald-200 font-bold">Water Requirement</span>
                    <span className="text-white font-black">{result.condensed_profiles?.water_availability || 'Optimum Rainfall'}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-emerald-500/50 flex items-center justify-between text-xs text-emerald-200 font-bold">
                <span className="flex items-center gap-1.5 text-amber-300">
                  <CheckCircle2 size={16} /> {t('disease.accuracyBadge')}
                </span>
                <span>AgriHub Kisan AI</span>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-emerald-300 flex flex-col items-center justify-center text-center flex-1 shadow-sm min-h-[380px]">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-3xl flex items-center justify-center text-3xl mb-4">
                🌾
              </div>
              <h3 className="text-xl font-black text-emerald-950">{t('cropRecommend.resultTitle')}</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-xs font-medium">
                {t('cropRecommend.desc')}
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}