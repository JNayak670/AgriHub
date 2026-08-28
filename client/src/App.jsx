import React, { useState, useEffect } from 'react';
import { Sprout, Heart } from 'lucide-react';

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
import PlantDisease from './components/PlantDisease';
import LanguageSwitcher from './components/LanguageSwitcher';
import { useLanguage } from './context/LanguageContext';
import { apiService } from './services/apiService';
import { telemetry } from './services/telemetry';

function App() {
  const [activeTab, setActiveTab] = useState(() => {
    try {
      return sessionStorage.getItem('agrihub_active_tab') || 'home';
    } catch (e) {
      return 'home';
    }
  });
  const { t } = useLanguage();

  useEffect(() => {
    telemetry.track('APP_INIT', '🚀 AgriHub Kisan Portal Initialized', { activeView: activeTab });
  }, []);

  const handleNavigate = (tabId) => {
    const fromTab = activeTab;
    setActiveTab(tabId);
    try {
      sessionStorage.setItem('agrihub_active_tab', tabId);
    } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
    telemetry.trackNavigation(tabId, fromTab);
  };

  const navItems = [
    { id: 'home', label: t('nav.home'), icon: '🏠' },
    { id: 'disease', label: t('nav.disease'), icon: '🍀' },
    { id: 'crop-recommend', label: t('nav.cropRecommend'), icon: '🌾' },
    { id: 'fertilizer', label: t('nav.fertilizer'), icon: '🧪' },
    { id: 'yield', label: t('nav.yield'), icon: '💰' },
    { id: 'weather', label: t('nav.weather'), icon: '⛅' },
    { id: 'schemes', label: t('nav.schemes'), icon: '🏛️' },
    { id: 'finances', label: t('nav.finances'), icon: '📒' },
    { id: 'land-prep', label: t('nav.landPrep'), icon: '🚜' },
    { id: 'rotation', label: t('nav.rotation'), icon: '🔄' },
    { id: 'calendar', label: t('nav.calendar'), icon: '🗓️' },
    { id: 'dashboard', label: t('nav.dashboard'), icon: '📍' },
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-600 selection:text-white antialiased font-sans bg-emerald-50/20">

      {/* Minimized Header Navbar (Handled directly in code for English, Bengali, Hindi) */}
      <header translate="no" className="notranslate sticky top-0 z-40 bg-emerald-100/95 backdrop-blur-xl border-b-2 border-emerald-300 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

          {/* Brand, Language Switcher & Status Bar */}
          <div className="flex justify-between items-center h-12 sm:h-14 border-b border-emerald-200/70">

            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => handleNavigate('home')}>
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
                <Sprout size={18} className="stroke-[2.5]" />
              </div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-emerald-950 flex items-center gap-1.5">
                  Agri<span className="text-emerald-700">Hub</span>
                </h1>
                <span className="text-[10px] uppercase font-black px-1.5 py-0.5 rounded-md bg-emerald-200 text-emerald-950 border border-emerald-300">
                  {t('header.brandTagline')}
                </span>
              </div>
            </div>

            {/* Right Header Area: Language Switcher + Live Status Badge */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Switcher */}
              <LanguageSwitcher />

              {/* Live Status Badge */}
              <div className="hidden sm:flex items-center gap-1.5 bg-white/95 border border-emerald-300 px-2.5 py-1 rounded-full text-[11px] font-bold text-emerald-900 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ring-2 ring-emerald-300" />
                <span>{t('header.statusReady')}</span>
              </div>
            </div>

          </div>

          {/* Minimized Responsive Nav Bar */}
          <div className="flex items-center gap-1.5 py-2.5 overflow-x-auto no-scrollbar sm:flex-wrap">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${isActive
                      ? 'bg-emerald-800 text-white shadow-xs scale-[1.01]'
                      : 'bg-white/80 text-emerald-950 hover:bg-emerald-200/90 border border-emerald-300/70'
                    }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1 w-full">
        {activeTab === 'home' && <Home onNavigate={handleNavigate} />}
        {activeTab === 'disease' && <PlantDisease />}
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

      {/* Footer (Handled directly in code) */}
      <footer translate="no" className="notranslate bg-emerald-100/90 border-t-2 border-emerald-300 py-6 mt-12 text-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-700 flex items-center justify-center text-white font-bold text-xs shadow-xs">
              🌾
            </div>
            <div>
              <span className="text-emerald-950 font-black text-xs sm:text-sm block">
                {t('footer.brand')}
              </span>
              <span className="text-[11px] text-emerald-800 font-semibold">
                {t('footer.tagline')}
              </span>
            </div>
          </div>

          <div className="text-xs text-emerald-800 font-bold flex items-center gap-1">
            {t('footer.madeWith')} <Heart size={13} className="text-rose-600 fill-rose-600 mx-0.5" />
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;