import React, { useState, useEffect } from 'react';
import {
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
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Sun,
  Droplets,
  Zap,
  PhoneCall,
  HelpCircle,
  Search,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import heroImg1 from '../assets/hero-farmer.jpg';
import heroImg2 from '../assets/hero-farmer1.jpeg';
import heroImg3 from '../assets/hero-farmer2.jpeg';
import heroImg4 from '../assets/hero-farmer3.jpg';
import { useLanguage } from '../context/LanguageContext';

export default function Home({ onNavigate }) {
  const { t } = useLanguage();

  const heroSlides = [
    { img: heroImg1, position: 'right 2% center' },
    { img: heroImg4, position: 'center' },
    { img: heroImg3, position: 'right center' },
    { img: heroImg2, position: 'right center' }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const quickTools = [
    {
      id: 'disease',
      icon: <Sparkles size={32} className="text-emerald-700" />,
      emoji: '🍀',
      title: t('home.tools.disease.title'),
      tag: t('home.tools.disease.tag'),
      desc: t('home.tools.disease.desc'),
      buttonText: t('home.tools.disease.btn'),
      color: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500 text-emerald-950',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    },
    {
      id: 'crop-recommend',
      icon: <Sprout size={32} className="text-emerald-700" />,
      emoji: '🌾',
      title: t('home.tools.cropRecommend.title'),
      tag: t('home.tools.cropRecommend.tag'),
      desc: t('home.tools.cropRecommend.desc'),
      buttonText: t('home.tools.cropRecommend.btn'),
      color: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500 text-emerald-950',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    },
    {
      id: 'fertilizer',
      icon: <FlaskConical size={32} className="text-indigo-700" />,
      emoji: '🧪',
      title: t('home.tools.fertilizer.title'),
      tag: t('home.tools.fertilizer.tag'),
      desc: t('home.tools.fertilizer.desc'),
      buttonText: t('home.tools.fertilizer.btn'),
      color: 'bg-indigo-50 border-indigo-300 hover:border-indigo-500 text-indigo-950',
      btnBg: 'bg-indigo-600 hover:bg-indigo-700 text-white'
    },
    {
      id: 'yield',
      icon: <Wheat size={32} className="text-amber-700" />,
      emoji: '💰',
      title: t('home.tools.yield.title'),
      tag: t('home.tools.yield.tag'),
      desc: t('home.tools.yield.desc'),
      buttonText: t('home.tools.yield.btn'),
      color: 'bg-amber-50 border-amber-300 hover:border-amber-500 text-amber-950',
      btnBg: 'bg-amber-600 hover:bg-amber-700 text-white'
    },
    {
      id: 'weather',
      icon: <CloudSun size={32} className="text-sky-700" />,
      emoji: '⛅',
      title: t('home.tools.weather.title'),
      tag: t('home.tools.weather.tag'),
      desc: t('home.tools.weather.desc'),
      buttonText: t('home.tools.weather.btn'),
      color: 'bg-sky-50 border-sky-300 hover:border-sky-500 text-sky-950',
      btnBg: 'bg-sky-600 hover:bg-sky-700 text-white'
    },
    {
      id: 'schemes',
      icon: <Landmark size={32} className="text-teal-700" />,
      emoji: '🏛️',
      title: t('home.tools.schemes.title'),
      tag: t('home.tools.schemes.tag'),
      desc: t('home.tools.schemes.desc'),
      buttonText: t('home.tools.schemes.btn'),
      color: 'bg-teal-50 border-teal-300 hover:border-teal-500 text-teal-950',
      btnBg: 'bg-teal-600 hover:bg-teal-700 text-white'
    },
    {
      id: 'finances',
      icon: <IndianRupee size={32} className="text-emerald-700" />,
      emoji: '📒',
      title: t('home.tools.finances.title'),
      tag: t('home.tools.finances.tag'),
      desc: t('home.tools.finances.desc'),
      buttonText: t('home.tools.finances.btn'),
      color: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500 text-emerald-950',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    },
    {
      id: 'land-prep',
      icon: <Tractor size={32} className="text-orange-700" />,
      emoji: '🚜',
      title: t('home.tools.landPrep.title'),
      tag: t('home.tools.landPrep.tag'),
      desc: t('home.tools.landPrep.desc'),
      buttonText: t('home.tools.landPrep.btn'),
      color: 'bg-orange-50 border-orange-300 hover:border-orange-500 text-orange-950',
      btnBg: 'bg-orange-600 hover:bg-orange-700 text-white'
    },
    {
      id: 'rotation',
      icon: <RotateCw size={32} className="text-teal-700" />,
      emoji: '🔄',
      title: t('home.tools.rotation.title'),
      tag: t('home.tools.rotation.tag'),
      desc: t('home.tools.rotation.desc'),
      buttonText: t('home.tools.rotation.btn'),
      color: 'bg-teal-50 border-teal-300 hover:border-teal-500 text-teal-950',
      btnBg: 'bg-teal-600 hover:bg-teal-700 text-white'
    },
    {
      id: 'calendar',
      icon: <CalendarIcon size={32} className="text-blue-700" />,
      emoji: '🗓️',
      title: t('home.tools.calendar.title'),
      tag: t('home.tools.calendar.tag'),
      desc: t('home.tools.calendar.desc'),
      buttonText: t('home.tools.calendar.btn'),
      color: 'bg-blue-50 border-blue-300 hover:border-blue-500 text-blue-950',
      btnBg: 'bg-blue-600 hover:bg-blue-700 text-white'
    },
    {
      id: 'dashboard',
      icon: <Compass size={32} className="text-emerald-700" />,
      emoji: '📍',
      title: t('home.tools.dashboard.title'),
      tag: t('home.tools.dashboard.tag'),
      desc: t('home.tools.dashboard.desc'),
      buttonText: t('home.tools.dashboard.btn'),
      color: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500 text-emerald-950',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Visual Reference Matching Hero Banner with 4 Rotating Agricultural Backgrounds */}
      <div translate="no" className="notranslate relative rounded-3xl lg:rounded-[2.25rem] overflow-hidden shadow-2xl border border-emerald-600/40 min-h-[360px] sm:min-h-[390px] lg:min-h-[420px] flex items-center bg-[#022c22] group">
        
        {/* Scenic Agricultural Backgrounds Carousel with smooth crossfade */}
        {heroSlides.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 bg-cover bg-no-repeat transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            style={{ 
              backgroundImage: `url(${slide.img})`,
              backgroundPosition: slide.position
            }}
          />
        ))}

        {/* Dynamic Multi-Layer Gradient Overlays: Darker on left for text legibility, crystal clear on right for farm scenery */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#031d16]/95 via-[#031d16]/85 sm:via-[#031d16]/65 md:via-[#031d16]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

        {/* Subtle Decorative Ambient Glows */}
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-6 w-64 h-64 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

        {/* Content Container - Constrained to left side so it never overlaps the background scenery */}
        <div className="relative z-10 w-full p-6 sm:p-8 md:p-10 lg:p-11 space-y-3.5 sm:space-y-4 max-w-xl lg:max-w-2xl xl:max-w-[640px]">
          
          {/* Top Pill Badge */}
          <div className="flex items-center">
            <div className="inline-flex items-center gap-2 bg-[#093e2b]/95 text-[#86efac] px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-bold border border-emerald-500/40 shadow-md backdrop-blur-md">
              <span className="text-amber-400 text-sm">🌾</span>
              <span className="tracking-wide">{t('home.heroBadge')}</span>
            </div>
          </div>

          {/* Main Title Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[44px] font-black tracking-tight text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
            {t('home.heroGreeting')} <span className="text-[#fbbf24] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">{t('home.heroBrand')}</span>
          </h1>

          {/* Subtitle Description */}
          <p translate="no" className="notranslate text-slate-100/95 text-xs sm:text-sm lg:text-[14.5px] leading-relaxed font-medium max-w-lg lg:max-w-xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            {t('home.heroDesc')}
          </p>

          {/* Quick Action Pill Buttons */}
          <div className="pt-2 space-y-3">
            {/* Primary Action Row - 3 Buttons Side by Side */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              
              {/* Button 1: Detect Plant Disease (Mint Green) */}
              <button
                onClick={() => onNavigate('disease')}
                className="bg-[#34d399] hover:bg-[#22c55e] text-[#064e3b] font-black px-4 sm:px-5 py-3 rounded-2xl shadow-xl hover:shadow-emerald-500/30 flex items-center gap-2 text-xs sm:text-sm lg:text-[14px] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <span className="text-base sm:text-lg">🌱</span>
                <span>{t('home.btnDisease')}</span>
              </button>

              {/* Button 2: Find Best Crop (Warm Amber Yellow) */}
              <button
                onClick={() => onNavigate('crop-recommend')}
                className="bg-[#fbbf24] hover:bg-[#f59e0b] text-[#78350f] font-black px-4 sm:px-5 py-3 rounded-2xl shadow-xl hover:shadow-amber-500/30 flex items-center gap-2 text-xs sm:text-sm lg:text-[14px] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <span className="text-base sm:text-lg">🌾</span>
                <span>{t('home.btnCrop')}</span>
              </button>

              {/* Button 3: Fertilizer Doctor (Clean White Card) */}
              <button
                onClick={() => onNavigate('fertilizer')}
                className="bg-white hover:bg-slate-50 text-slate-900 font-black px-4 sm:px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs sm:text-sm lg:text-[14px] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer border border-white/80"
              >
                <span className="text-base sm:text-lg">🧪</span>
                <span>{t('home.btnFertilizer')}</span>
              </button>

            </div>

            {/* Secondary Action Row - Weather Button */}
            <div className="flex items-center">
              <button
                onClick={() => onNavigate('weather')}
                className="bg-[#064e3b]/90 hover:bg-[#064e3b] text-emerald-100 font-bold px-4 sm:px-5 py-2.5 rounded-2xl border border-emerald-400/40 flex items-center gap-2 text-xs sm:text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-lg backdrop-blur-md cursor-pointer"
              >
                <span className="text-sm sm:text-base">⛅</span>
                <span>{t('home.btnWeather')}</span>
              </button>
            </div>

          </div>

        </div>

        {/* Slide Indicator Dots with Interactive Navigation */}
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 shadow-lg">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            aria-label="Previous slide"
            className="text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          
          <div className="flex items-center gap-1.5">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentSlide 
                    ? 'w-6 bg-amber-400 shadow-sm' 
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
            aria-label="Next slide"
            className="text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>

      </div>

      {/* 11 Big Farmer Action Cards Grid */}
      <div className="space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-emerald-200 pb-3 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-emerald-950 flex items-center gap-2">
              <span>🌾</span> {t('home.quickToolsHeading')}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-800 font-medium mt-0.5">
              {t('home.quickToolsSubtitle')}
            </p>
          </div>
          <span className="self-start sm:self-auto text-xs font-bold bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full border border-emerald-300">
            {quickTools.length} {t('nav.dashboard')} & {t('header.brandTagline')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {quickTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => onNavigate(tool.id)}
              className={`${tool.color} rounded-3xl p-6 border-2 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between space-y-4 cursor-pointer group hover:-translate-y-1`}
            >
              <div className="space-y-3">
                
                <div className="flex justify-between items-start">
                  <div className="text-3xl p-2.5 bg-white rounded-2xl shadow-xs border border-slate-200/80 group-hover:scale-110 transition-transform">
                    {tool.emoji}
                  </div>
                  <span className="text-[11px] font-black uppercase px-2.5 py-1 rounded-full bg-white/80 border border-slate-300 text-slate-800 shadow-2xs">
                    {tool.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-black tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium mt-1.5 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>

              </div>

              <button
                type="button"
                className={`w-full ${tool.btnBg} font-black py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all group-hover:shadow-lg`}
              >
                <span>{tool.buttonText}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

            </div>
          ))}
        </div>

      </div>

      {/* Emergency Kisan Helpline Bar */}
      <div className="bg-gradient-to-r from-amber-500 to-emerald-600 rounded-3xl p-5 sm:p-6 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-left">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl shadow-inner shrink-0">
            📞
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-black">{t('home.helplineTitle')}</h4>
            <p className="text-xs sm:text-sm text-amber-100 font-medium">{t('home.helplineSubtitle')}</p>
          </div>
        </div>
        <div className="bg-white/95 text-slate-900 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm shadow-md text-center">
          <span className="text-emerald-800 block text-xs font-bold">{t('home.availableHours')}</span>
          <span className="text-amber-800 text-sm sm:text-base">{t('home.kisanCallCenter')}</span>
        </div>
      </div>

      {/* Key Farmer Benefits Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-forest-950 rounded-3xl p-6 sm:p-8 text-white text-center shadow-lg border border-emerald-700">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <div className="text-2xl sm:text-3xl font-black text-amber-300">🌱 {t('home.statsCrops')}</div>
            <span className="text-xs font-bold text-emerald-200 block mt-1">+22% Higher Yield</span>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-teal-300">🎯 {t('home.statsAccuracy')}</div>
            <span className="text-xs font-bold text-emerald-200 block mt-1">-35% Fertilizer Waste</span>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-cyan-300">🏛️ {t('home.statsSchemes')}</div>
            <span className="text-xs font-bold text-emerald-200 block mt-1">PM-Kisan & Grants</span>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-300">⚡ {t('home.statsFree')}</div>
            <span className="text-xs font-bold text-emerald-200 block mt-1">Made for Indian Farmers</span>
          </div>
        </div>
      </div>

    </div>
  );
}

