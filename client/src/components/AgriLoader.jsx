import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Sprout, 
  Cpu, 
  CheckCircle2, 
  FlaskConical, 
  IndianRupee, 
  Tractor, 
  RotateCw, 
  Layers, 
  ShieldCheck,
  Zap,
  Activity,
  Microscope,
  Leaf
} from 'lucide-react';

export default function AgriLoader({
  title = "Analyzing Agricultural Data",
  subtitle = "Running Kisan Agro-AI Intelligence Engine",
  theme = "emerald", // "emerald" | "indigo" | "amber" | "teal" | "purple"
  iconType = "sprout", // "sprout" | "fertilizer" | "yield" | "tractor" | "rotation"
  steps = [
    "Ingesting Soil & Climate Input Parameters",
    "Cross-referencing 2,200+ ICAR Agro-Climatic Records",
    "Computing Crop Nutrition & Yield Decision Matrix",
    "Finalizing Precision Advisory Report"
  ],
  duration = 1200
}) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const stepTime = duration / steps.length;
    
    // Interval to advance steps
    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, stepTime);

    // Smooth progress counter
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 96) {
          const increment = Math.floor(Math.random() * 8) + 4;
          return Math.min(prev + increment, 98);
        }
        return prev;
      });
    }, 80);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [duration, steps.length]);

  // Color mapping based on theme
  const themeStyles = {
    emerald: {
      border: "border-emerald-400/80",
      bgGrad: "from-emerald-950 via-teal-950 to-slate-950",
      accent: "text-emerald-400",
      badge: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
      barGrad: "from-emerald-400 via-teal-300 to-amber-300",
      ringColor: "border-emerald-500/40",
      pulseColor: "bg-emerald-500/15",
      iconBg: "bg-emerald-800/80 text-amber-300"
    },
    indigo: {
      border: "border-indigo-400/80",
      bgGrad: "from-indigo-950 via-slate-950 to-purple-950",
      accent: "text-indigo-400",
      badge: "bg-indigo-500/20 text-indigo-300 border-indigo-400/40",
      barGrad: "from-indigo-400 via-purple-400 to-emerald-400",
      ringColor: "border-indigo-500/40",
      pulseColor: "bg-indigo-500/15",
      iconBg: "bg-indigo-800/80 text-amber-300"
    },
    amber: {
      border: "border-amber-400/80",
      bgGrad: "from-amber-950 via-slate-950 to-emerald-950",
      accent: "text-amber-400",
      badge: "bg-amber-500/20 text-amber-300 border-amber-400/40",
      barGrad: "from-amber-400 via-orange-400 to-emerald-400",
      ringColor: "border-amber-500/40",
      pulseColor: "bg-amber-500/15",
      iconBg: "bg-amber-800/80 text-amber-200"
    },
    teal: {
      border: "border-teal-400/80",
      bgGrad: "from-teal-950 via-slate-950 to-emerald-950",
      accent: "text-teal-400",
      badge: "bg-teal-500/20 text-teal-300 border-teal-400/40",
      barGrad: "from-teal-400 via-emerald-400 to-cyan-300",
      ringColor: "border-teal-500/40",
      pulseColor: "bg-teal-500/15",
      iconBg: "bg-teal-800/80 text-teal-200"
    }
  };

  const currentTheme = themeStyles[theme] || themeStyles.emerald;

  const renderIcon = () => {
    switch (iconType) {
      case "fertilizer":
        return <FlaskConical className="w-10 h-10 animate-bounce text-amber-300" />;
      case "yield":
        return <IndianRupee className="w-10 h-10 animate-pulse text-amber-300" />;
      case "tractor":
        return <Tractor className="w-10 h-10 animate-bounce text-amber-300" />;
      case "rotation":
        return <RotateCw className="w-10 h-10 animate-spin text-amber-300" />;
      case "microscope":
        return <Microscope className="w-10 h-10 animate-pulse text-amber-300" />;
      case "leaf":
        return <Leaf className="w-10 h-10 animate-bounce text-emerald-300" />;
      default:
        return <Sprout className="w-10 h-10 animate-bounce text-emerald-300" />;
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${currentTheme.bgGrad} border-2 ${currentTheme.border} p-6 sm:p-8 text-white shadow-2xl flex flex-col justify-between min-h-[380px] sm:min-h-[420px] transition-all animate-in fade-in zoom-in-95 duration-300`}>
      
      {/* Background Decorative Rings */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full border border-white/5 pointer-events-none animate-ping duration-1000" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-white/5 pointer-events-none animate-pulse" />
      <div className={`absolute inset-0 ${currentTheme.pulseColor} opacity-50 blur-3xl pointer-events-none`} />

      {/* Top Header Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping inline-block" />
          <span className={`text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${currentTheme.badge} flex items-center gap-1.5`}>
            <Cpu size={13} className="animate-spin" /> Kisan AI Computing
          </span>
        </div>
        <span className="text-xs font-black text-amber-300 bg-black/40 px-2.5 py-1 rounded-lg border border-white/10">
          {progress}%
        </span>
      </div>

      {/* Center Radar Scanner & Pulsing Hologram */}
      <div className="relative z-10 my-6 flex flex-col items-center justify-center text-center">
        
        {/* Animated Pulsing Orbit Disc */}
        <div className="relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 mb-4">
          <div className={`absolute inset-0 rounded-full border-2 border-dashed ${currentTheme.ringColor} animate-spin`} style={{ animationDuration: '6s' }} />
          <div className="absolute -inset-2 rounded-full border border-white/10 animate-ping duration-700" />
          <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl ${currentTheme.iconBg} flex items-center justify-center shadow-xl border border-white/20 backdrop-blur-md transform transition-all duration-300 hover:scale-105`}>
            {renderIcon()}
          </div>
        </div>

        <h3 className="text-lg sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <Sparkles size={18} className="text-amber-400 animate-pulse" /> {title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1 max-w-md">
          {subtitle}
        </p>

        {/* Dynamic Progress Bar */}
        <div className="w-full max-w-sm mt-5">
          <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden border border-white/15 p-0.5 shadow-inner">
            <div 
              className={`h-full rounded-full bg-gradient-to-r ${currentTheme.barGrad} transition-all duration-150 relative overflow-hidden`}
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-pulse" />
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Step Indicator Checklist */}
      <div className="relative z-10 space-y-2 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10">
        <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
          <span>AI Calculation Sequence</span>
          <span className="text-amber-400 font-black">Step {currentStepIndex + 1} of {steps.length}</span>
        </div>

        <div className="space-y-1.5">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            return (
              <div 
                key={idx}
                className={`flex items-center gap-2 text-xs transition-all duration-300 ${
                  isCurrent 
                    ? 'text-amber-300 font-black translate-x-1' 
                    : isCompleted 
                    ? 'text-emerald-400 font-semibold' 
                    : 'text-slate-500 font-medium opacity-50'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                ) : isCurrent ? (
                  <Activity size={15} className="text-amber-400 animate-pulse shrink-0" />
                ) : (
                  <div className="w-3.5 h-3.5 rounded-full border border-slate-600 shrink-0" />
                )}
                <span className="truncate">{step}</span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
