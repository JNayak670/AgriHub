import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  Sparkles, 
  Sprout, 
  MapPin, 
  Droplets, 
  Clock, 
  Layers, 
  CheckCircle2, 
  Loader2, 
  Sun, 
  CloudRain, 
  Activity,
  ArrowRight
} from 'lucide-react';
import { apiService } from '../services/apiService';

export default function Calendar() {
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
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-azure-900 via-forest-900 to-slate-950 rounded-3xl p-8 text-white shadow-xl shadow-azure-950/20 relative overflow-hidden border border-azure-500/20">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-azure-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-azure-500/25 text-azure-300 text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 border border-azure-400/30 shadow-2xs">
                <CalendarIcon size={14} className="text-amber-300" /> Agro-Climatic Sowing & Harvesting Cycles
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Crop Calendar & Timelines
            </h1>
            <p className="text-azure-200/80 text-sm mt-1 max-w-xl font-medium">
              Accurate seasonal calendars detailing sowing windows, critical irrigation phases, crop cycle duration, and peak harvest periods for each Indian agro-zone.
            </p>
          </div>
        </div>
      </div>

      {/* Selectors Bar */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Region Chips */}
          <div className="w-full md:w-auto">
            <span className="text-xs font-black text-slate-700 uppercase tracking-wider block mb-2">
              Select Agro-Region:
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
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    form.region === r
                      ? 'bg-gradient-to-r from-azure-600 to-teal-600 text-white shadow-md shadow-azure-600/30 scale-[1.02] ring-1 ring-azure-600'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-800'
                  }`}
                >
                  📍 {r}
                </button>
              ))}
            </div>
          </div>

          {/* Crop Chips */}
          <div className="w-full md:w-auto">
            <span className="text-xs font-black text-slate-700 uppercase tracking-wider block mb-2">
              Select Target Crop:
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
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    form.crop === c
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/30 scale-[1.02] ring-1 ring-emerald-600'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-800'
                  }`}
                >
                  🌱 {c}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Results Display */}
      {result ? (
        <div className="space-y-6">
          
          {/* Top Banner Result Card */}
          <div className="bg-gradient-to-r from-slate-900 via-forest-900 to-slate-950 rounded-3xl p-8 text-white border border-emerald-500/20 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-black uppercase text-azure-300 bg-azure-500/20 px-3 py-1 rounded-full border border-azure-400/30">
                  {result.Region} • {result.Season} Season
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                🌱 {result.Crop} Cultivation Cycle
              </h2>
              <p className="text-slate-300 text-xs mt-1 font-medium">
                Optimal duration: <strong className="text-harvest-300">{result["Duration (Days)"]}</strong> from seed placement to final harvest
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[180px]">
              <span className="text-[11px] text-azure-200 uppercase font-bold block">Water Requirement</span>
              <span className="text-lg font-black text-cyan-300 mt-0.5 flex items-center justify-center gap-1">
                <Droplets size={18} /> {result["Water Requirement"] || "800 - 1200 mm"}
              </span>
            </div>
          </div>

          {/* Timeline Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Sowing Window */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all">
              <div>
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl w-fit mb-4 shadow-2xs">
                  <Sprout size={24} />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Stage 1: Placement</span>
                <h3 className="text-xl font-black text-slate-900 mt-1">Sowing Window</h3>
                <p className="text-base font-bold text-emerald-800 mt-2 bg-emerald-50/80 p-3 rounded-xl border border-emerald-100">
                  🗓️ {result["Sowing Time"]}
                </p>
              </div>
              <span className="text-xs text-slate-500 mt-4 block">Best Soil: <strong className="text-slate-800">{result["Best Soil"]}</strong></span>
            </div>

            {/* Card 2: Critical Growth Stages */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all">
              <div>
                <div className="p-3 bg-harvest-50 text-harvest-600 rounded-2xl w-fit mb-4 shadow-2xs">
                  <Activity size={24} />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Stage 2: Maintenance</span>
                <h3 className="text-xl font-black text-slate-900 mt-1">Critical Stages</h3>
                <p className="text-xs font-bold text-harvest-950 mt-2 bg-harvest-50/80 p-3 rounded-xl border border-harvest-200 leading-relaxed">
                  💧 {result["Critical Stages"] || "Vegetative Tiller, Flowering, Grain Filling"}
                </p>
              </div>
              <span className="text-xs text-slate-500 mt-4 block">Critical for irrigation scheduling</span>
            </div>

            {/* Card 3: Harvesting Window */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all">
              <div>
                <div className="p-3 bg-azure-50 text-azure-600 rounded-2xl w-fit mb-4 shadow-2xs">
                  <Sun size={24} />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Stage 3: Harvest</span>
                <h3 className="text-xl font-black text-slate-900 mt-1">Peak Harvest</h3>
                <p className="text-base font-bold text-azure-800 mt-2 bg-azure-50/80 p-3 rounded-xl border border-azure-100">
                  🌾 {result["Harvesting Time"]}
                </p>
              </div>
              <span className="text-xs text-slate-500 mt-4 block">Store grain below 12% moisture</span>
            </div>

          </div>

        </div>
      ) : (
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-12 text-center border border-slate-200 shadow-sm">
          <Loader2 className="animate-spin text-emerald-600 mx-auto mb-3" size={32} />
          <p className="text-slate-500 font-bold">Loading agricultural calendar...</p>
        </div>
      )}

    </div>
  );
}