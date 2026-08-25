import { logger } from '../services/logger.js';

// In-memory transactions storage
let inMemoryTransactions = [
  {
    _id: 'tx_1',
    userId: 'farmer_01',
    type: 'Income',
    category: 'Harvest Sale',
    amount: 145000,
    description: 'Sold 45 Quintals of Grade-A Wheat',
    transactionDate: new Date(Date.now() - 3 * 86400000).toISOString()
  },
  {
    _id: 'tx_2',
    userId: 'farmer_01',
    type: 'Expense',
    category: 'Fertilizer',
    amount: 28000,
    description: 'Purchased Urea & DAP for Rabi Season',
    transactionDate: new Date(Date.now() - 7 * 86400000).toISOString()
  },
  {
    _id: 'tx_3',
    userId: 'farmer_01',
    type: 'Income',
    category: 'Government Subsidy',
    amount: 6000,
    description: 'PM Kisan Samman Nidhi Installment',
    transactionDate: new Date(Date.now() - 12 * 86400000).toISOString()
  },
  {
    _id: 'tx_4',
    userId: 'farmer_01',
    type: 'Expense',
    category: 'Labor',
    amount: 18500,
    description: 'Harvesting & Field Packing Labor Charges',
    transactionDate: new Date(Date.now() - 15 * 86400000).toISOString()
  },
  {
    _id: 'tx_5',
    userId: 'farmer_01',
    type: 'Expense',
    category: 'Seeds',
    amount: 12000,
    description: 'Hybrid Paddy Seeds',
    transactionDate: new Date(Date.now() - 20 * 86400000).toISOString()
  }
];

// 1. Add an Income or Expense entry
export const addTransaction = async (req, res) => {
  try {
    const { userId, landId, type, category, amount, description, transactionDate } = req.body;

    const newTx = {
      _id: 'tx_' + Date.now(),
      userId: userId || 'farmer_01',
      landId: landId || null,
      type: type || 'Income',
      category: category || 'Harvest Sale',
      amount: Number(amount) || 0,
      description: description || '',
      transactionDate: transactionDate || new Date().toISOString()
    };
    inMemoryTransactions.unshift(newTx);
    logger.db('💰 Transaction Recorded', { id: newTx._id, type: newTx.type, category: newTx.category, amount: `₹${newTx.amount}` });
    return res.status(201).json({ success: true, data: newTx });
  } catch (error) {
    logger.error('Add Transaction Error', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Get all transactions
export const getUserTransactions = async (req, res) => {
  try {
    const { userId } = req.params;
    const { landId } = req.query;

    let results = inMemoryTransactions.filter(t => t.userId === userId || userId === 'all' || !userId);
    if (results.length === 0) results = inMemoryTransactions;
    if (landId) results = results.filter(t => t.landId === landId);

    logger.db('📊 Retrieved Transactions', { userId, count: results.length });
    return res.status(200).json({ success: true, count: results.length, data: results });
  } catch (error) {
    logger.error('Get User Transactions Error', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Delete a transaction
export const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const prevLength = inMemoryTransactions.length;
    inMemoryTransactions = inMemoryTransactions.filter(t => t._id !== id);
    if (inMemoryTransactions.length < prevLength) {
      logger.db('🗑️ Transaction Deleted', { id });
      return res.status(200).json({ success: true, message: 'Transaction deleted successfully' });
    }
    logger.warn('TRANSACTION_NOT_FOUND', `Attempted delete on non-existent transaction ID: ${id}`);
    return res.status(404).json({ success: false, message: 'Transaction not found' });
  } catch (error) {
    logger.error('Delete Transaction Error', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. Financial Summary
export const getFinancialSummary = async (req, res) => {
  try {
    const { userId } = req.params;

    let income = 0;
    let expense = 0;
    const txs = inMemoryTransactions.filter(t => t.userId === userId || userId === 'all' || !userId);
    const dataset = txs.length > 0 ? txs : inMemoryTransactions;

    dataset.forEach(t => {
      if (t.type === 'Income') income += Number(t.amount) || 0;
      if (t.type === 'Expense') expense += Number(t.amount) || 0;
    });

    const net = income - expense;
    logger.db('📈 Financial Summary Computed', { totalIncome: `₹${income}`, totalExpense: `₹${expense}`, netBalance: `₹${net}` });

    return res.status(200).json({
      success: true,
      summary: {
        totalIncome: income,
        totalExpense: expense,
        netBalance: net
      }
    });
  } catch (error) {
    logger.error('Financial Summary Error', error);
    res.status(500).json({ success: false, message: error.message });
  }
};