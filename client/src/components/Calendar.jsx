import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  Droplets, 
  Sun, 
  CheckCircle2, 
  Loader2 
} from 'lucide-react';
import { apiService } from '../services/apiService';
import { getCropLabelWithIcon } from '../constants/cropIcons';
import { useLanguage } from '../context/LanguageContext';

export default function Calendar() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ region: 'South India', crop: 'Rice' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const regions = ['South India', 'North India', 'West India', 'East India'];
  const crops = ['Rice', 'Wheat', 'Cotton', 'Potato', 'Maize', 'Sugarcane'];

  const fetchCalendar = async (region = form.region, crop = form.crop) => {
    setLoading(true);
    try {
      const data = await apiService.getCropCalendar(region, crop);
      setResult(data);
    } catch (e) {
      console.error("Error fetching crop calendar:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCalendar();
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div translate="no" className="notranslate bg-gradient-to-r from-blue-800 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-blue-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-blue-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-blue-400 inline-block mb-2">
            {t('calendar.badge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t('calendar.title')}
          </h1>
          <p translate="no" className="notranslate text-blue-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            {t('calendar.desc')}
          </p>
        </div>

        <div className="bg-blue-950/60 p-4 rounded-2xl border border-blue-400/40 text-xs text-blue-100 flex items-center gap-3">
          <span className="text-3xl">🗓️</span>
          <div>
            <span className="font-bold text-white block">{t('calendar.rightCardTitle', 'Timely Sowing')}</span>
            <span>{t('calendar.rightCardDesc', 'Right planting dates protect from pest attacks.')}</span>
          </div>
        </div>
      </div>

      {/* Selectors Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-blue-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          
          {/* Region Chips */}
          <div>
            <span className="text-xs font-black text-blue-950 uppercase tracking-wider block mb-2">
              1. Select Your Region:
            </span>
            <div className="flex flex-wrap gap-2">
              {regions.map(r => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setForm({ ...form, region: r });
                    fetchCalendar(r, form.crop);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                    form.region === r
                      ? 'bg-blue-700 text-white border-blue-700 font-black shadow-xs'
                      : 'bg-blue-50 text-blue-900 hover:bg-blue-100 border-blue-200'
                  }`}
                >
                  📍 {r}
                </button>
              ))}
            </div>
          </div>

          {/* Crop Chips */}
          <div>
            <span className="text-xs font-black text-blue-950 uppercase tracking-wider block mb-2">
              2. Select Crop:
            </span>
            <div className="flex flex-wrap gap-2">
              {crops.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setForm({ ...form, crop: c });
                    fetchCalendar(form.region, c);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                    form.crop === c
                      ? 'bg-emerald-700 text-white border-emerald-700 font-black shadow-xs'
                      : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border-emerald-200'
                  }`}
                >
                  {getCropLabelWithIcon(c)}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Results Display */}
      {result ? (
        <div className="space-y-4">
          
          {/* Top Banner Result Card */}
          <div className="bg-gradient-to-r from-blue-900 to-teal-950 rounded-3xl p-6 sm:p-7 text-white border-2 border-blue-500 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs font-black uppercase text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/20 inline-block mb-1">
                {result.Region} • {result.Season} Season
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                {getCropLabelWithIcon(result.Crop)} Crop Calendar
              </h2>
              <p className="text-blue-200 text-xs sm:text-sm mt-1 font-semibold">
                Total crop time: <strong className="text-amber-300 font-black">{result["Duration (Days)"]}</strong> from seed to harvest
              </p>
            </div>

            <div className="bg-white/15 p-3.5 rounded-2xl border border-white/10 text-center min-w-[160px]">
              <span className="text-[10px] text-blue-200 uppercase font-bold block">Water Needed</span>
              <span className="text-base font-black text-cyan-300 mt-0.5 flex items-center justify-center gap-1">
                <Droplets size={16} /> {result["Water Requirement"] || "800 - 1200 mm"}
              </span>
            </div>
          </div>

          {/* 3 Timeline Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Sowing */}
            <div className="bg-white rounded-3xl p-5 border-2 border-emerald-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-2xl block mb-2">🌱</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Step 1: Sowing</span>
                <h3 className="text-lg font-black text-slate-900 mt-0.5">Best Sowing Time</h3>
                <p className="text-sm font-black text-emerald-900 mt-2 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                  🗓️ {result["Sowing Time"]}
                </p>
              </div>
              <span className="text-xs text-slate-600 font-semibold mt-3 block">Best Soil: <strong className="text-slate-900">{result["Best Soil"]}</strong></span>
            </div>

            {/* Watering & Care */}
            <div className="bg-white rounded-3xl p-5 border-2 border-amber-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-2xl block mb-2">💧</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Step 2: Watering</span>
                <h3 className="text-lg font-black text-slate-900 mt-0.5">Important Watering Days</h3>
                <p className="text-xs font-bold text-amber-950 mt-2 bg-amber-50 p-3 rounded-xl border border-amber-200 leading-relaxed">
                  {result["Critical Stages"] || "Tillering, Flowering, Grain Filling"}
                </p>
              </div>
              <span className="text-xs text-slate-600 font-semibold mt-3 block">Do not let field dry during flowering</span>
            </div>

            {/* Harvesting */}
            <div className="bg-white rounded-3xl p-5 border-2 border-blue-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-2xl block mb-2">🌾</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Step 3: Harvest</span>
                <h3 className="text-lg font-black text-slate-900 mt-0.5">Harvesting Time</h3>
                <p className="text-sm font-black text-blue-900 mt-2 bg-blue-50 p-3 rounded-xl border border-blue-200">
                  🌾 {result["Harvesting Time"]}
                </p>
              </div>
              <span className="text-xs text-slate-600 font-semibold mt-3 block">Harvest when 85% grains turn golden</span>
            </div>

          </div>

        </div>
      ) : (
        <div className="bg-white rounded-3xl p-10 text-center border-2 border-blue-200 shadow-sm">
          <Loader2 className="animate-spin text-blue-600 mx-auto mb-2" size={28} />
          <p className="text-slate-600 font-bold text-sm">Loading crop calendar...</p>
        </div>
      )}

    </div>
  );
}