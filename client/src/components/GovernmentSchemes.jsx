import React, { useState } from 'react';
import { Search, ExternalLink, ShieldCheck } from 'lucide-react';

const GovernmentSchemes = () => {
  // Static dataset for frontend demonstration
 const [schemes] = useState([
    { id: 1, name: 'Soil Health Card Scheme', benefit: 'Free soil testing and targeted crop recommendations.', eligibility: 'All Farmers', region: 'Central', status: 'Active', url: 'https://soilhealth.dac.gov.in/' },
    { id: 2, name: 'PM Kisan Samman Nidhi', benefit: '₹6,000/year minimum income support.', eligibility: 'Small & Marginal Farmers', region: 'Central', status: 'Active', url: 'https://pmkisan.gov.in/' },
    { id: 3, name: 'Krishak Bandhu', benefit: 'Financial assistance for cultivation and life insurance coverage.', eligibility: 'Farmers with cultivable land', region: 'West Bengal', status: 'Active', url: 'https://krishakbandhu.net/' },
    { id: 4, name: 'Pradhan Mantri Fasal Bima Yojana', benefit: 'Comprehensive crop insurance against natural calamities.', eligibility: 'Growers of notified crops', region: 'Central', status: 'Active', url: 'https://pmfby.gov.in/' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  // Dynamic filtering logic
  const filteredSchemes = schemes.filter(scheme => 
    scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    scheme.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-agriDark">Government Schemes</h2>
        
        {/* Search Bar */}
        <div className="relative w-72">
          <input 
            type="text" 
            placeholder="Search schemes or region..." 
            className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-agriGreen outline-none shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
        </div>
      </div>

      {/* Dynamic Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-agriLight border-b border-green-100 text-agriDark">
                <th className="p-4 font-bold">Scheme Name</th>
                <th className="p-4 font-bold">Key Benefit</th>
                <th className="p-4 font-bold">Eligibility</th>
                <th className="p-4 font-bold text-center">Apply</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSchemes.map((scheme) => (
                <tr key={scheme.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="text-agriGreen" size={18} />
                      <span className="font-bold text-gray-800">{scheme.name}</span>
                    </div>
                    <span className="text-xs text-gray-500 ml-6 bg-gray-100 px-2 py-1 rounded-md">{scheme.region}</span>
                  </td>
                  <td className="p-4 text-sm text-gray-600">{scheme.benefit}</td>
                  <td className="p-4 text-sm text-gray-600">{scheme.eligibility}</td>
                  <td className="p-4 text-center">
                    <a 
                        href={scheme.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-agriGreen hover:text-green-700 font-semibold flex items-center justify-center gap-1 w-full"
                    >
                        Apply <ExternalLink size={16} />
                    </a>
                  </td>
                </tr>
              ))}
              {filteredSchemes.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-gray-400">No schemes found matching your search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GovernmentSchemes;