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

export default function Home({ onNavigate }) {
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
      title: 'Plant Disease Doctor',
      tag: 'AI Leaf Diagnosis',
      desc: 'Upload a leaf photo to instantly detect leaf blight, fungal spots, and get exact cure treatments.',
      buttonText: 'Detect Plant Disease',
      color: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500 text-emerald-950',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    },
    {
      id: 'crop-recommend',
      icon: <Sprout size={32} className="text-emerald-700" />,
      emoji: '🌾',
      title: 'Which Crop to Grow?',
      tag: 'AI Crop Recommendation',
      desc: 'Enter your soil details (NPK, pH) to instantly find the highest yielding crop for your field.',
      buttonText: 'Find Best Crop',
      color: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500 text-emerald-950',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    },
    {
      id: 'fertilizer',
      icon: <FlaskConical size={32} className="text-indigo-700" />,
      emoji: '🧪',
      title: 'Fertilizer Doctor',
      tag: 'Exact Dosage Guide',
      desc: 'Know the exact quantity of Urea, DAP, or Potash needed for your crop to save money.',
      buttonText: 'Check Fertilizer Dose',
      color: 'bg-indigo-50 border-indigo-300 hover:border-indigo-500 text-indigo-950',
      btnBg: 'bg-indigo-600 hover:bg-indigo-700 text-white'
    },
    {
      id: 'yield',
      icon: <Wheat size={32} className="text-amber-700" />,
      emoji: '💰',
      title: 'Harvest & Income Calculator',
      tag: 'MSP Market Revenue',
      desc: 'Estimate total quintals of harvest and your expected earnings based on govt MSP rates.',
      buttonText: 'Calculate Earnings',
      color: 'bg-amber-50 border-amber-300 hover:border-amber-500 text-amber-950',
      btnBg: 'bg-amber-600 hover:bg-amber-700 text-white'
    },
    {
      id: 'weather',
      icon: <CloudSun size={32} className="text-sky-700" />,
      emoji: '⛅',
      title: 'Weather & Spray Alerts',
      tag: 'Rain & Wind Advice',
      desc: 'Check temperature, rain forecast, and whether today is safe for pesticide/fertilizer spraying.',
      buttonText: 'Check Live Weather',
      color: 'bg-sky-50 border-sky-300 hover:border-sky-500 text-sky-950',
      btnBg: 'bg-sky-600 hover:bg-sky-700 text-white'
    },
    {
      id: 'schemes',
      icon: <Landmark size={32} className="text-teal-700" />,
      emoji: '🏛️',
      title: 'Government Schemes & Subsidies',
      tag: 'PM-Kisan & Grants',
      desc: 'Discover government subsidies for seeds, solar pumps, tractors, and ₹6,000 PM-Kisan grant.',
      buttonText: 'View Govt Schemes',
      color: 'bg-teal-50 border-teal-300 hover:border-teal-500 text-teal-950',
      btnBg: 'bg-teal-600 hover:bg-teal-700 text-white'
    },
    {
      id: 'finances',
      icon: <IndianRupee size={32} className="text-emerald-700" />,
      emoji: '📒',
      title: 'My Farm Khata (Ledger)',
      tag: 'Income & Expense Log',
      desc: 'Keep simple records of crop sales, seed and labor costs, and see your exact net seasonal profit.',
      buttonText: 'Open Farm Khata',
      color: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500 text-emerald-950',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    },
    {
      id: 'land-prep',
      icon: <Tractor size={32} className="text-orange-700" />,
      emoji: '🚜',
      title: 'Land Preparation & Plowing',
      tag: 'Step-by-Step Seedbed',
      desc: 'Step-by-step plowing, laser levelling, and organic manure guide for your soil type.',
      buttonText: 'View Plowing Steps',
      color: 'bg-orange-50 border-orange-300 hover:border-orange-500 text-orange-950',
      btnBg: 'bg-orange-600 hover:bg-orange-700 text-white'
    },
    {
      id: 'rotation',
      icon: <RotateCw size={32} className="text-teal-700" />,
      emoji: '🔄',
      title: 'Next Crop Planner (Rotation)',
      tag: 'Soil Fertility Booster',
      desc: 'Know which crop to plant next after harvesting to naturally recharge soil nitrogen and stop pests.',
      buttonText: 'Plan Next Crop',
      color: 'bg-teal-50 border-teal-300 hover:border-teal-500 text-teal-950',
      btnBg: 'bg-teal-600 hover:bg-teal-700 text-white'
    },
    {
      id: 'calendar',
      icon: <CalendarIcon size={32} className="text-blue-700" />,
      emoji: '🗓️',
      title: 'Sowing & Harvest Calendar',
      tag: 'Seasonal Timelines',
      desc: 'Best month for sowing, critical watering days, and peak harvest window for your region.',
      buttonText: 'View Crop Calendar',
      color: 'bg-blue-50 border-blue-300 hover:border-blue-500 text-blue-950',
      btnBg: 'bg-blue-600 hover:bg-blue-700 text-white'
    },
    {
      id: 'dashboard',
      icon: <Compass size={32} className="text-emerald-700" />,
      emoji: '📍',
      title: 'My Farm Plots',
      tag: 'Land Management',
      desc: 'Add and save your farm acreage, soil types, and running crops in one simple dashboard.',
      buttonText: 'Manage My Plots',
      color: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500 text-emerald-950',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Visual Reference Matching Hero Banner with 4 Rotating Agricultural Backgrounds */}
      <div className="relative rounded-3xl lg:rounded-[2.25rem] overflow-hidden shadow-2xl border border-emerald-600/40 min-h-[360px] sm:min-h-[390px] lg:min-h-[420px] flex items-center bg-[#022c22] group">
        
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
        <div className="relative z-10 w-full p-6 sm:p-8 md:p-10 lg:p-11 space-y-3.5 sm:space-y-4 max-w-xl lg:max-w-2xl xl:max-w-[620px]">
          
          {/* Top Pill Badge */}
          <div className="flex items-center">
            <div className="inline-flex items-center gap-2 bg-[#093e2b]/95 text-[#86efac] px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-bold border border-emerald-500/40 shadow-md backdrop-blur-md">
              <span className="text-amber-400 text-sm">🌾</span>
              <span className="tracking-wide">Kisan Smart Krishi Mitra • Precision Agriculture Made Easy</span>
            </div>
          </div>

          {/* Main Title Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[44px] font-black tracking-tight text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
            Namaste Kisan! Welcome to <span className="text-[#fbbf24] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">AgriHub</span>
          </h1>

          {/* Subtitle Description */}
          <p className="text-slate-100/95 text-xs sm:text-sm lg:text-[14.5px] leading-relaxed font-normal max-w-lg lg:max-w-xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            Everything you need for successful farming in one simple place. Choose the right crop, get exact fertilizer dosage, check weather, calculate harvest earnings, and claim govt subsidies.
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
                <span>Detect Plant Disease</span>
              </button>

              {/* Button 2: Find Best Crop (Warm Amber Yellow) */}
              <button
                onClick={() => onNavigate('crop-recommend')}
                className="bg-[#fbbf24] hover:bg-[#f59e0b] text-[#78350f] font-black px-4 sm:px-5 py-3 rounded-2xl shadow-xl hover:shadow-amber-500/30 flex items-center gap-2 text-xs sm:text-sm lg:text-[14px] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <span className="text-base sm:text-lg">🌾</span>
                <span>Find Best Crop</span>
              </button>

              {/* Button 3: Fertilizer Doctor (Clean White Card) */}
              <button
                onClick={() => onNavigate('fertilizer')}
                className="bg-white hover:bg-slate-50 text-slate-900 font-black px-4 sm:px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs sm:text-sm lg:text-[14px] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer border border-white/80"
              >
                <span className="text-base sm:text-lg">🧪</span>
                <span>Fertilizer Doctor</span>
              </button>

            </div>

            {/* Secondary Action Row - Weather Button */}
            <div className="flex items-center">
              <button
                onClick={() => onNavigate('weather')}
                className="bg-[#064e3b]/90 hover:bg-[#064e3b] text-emerald-100 font-bold px-4 sm:px-5 py-2.5 rounded-2xl border border-emerald-400/40 flex items-center gap-2 text-xs sm:text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-lg backdrop-blur-md cursor-pointer"
              >
                <span className="text-sm sm:text-base">⛅</span>
                <span>Today's Weather</span>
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
        
        <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-emerald-950 flex items-center gap-2">
              <span>🌾</span> Farmer Services & Tools
            </h2>
            <p className="text-xs sm:text-sm text-emerald-800 font-medium mt-0.5">
              Click on any card below to open that service immediately
            </p>
          </div>
          <span className="text-xs font-bold bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full border border-emerald-300">
            {quickTools.length} Simple Tools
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

      {/* Simple 3-Step Process for Farmers */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 shadow-sm space-y-6">
        
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            Easy 3-Step Guide
          </span>
          <h3 className="text-2xl font-black text-emerald-950">How AgriHub Works for You</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200 text-center space-y-2">
            <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mx-auto text-xl font-black shadow-md">
              1
            </div>
            <h4 className="text-lg font-black text-emerald-950">Enter Your Soil & Region</h4>
            <p className="text-xs sm:text-sm text-emerald-800 font-medium">
              Select your district, soil type (Loamy, Clay, Black), and soil test values.
            </p>
          </div>

          <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200 text-center space-y-2">
            <div className="w-12 h-12 bg-amber-600 text-white rounded-2xl flex items-center justify-center mx-auto text-xl font-black shadow-md">
              2
            </div>
            <h4 className="text-lg font-black text-amber-950">Get AI Guidance</h4>
            <p className="text-xs sm:text-sm text-amber-800 font-medium">
              AgriHub computes the best crop, exact fertilizer quantity, and safe spraying days.
            </p>
          </div>

          <div className="bg-teal-50/70 p-5 rounded-2xl border border-teal-200 text-center space-y-2">
            <div className="w-12 h-12 bg-teal-600 text-white rounded-2xl flex items-center justify-center mx-auto text-xl font-black shadow-md">
              3
            </div>
            <h4 className="text-lg font-black text-teal-950">Harvest & Earn Profit</h4>
            <p className="text-xs sm:text-sm text-teal-800 font-medium">
              Calculate mandi revenue with official MSP rates and apply for government grants.
            </p>
          </div>

        </div>

      </div>

      {/* Key Farmer Benefits Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-forest-950 rounded-3xl p-6 sm:p-8 text-white text-center shadow-lg border border-emerald-700">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <div className="text-2xl sm:text-3xl font-black text-amber-300">🌱 +22%</div>
            <span className="text-xs font-bold text-emerald-200 block mt-1">Higher Crop Yield</span>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-teal-300">🧪 -35%</div>
            <span className="text-xs font-bold text-emerald-200 block mt-1">Less Fertilizer Cost</span>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-cyan-300">💧 40%</div>
            <span className="text-xs font-bold text-emerald-200 block mt-1">Water Saved</span>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-300">🏛️ ₹15k+</div>
            <span className="text-xs font-bold text-emerald-200 block mt-1">Govt Subsidies</span>
          </div>
        </div>
      </div>

    </div>
  );
}
