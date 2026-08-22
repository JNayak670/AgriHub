import React, { useState, useEffect } from 'react';
import { 
  IndianRupee, 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Plus, 
  Trash2, 
  Search, 
  Filter, 
  PieChart as PieIcon, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck,
  Calendar,
  Sparkles
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { storageService } from '../services/storageService';

const COLLECTION_KEY = 'agrihub_transactions';

const FinanceDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    type: 'Income',
    category: 'Harvest Sale',
    amount: '',
    description: ''
  });

  const loadTransactions = () => {
    storageService.getAll(COLLECTION_KEY)
      .then((data) => {
        setTransactions(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading finances:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.amount) return;

    try {
      await storageService.add(COLLECTION_KEY, {
        type: formData.type,
        category: formData.category,
        amount: Number(formData.amount),
        description: formData.description || 'Farm operational entry',
        transactionDate: new Date().toISOString()
      });
      setFormData({ type: 'Income', category: 'Harvest Sale', amount: '', description: '' });
      loadTransactions();
    } catch (error) {
      console.error("Error saving transaction:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this financial record?")) {
      try {
        await storageService.remove(COLLECTION_KEY, id);
        loadTransactions();
      } catch (err) {
        console.error("Error deleting transaction:", err);
      }
    }
  };

  // Calculations
  const totalIncome = transactions
    .filter(t => t.type === 'Income')
    .reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

  const totalExpense = transactions
    .filter(t => t.type === 'Expense')
    .reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

  const netBalance = totalIncome - totalExpense;
  const marginPercent = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  // Chart data
  const chartData = [
    { name: 'Income', amount: totalIncome },
    { name: 'Expenses', amount: totalExpense }
  ];

  // Filtered transactions list
  const filteredTransactions = transactions.filter(t => {
    const matchesType = filterType === 'All' || t.type === filterType;
    const matchesSearch = (t.category || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (t.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-forest-900 via-forest-850 to-slate-950 rounded-3xl p-8 text-white shadow-xl shadow-forest-950/20 relative overflow-hidden border border-emerald-500/20">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-harvest-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-500/25 text-emerald-300 text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 border border-emerald-400/30 shadow-2xs">
                <Wallet size={14} className="text-amber-300" /> Farm Ledger & Cash Flow
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Farm Financial Analytics
            </h1>
            <p className="text-emerald-200/80 text-sm mt-1 max-w-xl font-medium">
              Track harvest mandi sales, subsidy disbursements, input expenditures (seeds, fertilizers, labor), and net seasonal profitability.
            </p>
          </div>
        </div>

        {/* Top Summary Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-emerald-800/60">
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center gap-4 hover:bg-white/15 transition-all">
            <div className="p-3 bg-emerald-500/20 text-emerald-300 rounded-2xl">
              <TrendingUp size={24} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-emerald-200 uppercase tracking-wider block">Total Inflows</span>
              <h3 className="text-2xl font-black text-white">₹{totalIncome.toLocaleString()}</h3>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center gap-4 hover:bg-white/15 transition-all">
            <div className="p-3 bg-rose-500/20 text-rose-300 rounded-2xl">
              <TrendingDown size={24} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-rose-200 uppercase tracking-wider block">Total Expenses</span>
              <h3 className="text-2xl font-black text-rose-300">₹{totalExpense.toLocaleString()}</h3>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center gap-4 hover:bg-white/15 transition-all">
            <div className="p-3 bg-harvest-500/20 text-harvest-300 rounded-2xl">
              <IndianRupee size={24} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-harvest-200 uppercase tracking-wider block">Net Farm Profit</span>
              <h3 className={`text-2xl font-black ${netBalance >= 0 ? 'text-harvest-300' : 'text-rose-400'}`}>
                ₹{netBalance.toLocaleString()}
              </h3>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center gap-4 hover:bg-white/15 transition-all">
            <div className="p-3 bg-teal-500/20 text-teal-300 rounded-2xl">
              <Sparkles size={24} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-teal-200 uppercase tracking-wider block">Profit Margin</span>
              <h3 className="text-2xl font-black text-teal-300">{marginPercent}%</h3>
            </div>
          </div>

        </div>
      </div>

      {/* Middle Row: Form Left & Chart Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Record Transaction Form (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Plus className="text-emerald-600" size={22} /> Record New Transaction
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Log revenue streams or operational farming expenditures</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  Flow Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'Income', category: 'Harvest Sale' })}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                      formData.type === 'Income'
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 font-black'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    + Income
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'Expense', category: 'Seeds' })}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                      formData.type === 'Expense'
                        ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20 font-black'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    - Expense
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  Category
                </label>
                <select 
                  className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50/80 text-slate-800 font-bold text-xs focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  {formData.type === 'Income' ? (
                    <>
                      <option value="Harvest Sale">Harvest Mandi Sale</option>
                      <option value="Government Subsidy">Government Subsidy / DBT</option>
                      <option value="Equipment Rental">Equipment Rental Inflow</option>
                      <option value="Other">Other Revenue</option>
                    </>
                  ) : (
                    <>
                      <option value="Seeds">Seeds & Saplings</option>
                      <option value="Fertilizer">Fertilizers & Nutrients</option>
                      <option value="Labor">Farm Labor Wages</option>
                      <option value="Equipment">Tractor & Equipment Fuel</option>
                      <option value="Pesticides">Crop Protection Spray</option>
                      <option value="Irrigation">Irrigation Electricity</option>
                      <option value="Other">Other Expenditure</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                Amount (₹)
              </label>
              <input 
                required 
                type="number" 
                value={formData.amount} 
                onChange={(e) => setFormData({...formData, amount: e.target.value})} 
                className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/80 text-slate-900 font-black text-base focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all" 
                placeholder="e.g., 45000" 
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                Description / Memo (Optional)
              </label>
              <input 
                type="text" 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})} 
                className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/80 text-slate-800 font-medium text-xs focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all" 
                placeholder="e.g., Sold 30 quintals of wheat at MSP" 
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black py-3.5 rounded-2xl transition-all shadow-md shadow-emerald-600/20 text-sm hover:scale-[1.01] active:scale-[0.99]"
            >
              + Save Financial Entry
            </button>

          </form>
        </div>

        {/* Cash Flow Chart (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <PieIcon className="text-emerald-600" size={22} /> Cash Flow Ratio
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Visual comparison between gross inflows and operational expenses</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} fontWeight={700} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(val) => `₹${val / 1000}k`} />
                <Tooltip 
                  formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Total Amount']}
                  contentStyle={{ backgroundColor: '#064e3b', color: '#fff', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.2)', fontWeight: 'bold' }}
                />
                <Bar dataKey="amount" radius={[12, 12, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.name === 'Income' ? '#10b981' : '#f43f5e'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-center text-xs">
            <div className="p-3 bg-emerald-50/80 rounded-xl border border-emerald-200">
              <span className="text-emerald-800 font-bold block">Inflow Health</span>
              <span className="text-sm font-black text-emerald-950">{(totalIncome / (totalIncome + totalExpense || 1) * 100).toFixed(0)}% Share</span>
            </div>
            <div className="p-3 bg-rose-50/80 rounded-xl border border-rose-200">
              <span className="text-rose-800 font-bold block">Expense Ratio</span>
              <span className="text-sm font-black text-rose-950">{(totalExpense / (totalIncome + totalExpense || 1) * 100).toFixed(0)}% Share</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Ledger Table */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden space-y-4 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-xl font-black text-slate-900">Transaction History</h3>
            <p className="text-xs text-slate-500 mt-0.5">Chronological record of all income and expenses</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:w-60">
              <input
                type="text"
                placeholder="Search description or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50/80 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none text-slate-800"
              />
              <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
            </div>

            {/* Filter Pills */}
            <div className="flex gap-1.5">
              {['All', 'Income', 'Expense'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilterType(f)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all ${
                    filterType === f
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Ledger List */}
        <div className="divide-y divide-slate-100">
          {filteredTransactions.length === 0 ? (
            <div className="py-12 text-center text-slate-400 font-medium">
              No transactions match your query. Record your first sale or expense above!
            </div>
          ) : (
            filteredTransactions.map((tx) => {
              const isInc = tx.type === 'Income';
              return (
                <div key={tx._id} className="py-4 flex items-center justify-between hover:bg-slate-50/80 transition-colors rounded-2xl px-3">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${isInc ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      {isInc ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900 text-sm">{tx.category}</span>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${isInc ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
                          {tx.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">
                        {new Date(tx.transactionDate || Date.now()).toLocaleDateString()} {tx.description && `• ${tx.description}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className={`text-base sm:text-lg font-black ${isInc ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {isInc ? '+' : '-'}₹{Number(tx.amount).toLocaleString()}
                    </span>
                    <button
                      onClick={() => handleDelete(tx._id)}
                      className="p-2 text-slate-300 hover:text-rose-500 rounded-lg transition-colors"
                      title="Delete Entry"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>

    </div>
  );
};

export default FinanceDashboard;