import React, { useState, useEffect } from 'react';
import { X, MapPin, Loader2, Sparkles, Layers, Shield } from 'lucide-react';
import { storageService } from '../services/storageService';

const COLLECTION_KEY = 'agrihub_lands';

const LandModal = ({ isOpen, onClose, landToEdit, onSuccess }) => {
  const [formData, setFormData] = useState({
    plotName: '',
    areaInAcres: '',
    soilType: 'Loamy',
    district: '',
    state: '',
    currentCrop: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (landToEdit) {
      setFormData({
        plotName: landToEdit.plotName || landToEdit.name || '',
        areaInAcres: landToEdit.areaInAcres || landToEdit.area || '',
        soilType: landToEdit.soilType || 'Loamy',
        district: landToEdit.location?.district || '',
        state: landToEdit.location?.state || '',
        currentCrop: landToEdit.currentCrop || ''
      });
    } else {
      setFormData({
        plotName: '',
        areaInAcres: '',
        soilType: 'Loamy',
        district: '',
        state: '',
        currentCrop: ''
      });
    }
  }, [landToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      plotName: formData.plotName.trim() || 'New Farm Plot',
      name: formData.plotName.trim() || 'New Farm Plot',
      areaInAcres: Number(formData.areaInAcres) || 1,
      area: `${formData.areaInAcres} Acres`,
      soilType: formData.soilType,
      currentCrop: formData.currentCrop.trim() || 'Unassigned',
      location: {
        district: formData.district || 'Pune',
        state: formData.state || 'Maharashtra',
        lat: 18.52,
        lon: 73.85
      },
      healthScore: Math.floor(Math.random() * 15) + 85,
      status: 'Active Farm'
    };

    try {
      if (landToEdit && landToEdit._id) {
        await storageService.update(COLLECTION_KEY, landToEdit._id, payload);
      } else {
        await storageService.add(COLLECTION_KEY, payload);
      }
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error("Error saving land:", error);
    } finally {
      setLoading(false);
    }
  };

  const soilTypes = [
    { label: 'Loamy', desc: 'Balanced & Fertile', color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
    { label: 'Clayey', desc: 'High Moisture Retention', color: 'bg-amber-900/10 text-amber-900 border-amber-300' },
    { label: 'Sandy', desc: 'Quick Draining', color: 'bg-harvest-50 text-harvest-900 border-harvest-300' },
    { label: 'Black', desc: 'Rich in Iron & Lime', color: 'bg-slate-900/10 text-slate-900 border-slate-300' },
    { label: 'Red', desc: 'Porous & Acidic', color: 'bg-rose-50 text-rose-900 border-rose-300' }
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-emerald-100 transform transition-all">
        
        {/* Header banner */}
        <div className="bg-gradient-to-r from-forest-900 via-forest-850 to-emerald-800 p-6 text-white relative">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/15 backdrop-blur-md rounded-2xl border border-white/10">
                <MapPin className="text-emerald-300" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight">
                  {landToEdit ? 'Edit Farm Plot' : 'Register New Farm Plot'}
                </h3>
                <p className="text-emerald-100 text-xs mt-0.5 font-medium">
                  Configure soil characteristics and plot boundaries
                </p>
              </div>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-white/20 rounded-full transition-colors text-white/80 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Plot / Farm Name
            </label>
            <input 
              required 
              type="text" 
              value={formData.plotName} 
              onChange={(e) => setFormData({...formData, plotName: e.target.value})} 
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-800 font-bold placeholder-slate-400 bg-slate-50/80" 
              placeholder="e.g., North Sunflower Ridge"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Area (Acres)
              </label>
              <input 
                required 
                type="number" 
                step="0.1"
                value={formData.areaInAcres} 
                onChange={(e) => setFormData({...formData, areaInAcres: e.target.value})} 
                className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-800 font-bold placeholder-slate-400 bg-slate-50/80" 
                placeholder="10.5"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Currently Planted Crop
              </label>
              <input 
                type="text" 
                value={formData.currentCrop} 
                onChange={(e) => setFormData({...formData, currentCrop: e.target.value})} 
                className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-800 font-bold placeholder-slate-400 bg-slate-50/80" 
                placeholder="e.g., Wheat / Rice / Mustard"
              />
            </div>
          </div>

          {/* Soil selection pills */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Soil Classification
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {soilTypes.map(st => (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => setFormData({...formData, soilType: st.label})}
                  className={`p-2.5 rounded-xl border text-center transition-all text-xs font-bold ${
                    formData.soilType === st.label
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/20 shadow-sm font-black'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <div>{st.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                District / Region
              </label>
              <input 
                required 
                type="text" 
                value={formData.district} 
                onChange={(e) => setFormData({...formData, district: e.target.value})} 
                className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-800 font-bold placeholder-slate-400 bg-slate-50/80" 
                placeholder="e.g., Pune"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                State
              </label>
              <input 
                required 
                type="text" 
                value={formData.state} 
                onChange={(e) => setFormData({...formData, state: e.target.value})} 
                className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-800 font-bold placeholder-slate-400 bg-slate-50/80" 
                placeholder="e.g., Maharashtra"
              />
            </div>
          </div>

          <div className="pt-2 flex gap-3">
            <button 
              type="button" 
              onClick={onClose}
              className="w-1/3 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold py-3.5 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button 
              disabled={loading} 
              type="submit" 
              className="w-2/3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-emerald-600/30 flex justify-center items-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : (
                <>
                  <Sparkles size={18} className="text-amber-300" />
                  {landToEdit ? 'Save Plot Changes' : 'Register Plot'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LandModal;