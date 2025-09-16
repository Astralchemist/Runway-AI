import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import upload, { handleMulterError } from '../middleware/upload';
import {
  uploadCSV,
  getTransactions,
  getTransactionsBySession,
  getUploadStats
} from '../controllers/uploadController';

const router = Router();

// All upload routes require authentication
router.use(authMiddleware);

// POST /api/upload - Upload and parse CSV file
router.post('/upload', upload.single('file'), handleMulterError, uploadCSV);

// GET /api/transactions - Get all stored transactions
router.get('/transactions', getTransactions);

// GET /api/transactions/session/:sessionId - Get transactions by session
router.get('/transactions/session/:sessionId', getTransactionsBySession);

// GET /api/upload/stats - Get upload statistics
router.get('/upload/stats', getUploadStats);

export default router;