import React, { useState } from 'react';
import LandDashboard from './components/LandDashboard';
import FinanceDashboard from './components/FinanceDashboard';
import GovernmentSchemes from './components/GovernmentSchemes';
import WeatherDashboard from './components/WeatherDashboard';
import AdvisoryHub from './components/AdvisoryHub';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' or 'finances'

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-green-100 px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-agriDark flex items-center gap-2">
          <span className="text-3xl">🌱</span> AgriHub
        </h1>
        <div className="flex gap-6 font-semibold text-gray-500">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`pb-1 ${activeTab === 'dashboard' ? 'text-agriGreen border-b-2 border-agriGreen' : 'hover:text-agriGreen'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('weather')}
            className={`pb-1 ${activeTab === 'weather' ? 'text-agriGreen border-b-2 border-agriGreen' : 'hover:text-agriGreen'}`}
          >
            Weather
          </button>
          <button 
            onClick={() => setActiveTab('finances')}
            className={`pb-1 ${activeTab === 'finances' ? 'text-agriGreen border-b-2 border-agriGreen' : 'hover:text-agriGreen'}`}
          >
            Finances
          </button>
          <button 
            onClick={() => setActiveTab('advisory')}
            className={`pb-1 ${activeTab === 'advisory' ? 'text-agriGreen border-b-2 border-agriGreen' : 'hover:text-agriGreen'}`}
          >
            Advisory Hub
          </button>
          <button 
            onClick={() => setActiveTab('schemes')}
            className={`pb-1 ${activeTab === 'schemes' ? 'text-agriGreen border-b-2 border-agriGreen' : 'hover:text-agriGreen'}`}
          >
            Schemes
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto py-6">
  {activeTab === 'dashboard' && <LandDashboard />}
  {activeTab === 'finances' && <FinanceDashboard />}
  {activeTab === 'schemes' && <GovernmentSchemes />}
  {activeTab === 'weather' && <WeatherDashboard />}
  {activeTab === 'advisory' && <AdvisoryHub />} {/* New feature hub */}
</main>
    </div>
  );
}

export default App;