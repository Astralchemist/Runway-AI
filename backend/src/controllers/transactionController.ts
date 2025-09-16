import { Request, Response } from 'express';
import TransactionModel, { CreateTransactionData, TransactionFilters } from '../models/Transaction';

class TransactionController {
  // GET /api/transactions
  async getTransactions(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const {
        type,
        category,
        date_from,
        date_to,
        description_search,
        limit = '50',
        offset = '0'
      } = req.query;

      const filters: TransactionFilters = {
        user_id: userId,
        ...(type && { type: type as 'income' | 'expense' }),
        ...(category && { category: category as string }),
        ...(date_from && { date_from: date_from as string }),
        ...(date_to && { date_to: date_to as string }),
        ...(description_search && { description_search: description_search as string })
      };

      const transactions = await TransactionModel.findByUser(
        filters,
        parseInt(limit as string),
        parseInt(offset as string)
      );

      const total = await TransactionModel.count(filters);

      res.json({
        success: true,
        data: {
          transactions,
          pagination: {
            total,
            limit: parseInt(limit as string),
            offset: parseInt(offset as string),
            has_more: total > parseInt(offset as string) + parseInt(limit as string)
          }
        }
      });

    } catch (error) {
      console.error('Get transactions error:', error);
      res.status(500).json({
        error: 'Failed to fetch transactions',
        code: 'FETCH_TRANSACTIONS_FAILED'
      });
    }
  }

  // POST /api/transactions
  async createTransaction(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const { date, description, amount, type, category } = req.body;

      // Validation
      if (!date || !description || !amount || !type) {
        res.status(400).json({
          error: 'Date, description, amount, and type are required',
          code: 'MISSING_FIELDS'
        });
        return;
      }

      if (type !== 'income' && type !== 'expense') {
        res.status(400).json({
          error: 'Type must be either "income" or "expense"',
          code: 'INVALID_TYPE'
        });
        return;
      }

      if (amount <= 0) {
        res.status(400).json({
          error: 'Amount must be greater than 0',
          code: 'INVALID_AMOUNT'
        });
        return;
      }

      const transactionData: CreateTransactionData = {
        user_id: userId,
        date,
        description,
        amount: parseFloat(amount),
        type,
        category: category || null
      };

      const transaction = await TransactionModel.create(transactionData);

      res.status(201).json({
        success: true,
        data: { transaction }
      });

    } catch (error) {
      console.error('Create transaction error:', error);
      res.status(500).json({
        error: 'Failed to create transaction',
        code: 'CREATE_TRANSACTION_FAILED'
      });
    }
  }

  // POST /api/transactions/bulk
  async createBulkTransactions(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const { transactions } = req.body;

      if (!transactions || !Array.isArray(transactions)) {
        res.status(400).json({
          error: 'Transactions array is required',
          code: 'INVALID_INPUT'
        });
        return;
      }

      if (transactions.length === 0) {
        res.status(400).json({
          error: 'At least one transaction is required',
          code: 'EMPTY_TRANSACTIONS'
        });
        return;
      }

      // Validate each transaction
      const validatedTransactions: CreateTransactionData[] = [];
      for (let i = 0; i < transactions.length; i++) {
        const txn = transactions[i];
        
        if (!txn.date || !txn.description || !txn.amount || !txn.type) {
          res.status(400).json({
            error: `Transaction at index ${i} is missing required fields`,
            code: 'INVALID_TRANSACTION'
          });
          return;
        }

        if (txn.type !== 'income' && txn.type !== 'expense') {
          res.status(400).json({
            error: `Transaction at index ${i} has invalid type`,
            code: 'INVALID_TYPE'
          });
          return;
        }

        if (txn.amount <= 0) {
          res.status(400).json({
            error: `Transaction at index ${i} has invalid amount`,
            code: 'INVALID_AMOUNT'
          });
          return;
        }

        validatedTransactions.push({
          user_id: userId,
          date: txn.date,
          description: txn.description,
          amount: parseFloat(txn.amount),
          type: txn.type,
          category: txn.category || null
        });
      }

      const createdTransactions = await TransactionModel.createMany(validatedTransactions);

      res.status(201).json({
        success: true,
        data: {
          transactions: createdTransactions,
          count: createdTransactions.length
        }
      });

    } catch (error) {
      console.error('Create bulk transactions error:', error);
      res.status(500).json({
        error: 'Failed to create transactions',
        code: 'CREATE_BULK_TRANSACTIONS_FAILED'
      });
    }
  }

  // GET /api/transactions/:id
  async getTransaction(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const { id } = req.params;
      const transaction = await TransactionModel.findById(id, userId);

      if (!transaction) {
        res.status(404).json({
          error: 'Transaction not found',
          code: 'TRANSACTION_NOT_FOUND'
        });
        return;
      }

      res.json({
        success: true,
        data: { transaction }
      });

    } catch (error) {
      console.error('Get transaction error:', error);
      res.status(500).json({
        error: 'Failed to fetch transaction',
        code: 'FETCH_TRANSACTION_FAILED'
      });
    }
  }

  // PUT /api/transactions/:id
  async updateTransaction(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const { id } = req.params;
      const { date, description, amount, type, category } = req.body;

      const updateData: any = {};
      if (date) updateData.date = date;
      if (description) updateData.description = description;
      if (amount) {
        if (amount <= 0) {
          res.status(400).json({
            error: 'Amount must be greater than 0',
            code: 'INVALID_AMOUNT'
          });
          return;
        }
        updateData.amount = parseFloat(amount);
      }
      if (type) {
        if (type !== 'income' && type !== 'expense') {
          res.status(400).json({
            error: 'Type must be either "income" or "expense"',
            code: 'INVALID_TYPE'
          });
          return;
        }
        updateData.type = type;
      }
      if (category !== undefined) updateData.category = category;

      const transaction = await TransactionModel.update(id, userId, updateData);

      if (!transaction) {
        res.status(404).json({
          error: 'Transaction not found',
          code: 'TRANSACTION_NOT_FOUND'
        });
        return;
      }

      res.json({
        success: true,
        data: { transaction }
      });

    } catch (error) {
      console.error('Update transaction error:', error);
      res.status(500).json({
        error: 'Failed to update transaction',
        code: 'UPDATE_TRANSACTION_FAILED'
      });
    }
  }

  // DELETE /api/transactions/:id
  async deleteTransaction(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const { id } = req.params;
      const success = await TransactionModel.delete(id, userId);

      if (!success) {
        res.status(404).json({
          error: 'Transaction not found',
          code: 'TRANSACTION_NOT_FOUND'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Transaction deleted successfully'
      });

    } catch (error) {
      console.error('Delete transaction error:', error);
      res.status(500).json({
        error: 'Failed to delete transaction',
        code: 'DELETE_TRANSACTION_FAILED'
      });
    }
  }

  // GET /api/transactions/stats
  async getTransactionStats(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const { date_from, date_to } = req.query;

      const stats = await TransactionModel.getStats(
        userId,
        date_from as string,
        date_to as string
      );

      res.json({
        success: true,
        data: { stats }
      });

    } catch (error) {
      console.error('Get transaction stats error:', error);
      res.status(500).json({
        error: 'Failed to fetch transaction statistics',
        code: 'FETCH_STATS_FAILED'
      });
    }
  }

  // GET /api/transactions/monthly
  async getMonthlyBreakdown(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const { months = '12' } = req.query;

      const breakdown = await TransactionModel.getMonthlyBreakdown(
        userId,
        parseInt(months as string)
      );

      res.json({
        success: true,
        data: { breakdown }
      });

    } catch (error) {
      console.error('Get monthly breakdown error:', error);
      res.status(500).json({
        error: 'Failed to fetch monthly breakdown',
        code: 'FETCH_MONTHLY_BREAKDOWN_FAILED'
      });
    }
  }
}

export default TransactionController;