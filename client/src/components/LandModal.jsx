import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, MapPin, Loader2 } from 'lucide-react';

const LandModal = ({ isOpen, onClose, landToEdit, userId, onSuccess }) => {
  const [formData, setFormData] = useState({
    plotName: '',
    areaInAcres: '',
    soilType: 'Loamy',
    district: '',
    state: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (landToEdit) {
      setFormData({
        plotName: landToEdit.plotName || '',
        areaInAcres: landToEdit.areaInAcres || '',
        soilType: landToEdit.soilType || 'Loamy',
        district: landToEdit.location?.district || '',
        state: landToEdit.location?.state || ''
      });
    } else {
      setFormData({
        plotName: '',
        areaInAcres: '',
        soilType: 'Loamy',
        district: '',
        state: ''
      });
    }
  }, [landToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      userId,
      plotName: formData.plotName,
      areaInAcres: Number(formData.areaInAcres),
      soilType: formData.soilType,
      location: {
        district: formData.district,
        state: formData.state
      }
    };

    try {
      if (landToEdit) {
        // Update existing plot
        await axios.put(`http://localhost:5000/api/lands/${landToEdit._id}`, payload);
      } else {
        // Create new plot
        await axios.post('http://localhost:5000/api/lands', payload);
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error saving land:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative">
        <div className="bg-agriLight p-4 border-b border-green-100 flex justify-between items-center">
          <h3 className="font-bold text-agriDark flex items-center gap-2">
            <MapPin className="text-agriGreen" /> {landToEdit ? 'Edit Plot' : 'Register New Plot'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Plot Name</label>
            <input 
              required 
              type="text" 
              value={formData.plotName} 
              onChange={(e) => setFormData({...formData, plotName: e.target.value})} 
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none" 
              placeholder="e.g., South Field"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Area (Acres)</label>
              <input 
                required 
                type="number" 
                value={formData.areaInAcres} 
                onChange={(e) => setFormData({...formData, areaInAcres: e.target.value})} 
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none" 
                placeholder="15"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Soil Type</label>
              <select 
                value={formData.soilType} 
                onChange={(e) => setFormData({...formData, soilType: e.target.value})} 
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none bg-white"
              >
                <option value="Loamy">Loamy</option>
                <option value="Clayey">Clayey</option>
                <option value="Sandy">Sandy</option>
                <option value="Black">Black</option>
                <option value="Red">Red</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">District</label>
              <input 
                required 
                type="text" 
                value={formData.district} 
                onChange={(e) => setFormData({...formData, district: e.target.value})} 
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none" 
                placeholder="Pune"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">State</label>
              <input 
                required 
                type="text" 
                value={formData.state} 
                onChange={(e) => setFormData({...formData, state: e.target.value})} 
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none" 
                placeholder="Maharashtra"
              />
            </div>
          </div>

          <button disabled={loading} type="submit" className="w-full bg-agriGreen hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors flex justify-center items-center gap-2 mt-4">
            {loading ? <Loader2 className="animate-spin" size={20} /> : (landToEdit ? 'Update Plot' : 'Save Plot')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LandModal;