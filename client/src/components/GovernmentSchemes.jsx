import React, { useState } from 'react';
import { 
  Search, 
  ExternalLink, 
  ShieldCheck, 
  Landmark, 
  Award, 
  CheckCircle2, 
  IndianRupee, 
  FileText, 
  Sparkles,
  Layers,
  HelpCircle
} from 'lucide-react';

const GovernmentSchemes = () => {
  const [schemes] = useState([
    { 
      id: 1, 
      name: 'PM Kisan Samman Nidhi (PM-KISAN)', 
      benefit: '₹6,000 / year direct income support deposited in 3 equal installments.', 
      eligibility: 'All small & marginal landholding farmer families across India.', 
      category: 'Financial Assistance',
      region: 'Central (All India)', 
      status: 'Active DBT', 
      url: 'https://pmkisan.gov.in/',
      docs: 'Aadhaar Card, Land Registry Record, Bank Passbook'
    },
    { 
      id: 2, 
      name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)', 
      benefit: 'Comprehensive insurance coverage against crop damage due to drought, floods, & pests.', 
      eligibility: 'All farmers growing notified food crops, oilseeds, & commercial crops.', 
      category: 'Crop Insurance',
      region: 'Central (All India)', 
      status: 'Active Coverage', 
      url: 'https://pmfby.gov.in/',
      docs: 'Sowing Certificate, Land Possession Proof, Aadhaar'
    },
    { 
      id: 3, 
      name: 'Soil Health Card Scheme (SHC)', 
      benefit: 'Free soil nutrient testing and personalized NPK & micronutrient dosage cards every 2 years.', 
      eligibility: 'All farmers owning or cultivating cultivable agricultural lands.', 
      category: 'Soil & Fertility',
      region: 'Central', 
      status: 'Active', 
      url: 'https://soilhealth.dac.gov.in/',
      docs: 'Soil Sample Registration Slip, Farmer ID'
    },
    { 
      id: 4, 
      name: 'Sub-Mission on Agricultural Mechanization (SMAM)', 
      benefit: '40% to 50% capital subsidy on purchasing tractors, harvesters, power tillers, and drones.', 
      eligibility: 'Individual farmers, custom hiring centers, and women farmer self-help groups.', 
      category: 'Machinery & Tech',
      region: 'Central & State', 
      status: 'Subsidies Open', 
      url: 'https://agrimachinery.nic.in/',
      docs: 'Quotation from Authorized Dealer, Land Records, Bank Details'
    },
    { 
      id: 5, 
      name: 'Krishak Bandhu Scheme', 
      benefit: 'Assured financial support of up to ₹10,000 / acre per year + ₹2 Lakh life insurance.', 
      eligibility: 'All farmers and recorded bargadars with cultivable land in West Bengal.', 
      category: 'Financial Assistance',
      region: 'West Bengal', 
      status: 'Active State Scheme', 
      url: 'https://krishakbandhu.net/',
      docs: 'RoR (Khatian), Voter ID Card, Bank Account Details'
    },
    { 
      id: 6, 
      name: 'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)', 
      benefit: 'Up to 55% subsidy for installing micro-irrigation systems (Drip & Sprinkler).', 
      eligibility: 'Farmers with verified irrigation source and cultivable land.', 
      category: 'Irrigation & Water',
      region: 'Central & State', 
      status: 'Open for Applications', 
      url: 'https://pmksy.gov.in/',
      docs: 'Water Source Proof, Land Map, Aadhaar Card'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Financial Assistance', 'Crop Insurance', 'Soil & Fertility', 'Machinery & Tech', 'Irrigation & Water'];

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          scheme.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          scheme.benefit.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || scheme.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-forest-900 via-forest-850 to-slate-950 rounded-3xl p-8 text-white shadow-xl shadow-forest-950/20 relative overflow-hidden border border-emerald-500/20">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-500/25 text-emerald-300 text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 border border-emerald-400/30 shadow-2xs">
                <Landmark size={14} className="text-amber-300" /> Government of India & State Initiatives
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Agricultural Subsidies & Schemes
            </h1>
            <p className="text-emerald-200/80 text-sm mt-1 max-w-xl font-medium">
              Discover verified central and state welfare programs, direct benefit cash transfers (DBT), machinery subsidies, and crop insurance portals.
            </p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          
          <div className="relative w-full sm:w-80">
            <input 
              type="text" 
              placeholder="Search scheme name, region, benefit..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none text-slate-800 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          </div>

          {/* Category Chips */}
          <div className="flex gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-bold px-3.5 py-2 rounded-xl transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25 ring-1 ring-emerald-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSchemes.map((scheme) => (
          <div 
            key={scheme.id}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between space-y-6 group hover:-translate-y-0.5"
          >
            <div>
              
              <div className="flex justify-between items-start gap-3">
                <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-2xs">
                  {scheme.category}
                </span>
                <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-lg">
                  📍 {scheme.region}
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 mt-3 group-hover:text-emerald-700 transition-colors">
                {scheme.name}
              </h3>

              {/* Benefit Card */}
              <div className="mt-4 p-4 rounded-2xl bg-emerald-50/80 border border-emerald-100">
                <span className="text-[11px] font-extrabold text-emerald-900 uppercase tracking-wider block mb-1 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-amber-500" /> Key Entitlement & Benefit
                </span>
                <p className="text-xs sm:text-sm text-emerald-950 font-semibold leading-relaxed">
                  {scheme.benefit}
                </p>
              </div>

              {/* Eligibility & Documents */}
              <div className="space-y-2 mt-4 text-xs">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-slate-500 shrink-0">Eligibility:</span>
                  <span className="text-slate-700 font-medium">{scheme.eligibility}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-slate-500 shrink-0">Documents:</span>
                  <span className="text-slate-600 font-medium">{scheme.docs}</span>
                </div>
              </div>

            </div>

            {/* Direct Application Button */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <ShieldCheck size={16} /> Official Govt Portal
              </span>
              <a 
                href={scheme.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-black px-5 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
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