import React, { useState } from 'react';
import { 
  FlaskConical, 
  Sparkles, 
  CheckCircle2, 
  Loader2, 
  Zap, 
  Thermometer, 
  Droplets, 
  Layers,
  RotateCcw,
  Info,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { apiService } from '../services/apiService';
import { getFertilizerDetails } from '../constants/fertilizerData';
import { useLanguage } from '../context/LanguageContext';
import AgriLoader from './AgriLoader';

export default function Fertilizer() {
  const { t } = useLanguage();
  // Calibrated default values matching Fertilizer.csv standard ranges
  const [form, setForm] = useState({ 
    Temperature: 28, 
    Humidity: 60, 
    Moisture: 35, 
    Soil_Type: 'Loamy', 
    Crop_Type: 'Wheat',
    Nitrogen: 22,
    Potassium: 8,
    Phosphorous: 18
  });
  const [showAdvancedNPK, setShowAdvancedNPK] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const [data] = await Promise.all([
        apiService.recommendFertilizer(form),
        new Promise((resolve) => setTimeout(resolve, 1100))
      ]);
      setResult(data);
    } catch (err) {
      setResult({ error: 'Failed to calculate fertilizer dose. Please verify your inputs and try again.' });
    } finally {
      setLoading(false);
    }
  };

  // 11 Unique Crop Types in Fertilizer.csv
  const cropTypes = [
    { id: 'Paddy', label: '🌾 Paddy (Rice)' },
    { id: 'Wheat', label: '🌾 Wheat' },
    { id: 'Cotton', label: '☁️ Cotton' },
    { id: 'Maize', label: '🌽 Maize' },
    { id: 'Sugarcane', label: '🌱 Sugarcane' },
    { id: 'Ground Nuts', label: '🥜 Ground Nuts' },
    { id: 'Oil seeds', label: '🌼 Oil seeds / Mustard' },
    { id: 'Pulses', label: '🫘 Pulses (Dal)' },
    { id: 'Barley', label: '🌾 Barley (Jau)' },
    { id: 'Millets', label: '🌾 Millets (Bajra)' },
    { id: 'Tobacco', label: '🍂 Tobacco' }
  ];

  // 5 Unique Soil Types in Fertilizer.csv
  const soilTypes = [
    { id: 'Loamy', label: 'Loamy (दोमट)' },
    { id: 'Clayey', label: 'Clayey (चिकनी)' },
    { id: 'Sandy', label: 'Sandy (रेतीली)' },
    { id: 'Black', label: 'Black (काली)' },
    { id: 'Red', label: 'Red (लाल)' }
  ];

  const applyPreset = (crop, soil, temp, hum, moist, n, p, k) => {
    setForm({
      Crop_Type: crop,
      Soil_Type: soil,
      Temperature: temp,
      Humidity: hum,
      Moisture: moist,
      Nitrogen: n,
      Phosphorous: p,
      Potassium: k
    });
  };

  const fertDetails = result ? getFertilizerDetails(result.recommended_fertilizer || result.predicted_fertilizer) : null;

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div translate="no" className="notranslate bg-gradient-to-r from-indigo-800 via-indigo-900 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-indigo-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-indigo-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-indigo-400 inline-block mb-2">
            {t('fertilizer.badge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t('fertilizer.title')}
          </h1>
          <p translate="no" className="notranslate text-indigo-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            {t('fertilizer.desc')}
          </p>
        </div>

        {/* Quick Presets */}
        <div className="bg-indigo-950/60 p-4 rounded-2xl border border-indigo-400/40 text-xs text-indigo-100 w-full md:w-auto">
          <span className="text-xs font-black text-amber-300 block uppercase tracking-wider mb-2">
            {t('fertilizer.presetsTitle', '⚡ Quick Field Presets:')}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button 
              type="button" 
              onClick={() => applyPreset('Paddy', 'Clayey', 30, 68, 55, 12, 25, 8)}
              className="text-[11px] font-bold bg-white/15 hover:bg-white/25 text-white px-2.5 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              🌾 Paddy (Clayey)
            </button>
            <button 
              type="button" 
              onClick={() => applyPreset('Wheat', 'Loamy', 27, 58, 35, 32, 16, 14)}
              className="text-[11px] font-bold bg-white/15 hover:bg-white/25 text-white px-2.5 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              🌾 Wheat (Loamy)
            </button>
            <button 
              type="button" 
              onClick={() => applyPreset('Cotton', 'Black', 34, 54, 32, 18, 12, 5)}
              className="text-[11px] font-bold bg-white/15 hover:bg-white/25 text-white px-2.5 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              ☁️ Cotton (Black)
            </button>
            <button 
              type="button" 
              onClick={() => applyPreset('Ground Nuts', 'Red', 32, 62, 40, 8, 35, 4)}
              className="text-[11px] font-bold bg-white/15 hover:bg-white/25 text-white px-2.5 py-1.5 rounded-xl transition-all border border-white/10 text-left"
            >
              🥜 Groundnuts (Red)
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Left (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border-2 border-indigo-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-indigo-100 pb-3">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-indigo-950">
                Crop & Soil Parameters
              </h2>
              <p className="text-xs text-slate-500 font-medium">Calibrated to Fertilizer.csv ranges (25–38°C Temp, 50–72% Hum, 25–65% Moist)</p>
            </div>
            <button
              onClick={() => setForm({ Temperature: 28, Humidity: 60, Moisture: 35, Soil_Type: 'Loamy', Crop_Type: 'Wheat', Nitrogen: 22, Potassium: 8, Phosphorous: 18 })}
              className="text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200 flex items-center gap-1"
            >
              <RotateCcw size={13} /> Reset Defaults
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* 1. Crop Selector (11 Crops) */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-indigo-950 uppercase tracking-wider">
                1. Select Target Crop ({cropTypes.length} Varieties)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {cropTypes.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setForm({...form, Crop_Type: c.id})}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between ${
                      form.Crop_Type === c.id
                        ? 'bg-indigo-700 text-white shadow-md ring-2 ring-indigo-700 font-black scale-[1.02]'
                        : 'bg-indigo-50/70 text-indigo-950 hover:bg-indigo-100 border border-indigo-200'
                    }`}
                  >
                    <span>{c.label}</span>
                    {form.Crop_Type === c.id && <CheckCircle2 size={14} className="text-amber-300 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Soil Type Selector (5 Soils) */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-indigo-950 uppercase tracking-wider">
                2. Select Soil Type ({soilTypes.length} Types)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {soilTypes.map(st => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setForm({...form, Soil_Type: st.id})}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border text-center transition-all ${
                      form.Soil_Type === st.id
                        ? 'border-indigo-600 bg-indigo-100 text-indigo-950 ring-2 ring-indigo-500 font-black shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Climate & Soil Moisture Sliders */}
            <div className="space-y-3 pt-1">
              <label className="block text-xs font-black text-indigo-950 uppercase tracking-wider">
                3. Microclimate & Moisture Sliders
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* Temperature (25-38°C) */}
                <div className="bg-rose-50 p-3.5 rounded-2xl border border-rose-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-rose-950">Temperature</span>
                    <span className="text-sm font-black text-rose-700">{form.Temperature}°C</span>
                  </div>
                  <input 
                    type="range" 
                    min="25" 
                    max="38" 
                    step="1"
                    value={form.Temperature} 
                    onChange={(e) => setForm({...form, Temperature: Number(e.target.value)})}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-rose-800 font-semibold mt-0.5">
                    <span>25°C</span>
                    <span className="font-bold text-rose-950">Range: 25–38°C</span>
                    <span>38°C</span>
                  </div>
                </div>

                {/* Humidity (50-72%) */}
                <div className="bg-sky-50 p-3.5 rounded-2xl border border-sky-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-sky-950">Humidity</span>
                    <span className="text-sm font-black text-sky-700">{form.Humidity}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="50" 
                    max="72" 
                    step="1"
                    value={form.Humidity} 
                    onChange={(e) => setForm({...form, Humidity: Number(e.target.value)})}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-sky-800 font-semibold mt-0.5">
                    <span>50%</span>
                    <span className="font-bold text-sky-950">Range: 50–72%</span>
                    <span>72%</span>
                  </div>
                </div>

                {/* Moisture (25-65%) */}
                <div className="bg-teal-50 p-3.5 rounded-2xl border border-teal-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-teal-950">Soil Moisture</span>
                    <span className="text-sm font-black text-teal-700">{form.Moisture}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="25" 
                    max="65" 
                    step="1"
                    value={form.Moisture} 
                    onChange={(e) => setForm({...form, Moisture: Number(e.target.value)})}
                    className="w-full accent-teal-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-teal-800 font-semibold mt-0.5">
                    <span>25%</span>
                    <span className="font-bold text-teal-950">Range: 25–65%</span>
                    <span>65%</span>
                  </div>
                </div>

              </div>
            </div>

            {/* 4. Soil N-P-K Inputs (Collapsible Precision Inputs) */}
            <div className="border border-indigo-100 rounded-2xl p-4 bg-indigo-50/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
                  <FlaskConical size={14} className="text-indigo-600" />
                  Soil Available N-P-K Nutrients (kg/ha)
                </span>
                <button
                  type="button"
                  onClick={() => setShowAdvancedNPK(!showAdvancedNPK)}
                  className="text-[11px] font-extrabold text-indigo-700 hover:text-indigo-900 bg-white px-2 py-0.5 rounded-md border border-indigo-200"
                >
                  {showAdvancedNPK ? 'Hide NPK Sliders' : 'Customize NPK'}
                </button>
              </div>

              {showAdvancedNPK && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 animate-in fade-in duration-200">
                  
                  {/* Nitrogen (4-42) */}
                  <div className="bg-white p-3 rounded-xl border border-indigo-200">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] font-bold text-slate-700">Nitrogen (N)</span>
                      <span className="text-xs font-black text-indigo-700">{form.Nitrogen}</span>
                    </div>
                    <input 
                      type="range" 
                      min="4" 
                      max="42" 
                      value={form.Nitrogen} 
                      onChange={(e) => setForm({...form, Nitrogen: Number(e.target.value)})}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] text-slate-500 font-semibold mt-0.5">
                      <span>4</span>
                      <span>Range: 4–42</span>
                      <span>42</span>
                    </div>
                  </div>

                  {/* Phosphorous (0-42) */}
                  <div className="bg-white p-3 rounded-xl border border-indigo-200">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] font-bold text-slate-700">Phosphorous (P)</span>
                      <span className="text-xs font-black text-indigo-700">{form.Phosphorous}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="42" 
                      value={form.Phosphorous} 
                      onChange={(e) => setForm({...form, Phosphorous: Number(e.target.value)})}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] text-slate-500 font-semibold mt-0.5">
                      <span>0</span>
                      <span>Range: 0–42</span>
                      <span>42</span>
                    </div>
                  </div>

                  {/* Potassium (0-19) */}
                  <div className="bg-white p-3 rounded-xl border border-indigo-200">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] font-bold text-slate-700">Potassium (K)</span>
                      <span className="text-xs font-black text-indigo-700">{form.Potassium}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="19" 
                      value={form.Potassium} 
                      onChange={(e) => setForm({...form, Potassium: Number(e.target.value)})}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] text-slate-500 font-semibold mt-0.5">
                      <span>0</span>
                      <span>Range: 0–19</span>
                      <span>19</span>
                    </div>
                  </div>

                </div>
              )}
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-black py-4 px-6 rounded-2xl transition-all shadow-lg flex justify-center items-center gap-2 text-base hover:scale-[1.01]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Evaluating 100,000 Trial Decision Trees...</span>
                </div>
              ) : (
                <>
                  <Sparkles size={18} className="text-amber-300" />
                  <span>Calculate Fertilizer Dosage Plan</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Results Card Right (5 cols) */}
        <div className="lg:col-span-5 flex flex-col">
          {loading ? (
            <AgriLoader 
              title="Calculating Fertilizer Dosages"
              subtitle="Analyzing Soil Chemistry, Moisture & Crop Nutrient Uptake"
              theme="indigo"
              iconType="fertilizer"
              steps={[
                "Scanning Soil Available N-P-K Nutrients",
                "Evaluating Crop Nutrient Demand Curve",
                "Computing Basal & Top-Dressing Dosage Splits",
                "Generating Tailored Application Schedule"
              ]}
            />
          ) : result && (result.recommended_fertilizer || result.predicted_fertilizer) ? (
            <div className="bg-gradient-to-br from-indigo-800 via-indigo-900 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-indigo-500 flex flex-col justify-between flex-1 animate-in zoom-in-95 duration-200">
              
              <div>
                <div className="flex items-center justify-between">
                  <span className="bg-amber-400 text-indigo-950 text-xs font-black uppercase px-3 py-1 rounded-full inline-block shadow-sm">
                    Recommended Fertilizer
                  </span>
                  <span className="bg-white/20 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                    100K Trial Model
                  </span>
                </div>

                <div className="text-center my-6 bg-white/10 rounded-2xl p-5 border border-white/10">
                  <span className="text-xs text-indigo-200 font-bold block uppercase">Recommended for {form.Crop_Type}</span>
                  <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white mt-1">
                    🧪 {fertDetails.name}
                  </h3>
                  <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-300/40 text-xs font-black px-3 py-1 rounded-full mt-2">
                    NPK Grade: {fertDetails.npk_ratio}
                  </span>
                  <p className="text-indigo-100 text-xs mt-3 leading-relaxed font-medium max-w-sm mx-auto">
                    {fertDetails.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="bg-white/15 p-3.5 rounded-2xl border border-white/10">
                    <span className="text-[11px] text-amber-300 font-black uppercase block flex items-center gap-1">
                      <ShieldCheck size={13} /> Recommended Dosage per Acre
                    </span>
                    <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                      {fertDetails.dosage}
                    </p>
                    <p className="text-[11px] text-indigo-200 mt-0.5">
                      <strong>Split Protocol:</strong> {fertDetails.splits}
                    </p>
                  </div>

                  <div className="bg-white/15 p-3.5 rounded-2xl border border-white/10">
                    <span className="text-[11px] text-amber-300 font-black uppercase block flex items-center gap-1">
                      <Calendar size={13} /> How & When to Apply
                    </span>
                    <p className="text-xs text-indigo-100 font-medium mt-0.5 leading-relaxed">
                      {fertDetails.application_guide}
                    </p>
                  </div>

                  <div className="bg-white/15 p-3 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
                    <span className="text-indigo-200 font-bold">Soil Compatibility</span>
                    <span className="text-white font-black">{form.Soil_Type} Soil ({form.Moisture}% Moisture)</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-indigo-400/40 flex items-center justify-between text-xs text-indigo-200 font-bold">
                <span className="flex items-center gap-1.5 text-amber-300">
                  <CheckCircle2 size={16} /> Agronomy Certified
                </span>
                <span>AgriHub Fertilizer AI</span>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-indigo-300 flex flex-col items-center justify-center text-center flex-1 shadow-sm min-h-[380px]">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-700 rounded-3xl flex items-center justify-center text-3xl mb-4">
                🧪
              </div>
              <h3 className="text-xl font-black text-indigo-950">Fertilizer Doctor is Ready</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-xs font-medium">
                Choose your crop from the 11 varieties and soil type on the left, then click <strong className="text-indigo-700">Calculate Fertilizer Dosage Plan</strong>.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}