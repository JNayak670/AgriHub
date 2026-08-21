import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { IndianRupee, TrendingUp, TrendingDown, Wallet, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const FinanceDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, netBalance: 0 });
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [formData, setFormData] = useState({
    type: 'Income',
    category: 'Harvest Sale',
    amount: '',
    description: ''
  });

  const userId = "64b5f8e2c3a14e001c8b4567";

  const fetchFinanceData = async () => {
    try {
      const [transRes, summaryRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/transactions/user/${userId}`),
        axios.get(`http://localhost:5000/api/transactions/summary/${userId}`)
      ]);
      
      setTransactions(transRes.data.data);
      setSummary(summaryRes.data.summary);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching finances:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFinanceData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/transactions', {
        userId,
        ...formData,
        amount: Number(formData.amount)
      });
      setFormData({ ...formData, amount: '', description: '' }); // Reset form
      fetchFinanceData(); // Refresh dashboard
    } catch (error) {
      console.error("Error saving transaction:", error);
    }
  };

  // Data formatting for Recharts
  const chartData = [
    { name: 'Income', amount: summary.totalIncome },
    { name: 'Expenses', amount: summary.totalExpense }
  ];

  if (loading) return <div className="p-8 font-bold text-agriDark">Loading finances...</div>;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-agriDark mb-6">Financial Overview</h2>

      {/* Top Row: Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 flex items-center gap-4">
          <div className="bg-green-100 p-4 rounded-full text-agriGreen"><TrendingUp size={28} /></div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wide">Total Income</p>
            <h3 className="text-2xl font-black text-agriDark">₹{summary.totalIncome.toLocaleString()}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100 flex items-center gap-4">
          <div className="bg-red-100 p-4 rounded-full text-red-500"><TrendingDown size={28} /></div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wide">Total Expenses</p>
            <h3 className="text-2xl font-black text-red-600">₹{summary.totalExpense.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-agriDark p-6 rounded-2xl shadow-md flex items-center gap-4 text-white">
          <div className="bg-white/20 p-4 rounded-full"><Wallet size={28} /></div>
          <div>
            <p className="text-sm font-bold text-green-200 uppercase tracking-wide">Net Balance</p>
            <h3 className="text-2xl font-black">₹{summary.netBalance.toLocaleString()}</h3>
          </div>
        </div>
      </div>

      {/* Middle Row: Chart & Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Left: Add Transaction Form */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100">
          <h3 className="text-xl font-bold text-agriDark mb-4 flex items-center gap-2">
            <Plus size={20} className="text-agriGreen" /> Record Transaction
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Type</label>
                <select 
                  className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-agriGreen"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value, category: e.target.value === 'Income' ? 'Harvest Sale' : 'Seeds'})}
                >
                  <option value="Income">Income</option>
                  <option value="Expense">Expense</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Category</label>
                <select 
                  className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-agriGreen"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  {formData.type === 'Income' ? (
                    <>
                      <option value="Harvest Sale">Harvest Sale</option>
                      <option value="Government Subsidy">Government Subsidy</option>
                      <option value="Other">Other</option>
                    </>
                  ) : (
                    <>
                      <option value="Seeds">Seeds</option>
                      <option value="Fertilizer">Fertilizer</option>
                      <option value="Labor">Labor</option>
                      <option value="Equipment">Equipment</option>
                      <option value="Other">Other</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Amount (₹)</label>
              <input required type="number" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-agriGreen" placeholder="Enter amount" />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Description (Optional)</label>
              <input type="text" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-agriGreen" placeholder="e.g., Sold 50kg of Wheat" />
            </div>

            <button type="submit" className="w-full bg-agriGreen hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors">
              Save Transaction
            </button>
          </form>
        </div>

        {/* Right: Income vs Expense Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 flex flex-col">
          <h3 className="text-xl font-bold text-agriDark mb-4">Cash Flow Analysis</h3>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip cursor={{fill: '#f0fdf4'}} />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === 'Income' ? '#22c55e' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Bottom Row: Recent Transactions List */}
      <div className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
        <div className="p-4 bg-agriLight border-b border-green-100">
          <h3 className="font-bold text-agriDark">Recent Transactions</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {transactions.length === 0 ? (
            <p className="p-6 text-center text-gray-400">No transactions recorded yet.</p>
          ) : (
            transactions.map((tx) => (
              <div key={tx._id} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${tx.type === 'Income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                    <IndianRupee size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-agriDark">{tx.category}</p>
                    <p className="text-xs text-gray-500">{new Date(tx.transactionDate).toLocaleDateString()} {tx.description && `- ${tx.description}`}</p>
                  </div>
                </div>
                <div className={`font-black ${tx.type === 'Income' ? 'text-green-600' : 'text-red-500'}`}>
                  {tx.type === 'Income' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default FinanceDashboard;