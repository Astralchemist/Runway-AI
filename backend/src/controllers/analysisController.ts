import { Request, Response } from 'express';
import AnalysisService, { Transaction } from '../services/analysisService';

class AnalysisController {
  private analysisService: AnalysisService;

  constructor() {
    this.analysisService = new AnalysisService();
  }

  async analyzeTransactions(req: Request, res: Response): Promise<void> {
    try {
      const { transactions } = req.body;

      // Validate request body
      if (!transactions || !Array.isArray(transactions)) {
        res.status(400).json({
          error: 'Invalid request body. Expected array of transactions.',
          code: 'INVALID_INPUT'
        });
        return;
      }

      // Validate transaction structure
      const validationError = this.validateTransactions(transactions);
      if (validationError) {
        res.status(400).json({
          error: validationError,
          code: 'INVALID_TRANSACTION_DATA'
        });
        return;
      }

      // Check if we have enough data for meaningful analysis
      if (transactions.length < 5) {
        res.status(400).json({
          error: 'Insufficient transaction data. Please provide at least 5 transactions for meaningful analysis.',
          code: 'INSUFFICIENT_DATA'
        });
        return;
      }

      // Perform analysis
      const analysis = await this.analysisService.analyzeTransactions(transactions);

      res.status(200).json({
        success: true,
        data: analysis,
        metadata: {
          transactionCount: transactions.length,
          analyzedAt: new Date().toISOString()
        }
      });

    } catch (error) {
      console.error('Analysis error:', error);

      // Handle different types of errors
      if (error instanceof Error) {
        if (error.message.includes('API key')) {
          res.status(500).json({
            error: 'Claude API configuration error. Please check API key.',
            code: 'API_CONFIG_ERROR'
          });
          return;
        }

        if (error.message.includes('rate limit')) {
          res.status(429).json({
            error: 'Rate limit exceeded. Please try again later.',
            code: 'RATE_LIMIT_EXCEEDED'
          });
          return;
        }

        if (error.message.includes('Analysis failed')) {
          res.status(500).json({
            error: 'Failed to analyze transactions. Please try again.',
            code: 'ANALYSIS_FAILED'
          });
          return;
        }
      }

      // Generic error response
      res.status(500).json({
        error: 'Internal server error occurred during analysis.',
        code: 'INTERNAL_ERROR'
      });
    }
  }

  private validateTransactions(transactions: any[]): string | null {
    const requiredFields = ['id', 'date', 'description', 'amount', 'type'];
    
    for (let i = 0; i < transactions.length; i++) {
      const transaction = transactions[i];
      
      // Check required fields
      for (const field of requiredFields) {
        if (!(field in transaction)) {
          return `Transaction at index ${i} is missing required field: ${field}`;
        }
      }

      // Validate field types and values
      if (typeof transaction.id !== 'string' || transaction.id.trim() === '') {
        return `Transaction at index ${i} has invalid id. Must be a non-empty string.`;
      }

      if (typeof transaction.date !== 'string' || isNaN(Date.parse(transaction.date))) {
        return `Transaction at index ${i} has invalid date. Must be a valid date string.`;
      }

      if (typeof transaction.description !== 'string' || transaction.description.trim() === '') {
        return `Transaction at index ${i} has invalid description. Must be a non-empty string.`;
      }

      if (typeof transaction.amount !== 'number' || transaction.amount <= 0) {
        return `Transaction at index ${i} has invalid amount. Must be a positive number.`;
      }

      if (transaction.type !== 'income' && transaction.type !== 'expense') {
        return `Transaction at index ${i} has invalid type. Must be either 'income' or 'expense'.`;
      }
    }

    return null;
  }

  // Health check endpoint for the analysis service
  async healthCheck(req: Request, res: Response): Promise<void> {
    try {
      const apiKeyConfigured = !!process.env.ANTHROPIC_API_KEY;
      
      res.status(200).json({
        status: 'healthy',
        service: 'analysis',
        apiKeyConfigured,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        status: 'unhealthy',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}

export default AnalysisController;