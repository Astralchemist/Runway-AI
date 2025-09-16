import express from 'express';
import TransactionController from '../controllers/transactionController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();
const transactionController = new TransactionController();

// All transaction routes require authentication
router.use(authMiddleware);

// GET /api/transactions - Get user's transactions with optional filters
router.get('/', (req, res) => {
  transactionController.getTransactions(req, res);
});

// POST /api/transactions - Create a new transaction
router.post('/', (req, res) => {
  transactionController.createTransaction(req, res);
});

// POST /api/transactions/bulk - Create multiple transactions
router.post('/bulk', (req, res) => {
  transactionController.createBulkTransactions(req, res);
});

// GET /api/transactions/stats - Get transaction statistics
router.get('/stats', (req, res) => {
  transactionController.getTransactionStats(req, res);
});

// GET /api/transactions/monthly - Get monthly breakdown
router.get('/monthly', (req, res) => {
  transactionController.getMonthlyBreakdown(req, res);
});

// GET /api/transactions/:id - Get specific transaction
router.get('/:id', (req, res) => {
  transactionController.getTransaction(req, res);
});

// PUT /api/transactions/:id - Update transaction
router.put('/:id', (req, res) => {
  transactionController.updateTransaction(req, res);
});

// DELETE /api/transactions/:id - Delete transaction
router.delete('/:id', (req, res) => {
  transactionController.deleteTransaction(req, res);
});

export default router;