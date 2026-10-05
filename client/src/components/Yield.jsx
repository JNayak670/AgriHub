import React, { useState } from 'react';
import { 
  IndianRupee, 
  Wheat, 
  CheckCircle2, 
  Loader2 
} from 'lucide-react';
import { apiService } from '../services/apiService';
import { getCropLabelWithIcon } from '../constants/cropIcons';
import { useLanguage } from '../context/LanguageContext';
import AgriLoader from './AgriLoader';

export default function Yield() {
  const { t } = useLanguage();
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
      const [data] = await Promise.all([
        apiService.calculateYield(form),
        new Promise((resolve) => setTimeout(resolve, 1100))
      ]);
      setResult(data);
    } catch (err) {
      setResult({ error: 'Failed to calculate yield. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div translate="no" className="notranslate bg-gradient-to-r from-amber-800 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-amber-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-amber-700/80 text-amber-200 text-xs font-black uppercase px-3 py-1 rounded-full border border-amber-400 inline-block mb-2">
            {t('yield.badge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t('yield.title')}
          </h1>
          <p translate="no" className="notranslate text-amber-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            {t('yield.desc')}
          </p>
        </div>

        <div className="bg-amber-950/60 p-4 rounded-2xl border border-amber-400/40 text-xs text-amber-100 flex items-center gap-3">
          <span className="text-3xl">⚖️</span>
          <div>
            <span className="font-bold text-white block">{t('yield.rightCardTitle', 'Official MSP Rates')}</span>
            <span>{t('yield.rightCardDesc', 'Accurate mandi market calculations.')}</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Left (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border-2 border-amber-200 shadow-sm space-y-5">
          <div className="border-b border-amber-100 pb-3">
            <h2 className="text-lg sm:text-xl font-black text-amber-950">
              Enter Your Field Details
            </h2>
            <p className="text-xs text-slate-500 font-medium">Choose your crop, state, and farm size</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Target Crop */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-amber-950 uppercase tracking-wider">
                1. Select Crop
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {crops.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({...form, crop_type: c})}
                    className={`p-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border text-center ${
                      form.crop_type === c
                        ? 'border-amber-600 bg-amber-100 text-amber-950 ring-2 ring-amber-500 font-black'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {getCropLabelWithIcon(c)}
                  </button>
                ))}
              </div>
            </div>

            {/* State & Season */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-amber-950 uppercase tracking-wider">
                  2. Select State
                </label>
                <select
                  value={form.state_name}
                  onChange={(e) => setForm({...form, state_name: e.target.value})}
                  className="w-full border-2 border-amber-200 rounded-xl p-3 bg-amber-50/50 text-slate-800 font-bold text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                >
                  {states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-black text-amber-950 uppercase tracking-wider">
                  3. Select Season
                </label>
                <select
                  value={form.season}
                  onChange={(e) => setForm({...form, season: e.target.value})}
                  className="w-full border-2 border-amber-200 rounded-xl p-3 bg-amber-50/50 text-slate-800 font-bold text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                >
                  {seasons.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Cultivation Area */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-black text-amber-950 uppercase tracking-wider">
                  4. Field Size (Area)
                </label>
                <span className="text-xs sm:text-sm font-black text-amber-900 bg-amber-100 px-3 py-1 rounded-xl border border-amber-300">
                  {form.area} Hectares (~{(form.area * 2.471).toFixed(1)} Acres)
                </span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="20.0" 
                step="0.5"
                value={form.area} 
                onChange={(e) => setForm({...form, area: Number(e.target.value)})}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-black py-4 px-6 rounded-2xl transition-all shadow-lg flex justify-center items-center gap-2 text-base hover:scale-[1.01]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Calculating Harvest & Income...</span>
                </div>
              ) : (
                <>
                  <span>💰</span>
                  <span>Calculate Harvest & Earnings</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Results Card Right (5 cols) */}
        <div className="lg:col-span-5 flex flex-col">
          {loading ? (
            <AgriLoader 
              title="Forecasting Harvest & Revenue"
              subtitle={`Analyzing ${form.state_name} yield averages & official MSP rates`}
              theme="amber"
              iconType="yield"
              steps={[
                `Evaluating ${form.state_name} seasonal historical yields`,
                `Calculating total quintals for ${(form.area * 2.471).toFixed(1)} Acres`,
                `Cross-referencing Government Minimum Support Price (MSP)`,
                `Computing Net Financial Income & Mandi Valuation`
              ]}
            />
          ) : result && result.total_yield ? (
            <div className="bg-gradient-to-br from-amber-800 via-amber-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-amber-500 flex flex-col justify-between flex-1 animate-in zoom-in-95 duration-200">
              
              <div>
                <span className="bg-amber-400 text-amber-950 text-xs font-black uppercase px-3 py-1 rounded-full inline-block shadow-sm">
                  Estimated Harvest
                </span>

                {/* Hero Total Production */}
                <div className="bg-white/10 rounded-2xl p-6 my-6 border border-white/10 text-center">
                  <span className="text-xs uppercase tracking-wider text-amber-200 block font-bold">Total Expected Harvest</span>
                  <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white mt-1">
                    {result.total_yield}
                  </h3>
                  <p className="text-amber-100 text-xs sm:text-sm mt-1 font-semibold">
                    ~ <strong className="text-amber-300 font-black">{result.total_quintals || 25} Quintals</strong>
                  </p>
                </div>

                {/* Financial Value */}
                <div className="space-y-3">
                  <div className="bg-white/15 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-amber-200 uppercase font-bold block">Estimated Gross Mandi Sale</span>
                      <span className="text-2xl font-black text-amber-300 flex items-center">
                        ₹{(result.estimated_market_value || 125000).toLocaleString()}
                      </span>
                    </div>
                    <div className="p-2.5 bg-amber-400/20 rounded-xl text-amber-300 text-2xl">
                      💰
                    </div>
                  </div>

                  <div className="bg-white/15 p-3.5 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
                    <span className="text-amber-200 font-bold">Average Yield per Hectare</span>
                    <span className="text-white font-black">{result.yield_per_hectare}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-amber-500/40 flex items-center justify-between text-xs text-amber-200 font-bold">
                <span className="flex items-center gap-1.5 text-amber-300">
                  <CheckCircle2 size={16} /> Based on {form.state_name} Rates
                </span>
                <span>{form.season}</span>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-amber-300 flex flex-col items-center justify-center text-center flex-1 shadow-sm min-h-[380px]">
              <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-3xl flex items-center justify-center text-3xl mb-4">
                💰
              </div>
              <h3 className="text-xl font-black text-amber-950">Income Calculator Ready</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-xs font-medium">
                Choose your crop and farm size on the left, then click <strong className="text-amber-700">Calculate Harvest & Earnings</strong>.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}