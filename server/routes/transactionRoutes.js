const express = require('express');
const router = express.Router();
const {
  addTransaction,
  getUserTransactions,
  deleteTransaction,
  getFinancialSummary
} = require('../controllers/transactionController');

router.post('/', addTransaction);
router.get('/user/:userId', getUserTransactions);
router.get('/summary/:userId', getFinancialSummary);
router.delete('/:id', deleteTransaction);

module.exports = router;