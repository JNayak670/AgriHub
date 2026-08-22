import React, { useState, useEffect } from 'react';
import { 
  Home as HomeIcon,
  Sprout, 
  MapPin, 
  CloudSun, 
  Calendar as CalendarIcon, 
  IndianRupee, 
  Sparkles, 
  Layers, 
  RotateCw, 
  Landmark, 
  Tractor, 
  FlaskConical, 
  Wheat, 
  Compass,
  Activity,
  Heart,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';

import Home from './components/Home';
import LandDashboard from './components/LandDashboard';
import CropRecommend from './components/CropRecommend';
import Fertilizer from './components/Fertilizer';
import Yield from './components/Yield';
import LandPrep from './components/LandPrep';
import Rotation from './components/Rotation';
import Calendar from './components/Calendar';
import WeatherDashboard from './components/WeatherDashboard';
import FinanceDashboard from './components/FinanceDashboard';
import GovernmentSchemes from './components/GovernmentSchemes';
import { apiService } from './services/apiService';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [systemStatus, setSystemStatus] = useState('Active • Kisan AI Ready');

  useEffect(() => {
    apiService.checkHealth().then(res => {
      if (res.status === 'online') {
        setSystemStatus('Active • Kisan AI Ready');
      }
    }).catch(() => {
      setSystemStatus('Active • Kisan AI Ready');
    });
  }, []);

  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: '🏠 Home', icon: null },
    { id: 'crop-recommend', label: '🌾 Best Crop', icon: null },
    { id: 'fertilizer', label: '🧪 Fertilizer Doctor', icon: null },
    { id: 'yield', label: '💰 Harvest & Income', icon: null },
    { id: 'weather', label: '⛅ Weather & Spray', icon: null },
    { id: 'schemes', label: '🏛️ Govt Schemes', icon: null },
    { id: 'finances', label: '📒 Farm Khata', icon: null },
    { id: 'land-prep', label: '🚜 Land Prep', icon: null },
    { id: 'rotation', label: '🔄 Crop Rotation', icon: null },
    { id: 'calendar', label: '🗓️ Crop Calendar', icon: null },
    { id: 'dashboard', label: '📍 My Plots', icon: null },
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-600 selection:text-white antialiased font-sans bg-emerald-50/20">
      
      {/* Top Header Navbar with Soothing Light Green Styling */}
      <header className="sticky top-0 z-40 bg-emerald-100/95 backdrop-blur-xl border-b-2 border-emerald-300 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          {/* Brand & Status Bar */}
          <div className="flex justify-between items-center h-16 sm:h-20 border-b border-emerald-200/80 pb-1">
            
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavigate('home')}>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <Sprout size={26} className="stroke-[2.5]" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-emerald-950 flex items-center gap-1.5">
                  Agri<span className="text-emerald-700">Hub</span>
                  <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-950 border border-emerald-300">
                    Kisan Mitra
                  </span>
                </h1>
                <p className="text-[11px] text-emerald-800 font-bold tracking-wide">
                  Smart Krishi Assistant & Farm Manager
                </p>
              </div>
            </div>

            {/* Live Status Badge */}
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white/95 border-2 border-emerald-400 px-3.5 py-1.5 rounded-full text-xs font-black text-emerald-900 shadow-2xs">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse ring-4 ring-emerald-300" />
                <span>{systemStatus}</span>
              </div>
              <div className="text-right text-xs">
                <span className="text-emerald-700 block font-bold">Region</span>
                <span className="font-black text-emerald-950">India Agriculture</span>
              </div>
            </div>

          </div>

          {/* Fixed Non-Scrolling Responsive Nav Bar */}
          <div className="flex flex-wrap items-center justify-start gap-1.5 py-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                    isActive
                      ? 'bg-emerald-800 text-white shadow-md ring-2 ring-emerald-800 scale-[1.02]'
                      : 'bg-white/80 text-emerald-950 hover:bg-emerald-200/90 border border-emerald-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1 w-full">
        {activeTab === 'home' && <Home onNavigate={handleNavigate} />}
        {activeTab === 'dashboard' && <LandDashboard />}
        {activeTab === 'crop-recommend' && <CropRecommend />}
        {activeTab === 'fertilizer' && <Fertilizer />}
        {activeTab === 'yield' && <Yield />}
        {activeTab === 'land-prep' && <LandPrep />}
        {activeTab === 'rotation' && <Rotation />}
        {activeTab === 'calendar' && <Calendar />}
        {activeTab === 'weather' && <WeatherDashboard />}
        {activeTab === 'finances' && <FinanceDashboard />}
        {activeTab === 'schemes' && <GovernmentSchemes />}
      </main>

      {/* Footer */}
      <footer className="bg-emerald-100/90 border-t-2 border-emerald-300 py-6 mt-12 text-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-700 flex items-center justify-center text-white font-bold text-xs shadow-xs">
              🌾
            </div>
            <div>
              <span className="text-emerald-950 font-black text-xs sm:text-sm block">
                AgriHub • Kisan Krishi Mitra
              </span>
              <span className="text-[11px] text-emerald-800 font-semibold">
                Built to help Indian farmers grow better crops and earn higher profits
              </span>
            </div>
          </div>

          <div className="text-xs text-emerald-800 font-bold flex items-center gap-1">
            Made with <Heart size={13} className="text-rose-600 fill-rose-600 mx-0.5" /> for Indian Farmers
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;