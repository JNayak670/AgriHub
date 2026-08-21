import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, Thermometer, Leaf, Plus } from 'lucide-react';
import CropPredictorModal from './CropPredictorModal';
import LandModal from './LandModal';

const LandDashboard = () => {
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals States
  const [isPredictModalOpen, setIsPredictModalOpen] = useState(false);
  const [isLandModalOpen, setIsLandModalOpen] = useState(false);
  
  const [selectedLand, setSelectedLand] = useState(null);
  const [landToEdit, setLandToEdit] = useState(null);

  const userId = "64b5f8e2c3a14e001c8b4567"; 

  const fetchLands = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/lands/user/${userId}`);
      setLands(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching lands:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLands();
  }, []);

  if (loading) return <div className="p-8 text-agriDark font-bold">Loading your farm data...</div>;

  return (
    <div className="p-8"> 
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-agriDark">Farm Overview</h2>
        <button 
          onClick={() => { setLandToEdit(null); setIsLandModalOpen(true); }}
          className="bg-agriGreen hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus size={18} /> Add New Plot
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lands.map((land) => (
          <div key={land._id} className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
            
            <div className="bg-agriLight p-4 border-b border-green-100 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-agriDark">{land.plotName}</h3>
                <p className="text-sm text-green-700 flex items-center gap-1 mt-1">
                  <MapPin size={16} /> {land.location?.district}, {land.location?.state}
                </p>
              </div>
              <div className="bg-agriGreen text-white px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                {land.areaInAcres} Acres
              </div>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Leaf className="text-agriGreen" size={20} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Soil Type</p>
                    <p className="font-medium">{land.soilType}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Thermometer className="text-orange-400" size={20} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Status</p>
                    <p className="font-medium text-agriDark">{land.currentCrop || "Ready"}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-2">
                <button 
                  onClick={() => { setLandToEdit(land); setIsLandModalOpen(true); }}
                  className="flex-1 bg-agriLight text-agriDark font-semibold py-2 rounded-lg border border-green-200 hover:bg-green-100 transition-colors"
                >
                  Edit
                </button>
                <button 
                  onClick={() => { setSelectedLand(land); setIsPredictModalOpen(true); }}
                  className="flex-1 bg-agriGreen text-white font-semibold py-2 rounded-lg hover:bg-green-600 shadow-sm transition-colors"
                >
                  Predict Crop
                </button>
              </div>

            </div>
          </div>
        ))}

        {/* Register New Plot Card */}
        <div 
          onClick={() => { setLandToEdit(null); setIsLandModalOpen(true); }}
          className="bg-slate-50 border-2 border-dashed border-green-200 rounded-2xl flex flex-col items-center justify-center p-8 text-green-600 hover:bg-agriLight hover:border-agriGreen transition-colors cursor-pointer min-h-[250px]"
        >
          <div className="bg-white p-3 rounded-full shadow-sm mb-3">
            <MapPin size={24} className="text-agriGreen" />
          </div>
          <span className="font-bold">Register New Plot</span>
        </div>
      </div>

      {/* Modals */}
      <CropPredictorModal 
        isOpen={isPredictModalOpen} 
        onClose={() => setIsPredictModalOpen(false)} 
        land={selectedLand}
        onSuccess={fetchLands}
      />

      <LandModal 
        isOpen={isLandModalOpen}
        onClose={() => setIsLandModalOpen(false)}
        landToEdit={landToEdit}
        userId={userId}
        onSuccess={fetchLands}
      />

    </div>
  );
};

export default LandDashboard;