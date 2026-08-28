import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    { code: 'en', label: 'English', subtitle: 'English (Default)', flag: '🇬🇧' },
    { code: 'bn', label: 'বাংলা', subtitle: 'Bengali (বাংলা)', flag: '🇮🇳' },
    { code: 'hi', label: 'हिंदी', subtitle: 'Hindi (हिंदी)', flag: '🇮🇳' }
  ];

  const currentLang = languages.find(l => l.code === language) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 bg-white/95 hover:bg-emerald-50 text-emerald-950 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-bold border-2 border-emerald-400/80 shadow-2xs hover:shadow-xs transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
        aria-label="Select Language"
        aria-expanded={isOpen}
      >
        <Globe size={14} className="text-emerald-700 stroke-[2.5]" />
        <span className="text-[11px] sm:text-xs font-extrabold flex items-center gap-1">
          <span>{currentLang.flag}</span>
          <span>{currentLang.label}</span>
        </span>
        <ChevronDown 
          size={13} 
          className={`text-emerald-700 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white shadow-xl border-2 border-emerald-300 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-1.5 border-b border-emerald-100 text-[10px] uppercase font-black tracking-wider text-emerald-800 flex items-center justify-between">
            <span>Translate Page</span>
            <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">Auto-Translate</span>
          </div>
          <div className="py-1 max-h-72 overflow-y-auto">
            {languages.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                    isSelected 
                      ? 'bg-emerald-100 text-emerald-950 font-black' 
                      : 'text-slate-800 hover:bg-emerald-50/80'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{lang.flag}</span>
                    <div>
                      <span className="block leading-tight">{lang.label}</span>
                      <span className="text-[10px] text-slate-500 font-medium">{lang.subtitle}</span>
                    </div>
                  </div>
                  {isSelected && (
                    <Check size={15} className="text-emerald-700 stroke-[3]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
