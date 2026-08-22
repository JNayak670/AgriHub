import express from 'express';
import {
  addTransaction,
  getUserTransactions,
  deleteTransaction,
  getFinancialSummary
} from '../controllers/transactionController.js';

const router = express.Router();

router.post('/', addTransaction);
router.get('/user/:userId', getUserTransactions);
router.get('/summary/:userId', getFinancialSummary);
router.delete('/:id', deleteTransaction);

export default router;