import React, { useState, useEffect } from 'react';
import { 
  IndianRupee, 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  Trash2, 
  Search, 
  ArrowUpRight, 
  ArrowDownRight
} from 'lucide-react';
import { storageService } from '../services/storageService';
import { useLanguage } from '../context/LanguageContext';

const COLLECTION_KEY = 'agrihub_transactions';

const FinanceDashboard = () => {
  const { t } = useLanguage();
  const [transactions, setTransactions] = useState([]);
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
      })
      .catch((err) => {
        console.error("Error loading finances:", err);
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
        description: formData.description || '',
        transactionDate: new Date().toISOString()
      });
      setFormData({ type: 'Income', category: 'Harvest Sale', amount: '', description: '' });
      loadTransactions();
    } catch (error) {
      console.error("Error saving transaction:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Do you want to delete this record?")) {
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

  // Filtered transactions list
  const filteredTransactions = transactions.filter(t => {
    const matchesType = filterType === 'All' || t.type === filterType;
    const matchesSearch = (t.category || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (t.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div translate="no" className="notranslate bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border-2 border-emerald-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-emerald-700/80 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full border border-emerald-400 inline-block mb-2">
            {t('finances.badge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t('finances.title')}
          </h1>
          <p translate="no" className="notranslate text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            {t('finances.desc')}
          </p>
        </div>

        <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-400/40 text-xs text-emerald-100 flex items-center gap-3">
          <span className="text-3xl">💰</span>
          <div>
            <span className="font-bold text-white block">{t('finances.rightCardTitle', 'Simple & 100% Private')}</span>
            <span>{t('finances.rightCardDesc', 'Saved directly on your device.')}</span>
          </div>
        </div>
      </div>

      {/* Top 3 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-emerald-50 rounded-2xl p-5 border-2 border-emerald-200 flex items-center gap-4">
          <div className="p-3 bg-emerald-600 text-white rounded-2xl shadow-xs">
            <TrendingUp size={24} />
          </div>
          <div>
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">Total Money In (Earnings)</span>
            <h3 className="text-2xl font-black text-emerald-950">₹{totalIncome.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-rose-50 rounded-2xl p-5 border-2 border-rose-200 flex items-center gap-4">
          <div className="p-3 bg-rose-600 text-white rounded-2xl shadow-xs">
            <TrendingDown size={24} />
          </div>
          <div>
            <span className="text-xs font-bold text-rose-800 uppercase tracking-wider block">Total Spent (Expenses)</span>
            <h3 className="text-2xl font-black text-rose-950">₹{totalExpense.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-amber-50 rounded-2xl p-5 border-2 border-amber-200 flex items-center gap-4">
          <div className="p-3 bg-amber-600 text-white rounded-2xl shadow-xs text-2xl">
            💰
          </div>
          <div>
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">Net Seasonal Profit</span>
            <h3 className={`text-2xl font-black ${netBalance >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
              ₹{netBalance.toLocaleString()}
            </h3>
          </div>
        </div>

      </div>

      {/* Record Transaction Form */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border-2 border-emerald-200 shadow-sm space-y-4">
        <div className="border-b border-emerald-100 pb-3">
          <h2 className="text-lg sm:text-xl font-black text-emerald-950 flex items-center gap-2">
            <Plus className="text-emerald-700" size={20} /> Add an Entry to Khata
          </h2>
          <p className="text-xs text-slate-500 font-medium">Record crop sale income or costs like seeds, labor, fertilizer</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-black text-emerald-950 uppercase tracking-wider mb-1.5">
                Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'Income', category: 'Harvest Sale' })}
                  className={`py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                    formData.type === 'Income'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  + Income (Sale)
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'Expense', category: 'Seeds' })}
                  className={`py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                    formData.type === 'Expense'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  - Expense (Cost)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-emerald-950 uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select 
                className="w-full border-2 border-emerald-200 rounded-xl p-2.5 bg-emerald-50/50 text-slate-800 font-bold text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                {formData.type === 'Income' ? (
                  <>
                    <option value="Harvest Sale">Harvest Mandi Sale</option>
                    <option value="Government Subsidy">PM-Kisan / Govt Subsidy</option>
                    <option value="Equipment Rent">Tractor / Machine Rent</option>
                    <option value="Other Income">Other Income</option>
                  </>
                ) : (
                  <>
                    <option value="Seeds">Seeds & Plants</option>
                    <option value="Fertilizer">Fertilizers & Pesticides</option>
                    <option value="Labor">Labor Wages</option>
                    <option value="Equipment">Tractor Diesel & Repairs</option>
                    <option value="Irrigation">Irrigation / Electricity</option>
                    <option value="Other Expense">Other Expense</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-emerald-950 uppercase tracking-wider mb-1.5">
                Amount (₹ Rupees)
              </label>
              <input 
                required 
                type="number" 
                value={formData.amount} 
                onChange={(e) => setFormData({...formData, amount: e.target.value})} 
                className="w-full border-2 border-emerald-200 rounded-xl p-2.5 bg-emerald-50/50 text-slate-900 font-black text-sm focus:ring-2 focus:ring-emerald-500 outline-none" 
                placeholder="e.g. 25000" 
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-emerald-950 uppercase tracking-wider mb-1.5">
              Short Note (Optional)
            </label>
            <input 
              type="text" 
              value={formData.description} 
              onChange={(e) => setFormData({...formData, description: e.target.value})} 
              className="w-full border-2 border-emerald-200 rounded-xl p-2.5 bg-emerald-50/50 text-slate-800 font-medium text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 outline-none" 
              placeholder="e.g. Sold 20 bags wheat at mandi" 
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3.5 px-6 rounded-2xl transition-all shadow-md text-sm hover:scale-[1.01]"
          >
            + Save to My Farm Khata
          </button>

        </form>
      </div>

      {/* Ledger Records Table */}
      <div className="bg-white rounded-3xl border-2 border-emerald-200 shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-emerald-100 pb-3">
          <div>
            <h3 className="text-lg font-black text-emerald-950">Recent Khata Entries</h3>
            <p className="text-xs text-slate-500 font-medium">All your recorded sales and expenses</p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <input
                type="text"
                placeholder="Search note or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-emerald-50/50 border border-emerald-200 rounded-xl text-xs font-medium text-slate-800 outline-none"
              />
              <Search className="absolute left-2.5 top-2 text-slate-400" size={13} />
            </div>

            <div className="flex gap-1">
              {['All', 'Income', 'Expense'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilterType(f)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all ${
                    filterType === f
                      ? 'bg-emerald-800 text-white font-black'
                      : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* List */}
        <div className="divide-y divide-slate-100">
          {filteredTransactions.length === 0 ? (
            <div className="py-8 text-center text-slate-400 font-medium text-xs sm:text-sm">
              No entries found. Add your first sale or expense using the form above!
            </div>
          ) : (
            filteredTransactions.map((tx) => {
              const isInc = tx.type === 'Income';
              return (
                <div key={tx._id} className="py-3.5 flex items-center justify-between hover:bg-emerald-50/40 rounded-xl px-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${isInc ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      {isInc ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900 text-sm">{tx.category}</span>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${isInc ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                          {tx.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">
                        {new Date(tx.transactionDate || Date.now()).toLocaleDateString()} {tx.description && `• ${tx.description}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-base font-black ${isInc ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {isInc ? '+' : '-'}₹{Number(tx.amount).toLocaleString()}
                    </span>
                    <button
                      onClick={() => handleDelete(tx._id)}
                      className="p-1.5 text-slate-300 hover:text-rose-600 rounded-lg"
                      title="Delete Entry"
                    >
                      <Trash2 size={15} />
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