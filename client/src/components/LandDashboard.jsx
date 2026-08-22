import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  MapPin, 
  Plus, 
  Trash2, 
  Edit3, 
  Sparkles, 
  Layers, 
  CheckCircle, 
  Activity, 
  Compass, 
  TrendingUp,
  Search,
  CloudSun,
  ShieldCheck
} from 'lucide-react';
import { storageService } from '../services/storageService';
import LandModal from './LandModal';
import CropPredictorModal from './CropPredictorModal';

const COLLECTION_KEY = 'agrihub_lands';

export default function LandDashboard() {
  const [lands, setLands] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSoilFilter, setSelectedSoilFilter] = useState('All');
  
  // Modal states
  const [isLandModalOpen, setIsLandModalOpen] = useState(false);
  const [landToEdit, setLandToEdit] = useState(null);
  
  const [isPredictorOpen, setIsPredictorOpen] = useState(false);
  const [selectedLandForPrediction, setSelectedLandForPrediction] = useState(null);

  const loadLands = () => {
    storageService.getAll(COLLECTION_KEY)
      .then((data) => setLands(data || []))
      .catch((err) => console.error("Error loading lands:", err));
  };

  useEffect(() => {
    loadLands();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this farm plot?")) {
      storageService.remove(COLLECTION_KEY, id)
        .then(() => {
          setLands((prev) => prev.filter((item) => item._id !== id));
        })
        .catch((err) => console.error("Error deleting land:", err));
    }
  };

  const handleEdit = (land) => {
    setLandToEdit(land);
    setIsLandModalOpen(true);
  };

  const handleAddNew = () => {
    setLandToEdit(null);
    setIsLandModalOpen(true);
  };

  const handleOpenPredictor = (land) => {
    setSelectedLandForPrediction(land);
    setIsPredictorOpen(true);
  };

  // Metrics calculation
  const totalPlots = lands.length;
  const totalAcreage = lands.reduce((acc, curr) => acc + (Number(curr.areaInAcres) || parseFloat(curr.area) || 0), 0);
  const soilTypesCount = new Set(lands.map(l => l.soilType || 'Loamy')).size;

  // Filtered list
  const filteredLands = lands.filter(land => {
    const name = (land.plotName || land.name || '').toLowerCase();
    const loc = `${land.location?.district || ''} ${land.location?.state || ''}`.toLowerCase();
    const crop = (land.currentCrop || '').toLowerCase();
    const matchesSearch = name.includes(searchQuery.toLowerCase()) || loc.includes(searchQuery.toLowerCase()) || crop.includes(searchQuery.toLowerCase());
    const matchesSoil = selectedSoilFilter === 'All' || land.soilType === selectedSoilFilter;
    return matchesSearch && matchesSoil;
  });

  const getSoilBadgeStyle = (soil) => {
    switch (soil?.toLowerCase()) {
      case 'black': return 'bg-slate-900/90 text-slate-100 border-slate-700';
      case 'clayey':
      case 'clay': return 'bg-amber-900/80 text-amber-100 border-amber-700';
      case 'sandy': return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'red': return 'bg-rose-100 text-rose-800 border-rose-300';
      default: return 'bg-emerald-100 text-emerald-900 border-emerald-300';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner & Quick Metrics */}
      <div className="bg-gradient-to-br from-forest-900 via-forest-850 to-slate-950 rounded-3xl p-8 text-white shadow-xl shadow-forest-950/20 relative overflow-hidden border border-emerald-500/20">
        {/* Background decorative ambient lighting */}
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-64 h-64 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute right-1/4 bottom-0 w-48 h-48 bg-harvest-500/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-500/25 text-emerald-300 text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 border border-emerald-400/30 shadow-2xs">
                <Compass size={14} className="text-emerald-400" /> Geotagged Farm Cadastre
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Land & Farm Holdings
            </h1>
            <p className="text-emerald-200/80 text-sm mt-1 max-w-xl font-medium">
              Track multi-plot acreage, soil classifications, health scores, and trigger instant AI crop optimization.
            </p>
          </div>

          <button
            onClick={handleAddNew}
            className="bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-forest-950 font-black px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-500/25 flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <Plus size={18} className="stroke-[3]" /> Register New Plot
          </button>
        </div>

        {/* Quick Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-emerald-800/60">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/15 transition-all">
            <span className="text-xs font-bold text-emerald-200 block uppercase tracking-wider">Active Plots</span>
            <div className="text-2xl sm:text-3xl font-black text-white mt-1">{totalPlots}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/15 transition-all">
            <span className="text-xs font-bold text-emerald-200 block uppercase tracking-wider">Total Acreage</span>
            <div className="text-2xl sm:text-3xl font-black text-harvest-400 mt-1">{totalAcreage.toFixed(1)} <span className="text-sm text-emerald-100 font-normal">Acres</span></div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/15 transition-all">
            <span className="text-xs font-bold text-emerald-200 block uppercase tracking-wider">Soil Diversity</span>
            <div className="text-2xl sm:text-3xl font-black text-azure-300 mt-1">{soilTypesCount} <span className="text-sm text-emerald-100 font-normal">Types</span></div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/15 transition-all">
            <span className="text-xs font-bold text-emerald-200 block uppercase tracking-wider">Avg. Health Vigor</span>
            <div className="text-2xl sm:text-3xl font-black text-emerald-300 mt-1">94% <span className="text-xs text-emerald-200 font-normal">Optimal</span></div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search plot, location, or crop..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none text-slate-800 placeholder-slate-400 transition-all"
          />
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
        </div>

        {/* Soil Filter Chips */}
        <div className="flex gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {['All', 'Loamy', 'Clayey', 'Black', 'Sandy', 'Red'].map((soil) => (
            <button
              key={soil}
              onClick={() => setSelectedSoilFilter(soil)}
              className={`text-xs font-bold px-3.5 py-2 rounded-xl transition-all whitespace-nowrap ${
                selectedSoilFilter === soil
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25 ring-1 ring-emerald-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-800'
              }`}
            >
              {soil}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Farm Plots */}
      {filteredLands.length === 0 ? (
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-12 text-center border border-dashed border-slate-300">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
            <Sprout size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-800">No Farm Plots Found</h3>
          <p className="text-slate-500 text-sm mt-1 max-w-sm mx-auto">
            {searchQuery ? "No plots match your active search filters. Try clearing or searching another term." : "Start by registering your first agricultural plot to enable AI crop intelligence."}
          </p>
          <button
            onClick={handleAddNew}
            className="mt-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 transition-all text-sm"
          >
            + Register First Plot
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLands.map((land) => {
            const acreVal = land.areaInAcres || parseFloat(land.area) || 5;
            const healthScore = land.healthScore || 92;
            const cropName = land.currentCrop || 'Not Assigned';

            return (
              <div 
                key={land._id} 
                className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-0.5"
              >
                {/* Card Top Banner */}
                <div className="bg-gradient-to-r from-slate-900 via-forest-900 to-slate-950 p-5 text-white flex justify-between items-start relative border-b border-emerald-500/10">
                  <div>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border ${getSoilBadgeStyle(land.soilType)} inline-block mb-2 shadow-2xs`}>
                      {land.soilType || 'Loamy'} Soil
                    </span>
                    <h3 className="text-lg font-black tracking-tight group-hover:text-emerald-300 transition-colors">
                      {land.plotName || land.name}
                    </h3>
                    <p className="text-slate-300 text-xs flex items-center gap-1 mt-1 font-medium">
                      <MapPin size={13} className="text-emerald-400" />
                      {land.location?.district || 'District'}, {land.location?.state || 'State'}
                    </p>
                  </div>

                  {/* Actions dropdown/buttons */}
                  <div className="flex items-center gap-1 bg-white/10 rounded-xl p-1 backdrop-blur-xs">
                    <button 
                      onClick={() => handleEdit(land)}
                      className="p-1.5 hover:bg-white/20 text-slate-300 hover:text-white rounded-lg transition-colors"
                      title="Edit Plot"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button 
                      onClick={() => handleDelete(land._id)}
                      className="p-1.5 hover:bg-rose-500/30 text-slate-300 hover:text-rose-300 rounded-lg transition-colors"
                      title="Delete Plot"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  
                  {/* Acreage & Current Crop */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-emerald-50/80 p-3.5 rounded-2xl border border-emerald-100">
                      <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">Plot Area</span>
                      <span className="text-xl font-black text-emerald-950">{acreVal} <span className="text-xs font-semibold text-emerald-700">Acres</span></span>
                    </div>

                    <div className="bg-harvest-50/80 p-3.5 rounded-2xl border border-harvest-200">
                      <span className="text-[11px] font-bold text-harvest-800 uppercase tracking-wider block">Active Crop</span>
                      <span className="text-sm font-black text-harvest-950 truncate block mt-0.5" title={cropName}>
                        🌱 {cropName}
                      </span>
                    </div>
                  </div>

                  {/* Health meter */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                      <span className="flex items-center gap-1">
                        <Activity size={14} className="text-emerald-500" /> Soil Vigor Score
                      </span>
                      <span className="text-emerald-700 font-black">{healthScore}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500 shadow-2xs"
                        style={{ width: `${healthScore}%` }}
                      />
                    </div>
                  </div>

                  {/* ML Predictor Trigger button */}
                  <button
                    onClick={() => handleOpenPredictor(land)}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black py-3 rounded-2xl shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 text-sm transition-all hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <Sparkles size={16} className="text-amber-300" /> Run AI Predictor
                  </button>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      <LandModal
        isOpen={isLandModalOpen}
        onClose={() => setIsLandModalOpen(false)}
        landToEdit={landToEdit}
        onSuccess={loadLands}
      />

      <CropPredictorModal
        isOpen={isPredictorOpen}
        onClose={() => setIsPredictorOpen(false)}
        land={selectedLandForPrediction}
        onSuccess={loadLands}
      />

    </div>
  );
}