import React, { useState } from 'react';
import axios from 'axios';
import { X, Sprout, Loader2, CloudRain } from 'lucide-react';

const CropPredictorModal = ({ isOpen, onClose, land, onSuccess }) => {
  const [formData, setFormData] = useState({ N: '', P: '', K: '', ph: '', rainfall: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  if (!isOpen || !land) return null;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post('http://localhost:5000/api/prediction/recommend', {
        landId: land._id,
        N: Number(formData.N),
        P: Number(formData.P),
        K: Number(formData.K),
        ph: Number(formData.ph),
        rainfall: Number(formData.rainfall)
      });
      
      setResult(response.data);
      onSuccess(); // Triggers a refresh of the dashboard
    } catch (error) {
      setResult({ error: "Prediction failed. Ensure backend services are running." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-agriLight p-4 border-b border-green-100 flex justify-between items-center">
          <h3 className="font-bold text-agriDark flex items-center gap-2">
            <Sprout className="text-agriGreen" /> Smart Predictor
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          <p className="text-sm text-gray-500 mb-4">
            Enter soil readings for <strong className="text-agriDark">{land.plotName}</strong>. Live weather will be fetched automatically.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Nitrogen (N)</label>
                <input required type="number" name="N" onChange={handleChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Phosphorus (P)</label>
                <input required type="number" name="P" onChange={handleChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Potassium (K)</label>
                <input required type="number" name="K" onChange={handleChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Soil pH</label>
                <input required type="number" step="0.1" name="ph" onChange={handleChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Rainfall (mm)</label>
                <input required type="number" name="rainfall" onChange={handleChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-agriGreen outline-none" />
              </div>
            </div>

            {/* Results Display */}
            {result && !result.error && (
              <div className="bg-green-50 border border-green-200 p-4 rounded-xl mt-4">
                <p className="text-sm text-green-800 text-center">Recommended Crop:</p>
                <p className="text-2xl font-black text-agriDark text-center uppercase tracking-wider">{result.recommendedCrop}</p>
                <p className="text-xs text-center text-gray-500 mt-2 flex justify-center items-center gap-1">
                  <CloudRain size={14}/> Live Weather Used: {result.liveWeatherUsed.temperature}°C
                </p>
              </div>
            )}
            
            {result && result.error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{result.error}</div>
            )}

            <button disabled={loading} type="submit" className="w-full bg-agriGreen hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors flex justify-center items-center gap-2 mt-4">
              {loading ? <Loader2 className="animate-spin" size={20} /> : "Run ML Model"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CropPredictorModal;