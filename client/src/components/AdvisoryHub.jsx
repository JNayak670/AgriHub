import React, { useState } from 'react';
import { Sprout, Calendar, Repeat, BookOpen } from 'lucide-react';

const AdvisoryHub = () => {
  const [activeSubTab, setActiveSubTab] = useState('preparation');

  // Soil & Crop Options
  const soilTypes = ['Clay', 'Sandy', 'Loamy', 'Silty'];
  const cropTypes = ['Wheat', 'Rice', 'Corn', 'Cotton', 'Sugarcane', 'Tomato', 'Potato'];

  // State for Land Prep
  const [prepSoil, setPrepSoil] = useState('Sandy');
  const [prepCrop, setPrepCrop] = useState('Sugarcane');

  // State for Seeds & Fertilizer
  const [seedCrop, setSeedCrop] = useState('Cotton');
  const [seedSoil, setSeedSoil] = useState('Sandy');

  // State for Crop Calendar
  const [calendarRegion, setCalendarRegion] = useState('South India');

  // State for Crop Rotation
  const [rotationCrop, setRotationCrop] = useState('Wheat');

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-3 mb-8 border-b pb-4">
        <button 
          onClick={() => setActiveSubTab('preparation')}
          className={`px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors ${activeSubTab === 'preparation' ? 'bg-agriGreen text-white shadow-sm' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
        >
          <BookOpen size={18} /> Land Preparation
        </button>
        <button 
          onClick={() => setActiveSubTab('seeds')}
          className={`px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors ${activeSubTab === 'seeds' ? 'bg-agriGreen text-white shadow-sm' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
        >
          <Sprout size={18} /> Seeds & Fertilizer
        </button>
        <button 
          onClick={() => setActiveSubTab('calendar')}
          className={`px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors ${activeSubTab === 'calendar' ? 'bg-agriGreen text-white shadow-sm' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
        >
          <Calendar size={18} /> Crop Calendar
        </button>
        <button 
          onClick={() => setActiveSubTab('rotation')}
          className={`px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors ${activeSubTab === 'rotation' ? 'bg-agriGreen text-white shadow-sm' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
        >
          <Repeat size={18} /> Crop Rotation
        </button>
      </div>

      {/* --- FEATURE 1: LAND PREPARATION GUIDE --- */}
      {activeSubTab === 'preparation' && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-agriGreen" size={32} />
            <h2 className="text-3xl font-bold text-gray-800">Land Preparation Guide</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 h-fit">
              <div className="bg-agriGreen text-white p-3 rounded-lg font-bold mb-4">Select Parameters</div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Soil Type</label>
                  <select value={prepSoil} onChange={(e) => setPrepSoil(e.target.value)} className="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-agriGreen bg-white">
                    {soilTypes.map(soil => <option key={soil} value={soil}>{soil}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Target Crop</label>
                  <select value={prepCrop} onChange={(e) => setPrepCrop(e.target.value)} className="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-agriGreen bg-white">
                    {cropTypes.map(crop => <option key={crop} value={crop}>{crop}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
                <div className="bg-agriGreen text-white p-4 font-bold text-lg">Preparation Steps</div>
                <div className="p-6">
                  <div className="bg-sky-50 border border-sky-200 text-sky-900 p-3 rounded-xl font-medium mb-6">
                    Land Preparation for {prepCrop} on {prepSoil} Soil
                  </div>
                  <div className="space-y-4">
                    {[
                      `Add organic matter and amendments tailored for ${prepSoil} soil structure`,
                      `Incorporate balanced compost or well-rotted manure`,
                      `Plow field to optimal depth based on root system of ${prepCrop}`,
                      `Manage moisture retention and drainage layers`,
                      `Install irrigation suited for target crop requirements`
                    ].map((step, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-agriGreen text-white flex items-center justify-center font-bold text-sm shrink-0">
                          {idx + 1}
                        </div>
                        <p className="text-gray-700 font-medium">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-cyan-100 overflow-hidden">
                <div className="bg-cyan-500 text-white p-4 font-bold text-lg">Soil Characteristics</div>
                <div className="p-6 text-gray-600 text-sm leading-relaxed">
                  {prepSoil} soil requires specific management regarding water retention, aeration, and nutrient uptake to maximize yield for {prepCrop}.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- FEATURE 2: SEED & FERTILIZER RECOMMENDATIONS --- */}
      {activeSubTab === 'seeds' && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Sprout className="text-agriGreen" size={32} />
            <h2 className="text-3xl font-bold text-gray-800">Seed & Fertilizer Recommendations</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 h-fit">
              <div className="bg-agriGreen text-white p-3 rounded-lg font-bold mb-4">Select Crop & Soil</div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Crop Type</label>
                  <select value={seedCrop} onChange={(e) => setSeedCrop(e.target.value)} className="w-full border rounded-lg p-2.5 outline-none bg-white">
                    {cropTypes.map(crop => <option key={crop} value={crop}>{crop}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Soil Type</label>
                  <select value={seedSoil} onChange={(e) => setSeedSoil(e.target.value)} className="w-full border rounded-lg p-2.5 outline-none bg-white">
                    {soilTypes.map(soil => <option key={soil} value={soil}>{soil}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Season</label>
                  <select className="w-full border rounded-lg p-2.5 outline-none bg-white">
                    <option value="Kharif">Kharif (Monsoon)</option>
                    <option value="Rabi">Rabi (Winter)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
                <div className="bg-blue-600 text-white p-4 font-bold text-lg">Seed Recommendations for {seedCrop}</div>
                <div className="p-6">
                  <p className="text-sm font-bold text-gray-700 mb-3">Recommended Varieties</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Hybrid-A', 'Elite-X', 'Standard-01', 'Prime-5'].map((v, i) => (
                      <span key={i} className="bg-agriGreen text-white px-3 py-1 rounded-md text-sm font-bold">{v}</span>
                    ))}
                  </div>
                  <div className="border rounded-xl overflow-hidden">
                    <div className="flex justify-between p-3 border-b bg-gray-50 text-sm font-bold text-gray-700">
                      <span>Seed Rate</span>
                      <span className="text-gray-600 font-normal">Optimized for {seedSoil} soil</span>
                    </div>
                    <div className="flex justify-between p-3 border-b bg-gray-50 text-sm font-bold text-gray-700">
                      <span>Spacing</span>
                      <span className="text-gray-600 font-normal">Standard row & plant spacing</span>
                    </div>
                    <div className="flex justify-between p-3 bg-gray-50 text-sm font-bold text-gray-700">
                      <span>Seed Treatment</span>
                      <span className="text-gray-600 font-normal">Fungicide + Bio-inoculant treatment</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
                <div className="bg-agriGreen text-white p-4 font-bold text-lg">Fertilizer Recommendations</div>
                <div className="p-6">
                  <div className="bg-green-50 border border-green-200 p-4 rounded-xl text-agriDark font-bold mb-4">
                    Recommended NPK Application for {seedCrop} in {seedSoil} Soil
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- FEATURE 3: CROP CALENDAR --- */}
      {activeSubTab === 'calendar' && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="text-agriGreen" size={32} />
            <h2 className="text-3xl font-bold text-gray-800">Crop Calendar</h2>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 mb-6">
            <div className="bg-sky-50 border border-sky-200 text-sky-900 p-3 rounded-xl font-medium mb-4">
              Crop Calendar Guide: Plan your agricultural activities throughout the year.
            </div>
            <div className="w-72">
              <label className="block text-xs font-bold text-gray-500 mb-1">Region</label>
              <select value={calendarRegion} onChange={(e) => setCalendarRegion(e.target.value)} className="w-full border rounded-lg p-2.5 outline-none bg-white font-medium">
                <option value="South India">South India</option>
                <option value="North India">North India</option>
                <option value="East India">East India</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-agriLight border-b border-green-100 text-agriDark">
                    <th className="p-4 font-bold">Crop</th>
                    <th className="p-4 font-bold">Season</th>
                    <th className="p-4 font-bold">Sowing Time</th>
                    <th className="p-4 font-bold">Harvesting Time</th>
                    <th className="p-4 font-bold">Duration</th>
                    <th className="p-4 font-bold">Best Soil</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {[
                    { crop: 'Wheat', season: 'Rabi', sowing: 'Nov-Dec', harvest: 'April-May', duration: '120 days', soil: 'Loamy' },
                    { crop: 'Rice', season: 'Kharif', sowing: 'June-July', harvest: 'Oct-Nov', duration: '120 days', soil: 'Clay / Loamy' },
                    { crop: 'Corn', season: 'Kharif', sowing: 'June-July', harvest: 'Sept-Oct', duration: '90 days', soil: 'Loamy / Silty' },
                    { crop: 'Cotton', season: 'Kharif', sowing: 'April-May', harvest: 'Oct-Dec', duration: '180 days', soil: 'Clay / Loamy' },
                    { crop: 'Sugarcane', season: 'Year-round', sowing: 'Feb-March', harvest: 'Dec-March', duration: '365 days', soil: 'Loamy' },
                    { crop: 'Tomato', season: 'Rabi', sowing: 'Sept-Oct', harvest: 'Dec-Jan', duration: '110 days', soil: 'Sandy / Loamy' },
                    { crop: 'Potato', season: 'Rabi', sowing: 'Oct-Nov', harvest: 'Jan-Feb', duration: '100 days', soil: 'Sandy / Silty' },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-4 font-bold text-gray-800">{row.crop}</td>
                      <td className="p-4"><span className={`px-2.5 py-1 rounded-md text-xs font-bold text-white ${row.season === 'Kharif' ? 'bg-agriGreen' : row.season === 'Rabi' ? 'bg-amber-500' : 'bg-gray-500'}`}>{row.season}</span></td>
                      <td className="p-4 text-gray-600">{row.sowing}</td>
                      <td className="p-4 text-gray-600">{row.harvest}</td>
                      <td className="p-4 text-gray-600">{row.duration}</td>
                      <td className="p-4 text-gray-600">{row.soil}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* --- FEATURE 4: CROP ROTATION PLANNER --- */}
      {activeSubTab === 'rotation' && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Repeat className="text-agriGreen" size={32} />
            <h2 className="text-3xl font-bold text-gray-800">Crop Rotation Planner</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100">
                <div className="bg-agriGreen text-white p-3 rounded-lg font-bold mb-4">Select Current Crop</div>
                <select value={rotationCrop} onChange={(e) => setRotationCrop(e.target.value)} className="w-full border rounded-lg p-2.5 outline-none bg-white font-medium">
                  {cropTypes.map(crop => <option key={crop} value={crop}>{crop}</option>)}
                </select>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-cyan-100">
                <div className="bg-cyan-500 text-white p-3 rounded-lg font-bold mb-4">Benefits of Rotation</div>
                <ul className="space-y-2 text-sm text-gray-600 list-disc pl-4">
                  <li>Improves soil fertility</li>
                  <li>Reduces pest and disease buildup</li>
                  <li>Optimizes nutrient usage</li>
                  <li>Reduces soil erosion</li>
                  <li>Increases overall crop yield</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
                <div className="bg-blue-600 text-white p-4 font-bold text-lg">Recommended Rotation Pattern for {rotationCrop}</div>
                <div className="p-6 space-y-4">
                  {[
                    { step: 1, text: `Year 1 - Rabi - ${rotationCrop}`, color: "bg-amber-500" },
                    { step: 2, text: "Year 1 - Kharif - Legumes / Pulses", color: "bg-agriGreen" },
                    { step: 3, text: "Year 2 - Rabi - Mustard / Vegetables", color: "bg-orange-500" },
                    { step: 4, text: "Year 2 - Kharif - Cotton / Corn", color: "bg-sky-500" },
                    { step: 5, text: `Year 3 - Rabi - Rest Rotation (${rotationCrop})`, color: "bg-amber-500" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 border p-3 rounded-xl shadow-sm">
                      <div className={`w-8 h-8 rounded-full ${item.color} text-white flex items-center justify-center font-bold text-sm shrink-0`}>
                        {item.step}
                      </div>
                      <p className="font-bold text-gray-800">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvisoryHub;