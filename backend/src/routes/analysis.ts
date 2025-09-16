import express from 'express';
import { authMiddleware } from '../middleware/auth';
import AnalysisController from '../controllers/analysisController';

const router = express.Router();
const analysisController = new AnalysisController();

// All analysis routes require authentication except health check
router.use('/transactions', authMiddleware);

// POST /api/analysis/transactions
// Analyze transaction data and return insights
router.post('/transactions', (req, res) => {
  analysisController.analyzeTransactions(req, res);
});

// GET /api/analysis/health
// Health check for analysis service (public endpoint)
router.get('/health', (req, res) => {
  analysisController.healthCheck(req, res);
});

export default router;