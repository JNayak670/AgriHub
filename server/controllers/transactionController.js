const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');

// 1. Add an Income or Expense entry
exports.addTransaction = async (req, res) => {
  try {
    const { userId, landId, type, category, amount, description, transactionDate } = req.body;

    const newTransaction = new Transaction({
      userId,
      landId,
      type,
      category,
      amount,
      description,
      transactionDate: transactionDate || Date.now()
    });

    const savedTransaction = await newTransaction.save();
    res.status(201).json({ success: true, data: savedTransaction });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Get all transactions for a user (with optional land filter)
exports.getUserTransactions = async (req, res) => {
  try {
    const { userId } = req.params;
    const { landId } = req.query; // e.g., /api/transactions/user/123?landId=456

    const filter = { userId };
    if (landId) filter.landId = landId;

    const transactions = await Transaction.find(filter)
      .populate('landId', 'plotName') // Populates only the plotName from the Land document
      .sort({ transactionDate: -1 });

    res.status(200).json({ success: true, count: transactions.length, data: transactions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Delete a transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Transaction.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    res.status(200).json({ success: true, message: 'Transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. Financial Summary (Aggregation Pipeline)
exports.getFinancialSummary = async (req, res) => {
  try {
    const { userId } = req.params;

    const summary = await Transaction.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: '$type',
          totalAmount: { $sum: '$amount' }
        }
      }
    ]);

    let income = 0;
    let expense = 0;

    summary.forEach(item => {
      if (item._id === 'Income') income = item.totalAmount;
      if (item._id === 'Expense') expense = item.totalAmount;
    });

    res.status(200).json({
      success: true,
      summary: {
        totalIncome: income,
        totalExpense: expense,
        netBalance: income - expense
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};