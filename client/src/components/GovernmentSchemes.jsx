import React, { useState } from 'react';
import { 
  Search, 
  ExternalLink, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const GovernmentSchemes = () => {
  const { t } = useLanguage();
  const [schemes] = useState([
    { 
      id: 1, 
      name: 'PM Kisan Samman Nidhi (PM-KISAN)', 
      benefit: '₹6,000 every year directly sent to farmer bank accounts in 3 installments (₹2,000 each).', 
      eligibility: 'All small & marginal farmer families in India.', 
      category: 'Direct Cash (DBT)',
      region: 'All India', 
      url: 'https://pmkisan.gov.in/',
      docs: 'Aadhaar Card, Land Record (Khatian/Patta), Bank Passbook'
    },
    { 
      id: 2, 
      name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)', 
      benefit: 'Crop insurance for damage caused by drought, flood, heavy rain, or insect pest attacks.', 
      eligibility: 'All farmers growing food grains, pulses, and oilseeds.', 
      category: 'Crop Insurance',
      region: 'All India', 
      url: 'https://pmfby.gov.in/',
      docs: 'Land Proof, Sowing Certificate, Aadhaar Card'
    },
    { 
      id: 3, 
      name: 'Sub-Mission on Agriculture Mechanization (SMAM)', 
      benefit: '40% to 50% government subsidy to purchase new Tractors, Power Tillers, and Harvesters.', 
      eligibility: 'Small & marginal farmers and Women Self-Help Groups.', 
      category: 'Tractor & Machinery',
      region: 'All India', 
      url: 'https://agrimachinery.nic.in/',
      docs: 'Dealer Quotation, Land Records, Bank Account'
    },
    { 
      id: 4, 
      name: 'PM Krishi Sinchayee Yojana (PMKSY) - Drip Irrigation', 
      benefit: 'Up to 55% subsidy on setting up Drip & Sprinkler irrigation lines in your field.', 
      eligibility: 'Farmers with water source (well/borewell) and farmland.', 
      category: 'Pumps & Irrigation',
      region: 'All India', 
      url: 'https://pmksy.gov.in/',
      docs: 'Water Source Proof, Land Map, Aadhaar'
    },
    { 
      id: 5, 
      name: 'Soil Health Card Scheme (SHC)', 
      benefit: 'Free testing of your field soil and free advice on exact NPK fertilizer dose.', 
      eligibility: 'All farmers owning or leasing agricultural land.', 
      category: 'Free Soil Testing',
      region: 'All India', 
      url: 'https://soilhealth.dac.gov.in/',
      docs: 'Soil Sample Slip, Farmer Aadhaar'
    },
    { 
      id: 6, 
      name: 'Krishak Bandhu Scheme (West Bengal / কৃষক বন্ধু)', 
      benefit: 'Up to ₹10,000 per acre per year + ₹2 Lakh accidental life insurance for farmers.', 
      eligibility: 'All farmers and recorded bargadars in West Bengal.', 
      category: 'State Scheme',
      region: 'West Bengal', 
      url: 'https://krishakbandhu.net/',
      docs: 'Khatian (RoR), Voter ID, Bank Details'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Direct Cash (DBT)', 'Crop Insurance', 'Tractor & Machinery', 'Pumps & Irrigation', 'Free Soil Testing', 'State Scheme'];

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          scheme.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          scheme.benefit.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || scheme.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div translate="no" className="notranslate bg-gradient-to-r from-teal-800 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-teal-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-teal-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-teal-400 inline-block mb-2">
            {t('schemes.badge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t('schemes.title')}
          </h1>
          <p translate="no" className="notranslate text-teal-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            {t('schemes.desc')}
          </p>
        </div>

        <div className="bg-teal-950/60 p-4 rounded-2xl border border-teal-400/40 text-xs text-teal-100 flex items-center gap-3">
          <span className="text-3xl">🏛️</span>
          <div>
            <span className="font-bold text-white block">{t('schemes.rightCardTitle', 'Official Govt Portals')}</span>
            <span>{t('schemes.rightCardDesc', 'Direct links to apply online safely.')}</span>
          </div>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-teal-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          
          <div className="relative w-full sm:w-80">
            <input 
              type="text" 
              placeholder="Search scheme (e.g. PM-Kisan, Tractor, Insurance)..." 
              className="w-full pl-10 pr-4 py-3 bg-teal-50/50 border-2 border-teal-200 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 focus:ring-2 focus:ring-teal-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3.5 top-3.5 text-teal-600" size={18} />
          </div>

          {/* Category Chips */}
          <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-bold px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-teal-700 text-white font-black shadow-xs'
                    : 'bg-teal-50 text-teal-900 hover:bg-teal-100 border border-teal-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredSchemes.map((scheme) => (
          <div 
            key={scheme.id}
            className="bg-white rounded-3xl p-6 border-2 border-teal-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              
              <div className="flex justify-between items-start gap-2">
                <span className="text-[11px] font-black uppercase px-2.5 py-1 rounded-full bg-teal-100 text-teal-900 border border-teal-300">
                  {scheme.category}
                </span>
                <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-lg">
                  📍 {scheme.region}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                {scheme.name}
              </h3>

              {/* Benefit Box */}
              <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200">
                <span className="text-[11px] font-black text-amber-900 uppercase tracking-wider block mb-0.5">
                  💰 What You Get:
                </span>
                <p className="text-xs sm:text-sm text-amber-950 font-bold leading-relaxed">
                  {scheme.benefit}
                </p>
              </div>

              {/* Eligibility & Documents */}
              <div className="space-y-1.5 text-xs text-slate-700">
                <div>
                  <span className="font-black text-slate-900">Who is Eligible: </span>
                  <span className="font-medium">{scheme.eligibility}</span>
                </div>
                <div>
                  <span className="font-black text-slate-900">Required Documents: </span>
                  <span className="font-medium">{scheme.docs}</span>
                </div>
              </div>

            </div>

            {/* Direct Link */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-teal-700 flex items-center gap-1">
                <ShieldCheck size={16} /> Official Govt Website
              </span>
              <a 
                href={scheme.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-black px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-1.5 transition-all hover:scale-105"
              >
                Apply Online <ExternalLink size={14} />
              </a>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default GovernmentSchemes;