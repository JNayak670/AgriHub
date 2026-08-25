import React from 'react';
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
  HelpCircle
} from 'lucide-react';

export default function Home({ onNavigate }) {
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
      
      {/* Farmer Friendly Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border-2 border-emerald-600">
        
        {/* Background decorative elements */}
        <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-64 h-64 bg-amber-400/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-4 max-w-3xl">
          
          <div className="inline-flex items-center gap-2 bg-emerald-900/60 text-emerald-200 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border border-emerald-400/40 shadow-xs">
            <span>🌾</span> Kisan Smart Krishi Mitra • Precision Agriculture Made Easy
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Namaste Kisan! Welcome to <span className="text-amber-300">AgriHub</span>
          </h1>

          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed font-medium">
            Everything you need for successful farming in one simple place. Choose the right crop, get exact fertilizer dosage, check weather, calculate harvest earnings, and claim govt subsidies.
          </p>

          {/* Big Quick Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('disease')}
              className="bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black px-6 py-3.5 rounded-2xl shadow-lg flex items-center gap-2 text-sm sm:text-base transition-all hover:scale-105"
            >
              🍀 Detect Plant Disease
            </button>
            <button
              onClick={() => onNavigate('crop-recommend')}
              className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black px-6 py-3.5 rounded-2xl shadow-lg flex items-center gap-2 text-sm sm:text-base transition-all hover:scale-105"
            >
              🌱 Find Best Crop
            </button>
            <button
              onClick={() => onNavigate('fertilizer')}
              className="bg-white/90 hover:bg-white text-emerald-950 font-black px-6 py-3.5 rounded-2xl shadow-lg flex items-center gap-2 text-sm sm:text-base transition-all hover:scale-105"
            >
              🧪 Fertilizer Doctor
            </button>
            <button
              onClick={() => onNavigate('weather')}
              className="bg-emerald-900/80 hover:bg-emerald-900 text-emerald-100 font-bold px-5 py-3.5 rounded-2xl border border-emerald-400/30 flex items-center gap-2 text-sm transition-all"
            >
              ⛅ Today's Weather
            </button>
          </div>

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
