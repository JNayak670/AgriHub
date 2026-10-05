import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  MapPin, 
  Plus, 
  Trash2, 
  Edit3, 
  Sparkles, 
  Search
} from 'lucide-react';
import { storageService } from '../services/storageService';
import { getCropLabelWithIcon } from '../constants/cropIcons';
import LandModal from './LandModal';
import CropPredictorModal from './CropPredictorModal';
import { useLanguage } from '../context/LanguageContext';

const COLLECTION_KEY = 'agrihub_lands';

export default function LandDashboard() {
  const { t } = useLanguage();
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
    if (window.confirm(t('common.confirmDelete'))) {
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

  // Filtered list
  const filteredLands = lands.filter(land => {
    const name = (land.plotName || land.name || '').toLowerCase();
    const loc = `${land.location?.district || ''} ${land.location?.state || ''}`.toLowerCase();
    const crop = (land.currentCrop || '').toLowerCase();
    const matchesSearch = name.includes(searchQuery.toLowerCase()) || loc.includes(searchQuery.toLowerCase()) || crop.includes(searchQuery.toLowerCase());
    const matchesSoil = selectedSoilFilter === 'All' || land.soilType === selectedSoilFilter;
    return matchesSearch && matchesSoil;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div translate="no" className="notranslate bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-emerald-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-emerald-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-emerald-400 inline-block mb-2">
            {t('dashboard.badge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t('dashboard.title')}
          </h1>
          <p translate="no" className="notranslate text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            {t('dashboard.desc')}
          </p>
        </div>

        <button
          onClick={handleAddNew}
          className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black px-6 py-3.5 rounded-2xl shadow-lg flex items-center gap-2 text-sm sm:text-base transition-all hover:scale-105 cursor-pointer"
        >
          <Plus size={20} className="stroke-[3]" /> {t('dashboard.btnAdd')}
        </button>
      </div>

      {/* Top 2 Simple Stat Badges */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-200 text-center">
          <span className="text-xs font-bold text-emerald-800 uppercase block">Total Plots</span>
          <span className="text-2xl sm:text-3xl font-black text-emerald-950 mt-0.5 block">{totalPlots}</span>
        </div>
        <div className="bg-amber-50 rounded-2xl p-4 border-2 border-amber-200 text-center">
          <span className="text-xs font-bold text-amber-800 uppercase block">Total Land Area</span>
          <span className="text-2xl sm:text-3xl font-black text-amber-950 mt-0.5 block">{totalAcreage.toFixed(1)} Acres</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 bg-white p-4 rounded-2xl border-2 border-emerald-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search plot name or crop..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-emerald-50/50 border border-emerald-200 rounded-xl text-xs sm:text-sm font-bold text-slate-800 outline-none"
          />
          <Search className="absolute left-3 top-3 text-slate-400" size={16} />
        </div>

        {/* Soil Filter Chips */}
        <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {['All', 'Loamy', 'Clayey', 'Black', 'Sandy', 'Red'].map((soil) => (
            <button
              key={soil}
              onClick={() => setSelectedSoilFilter(soil)}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all whitespace-nowrap ${
                selectedSoilFilter === soil
                  ? 'bg-emerald-700 text-white font-black'
                  : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              {soil}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Farm Plots */}
      {filteredLands.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border-2 border-dashed border-emerald-300 space-y-3">
          <span className="text-4xl block">🌱</span>
          <h3 className="text-lg font-black text-emerald-950">No Farm Plots Found</h3>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xs mx-auto">
            Click the button below to add your first farm plot.
          </p>
          <button
            onClick={handleAddNew}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-6 py-2.5 rounded-xl shadow-md text-xs sm:text-sm"
          >
            + Add First Plot
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLands.map((land) => {
            const acreVal = land.areaInAcres || parseFloat(land.area) || 5;
            const cropName = land.currentCrop || 'Not Assigned';

            return (
              <div 
                key={land._id} 
                className="bg-white rounded-3xl border-2 border-emerald-200 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
              >
                {/* Top Header */}
                <div className="bg-emerald-50 p-4 border-b border-emerald-200 flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-200 text-emerald-950 border border-emerald-300 inline-block mb-1">
                      {land.soilType || 'Loamy'} Soil
                    </span>
                    <h3 className="text-lg font-black text-emerald-950">
                      {land.plotName || land.name}
                    </h3>
                    <p className="text-slate-600 text-xs flex items-center gap-1 mt-0.5 font-bold">
                      <MapPin size={12} className="text-emerald-600" />
                      {land.location?.district || 'District'}, {land.location?.state || 'State'}
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => handleEdit(land)}
                      className="p-1.5 hover:bg-emerald-200 text-slate-600 rounded-lg"
                      title="Edit Plot"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button 
                      onClick={() => handleDelete(land._id)}
                      className="p-1.5 hover:bg-rose-100 text-rose-600 rounded-lg"
                      title="Delete Plot"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase block">Area</span>
                      <span className="text-lg font-black text-emerald-950">{acreVal} Acres</span>
                    </div>

                    <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-100">
                      <span className="text-[10px] font-bold text-amber-800 uppercase block">Active Crop</span>
                      <span className="text-xs font-black text-amber-950 truncate block mt-1" title={cropName}>
                        {getCropLabelWithIcon(cropName)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenPredictor(land)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-2.5 rounded-xl shadow-xs flex items-center justify-center gap-1.5 text-xs sm:text-sm transition-all"
                  >
                    <span>🌾</span> Check Best Crop for this Plot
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