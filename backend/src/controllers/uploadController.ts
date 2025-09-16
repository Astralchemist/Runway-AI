import { Request, Response } from 'express';
import csv from 'csv-parser';
import { Readable } from 'stream';
import { Transaction, UploadSession, transactionStore } from '../models/Transaction';

interface CSVRow {
  date?: string;
  description?: string;
  amount?: string;
  type?: string;
}

// Validate transaction data
const validateTransaction = (row: CSVRow, rowIndex: number): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Check required fields
  if (!row.date?.trim()) {
    errors.push(`Row ${rowIndex}: Date is required`);
  }

  if (!row.description?.trim()) {
    errors.push(`Row ${rowIndex}: Description is required`);
  }

  if (!row.amount?.trim()) {
    errors.push(`Row ${rowIndex}: Amount is required`);
  }

  if (!row.type?.trim()) {
    errors.push(`Row ${rowIndex}: Type is required`);
  }

  // Validate date format (basic validation)
  if (row.date?.trim()) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$|^\d{2}\/\d{2}\/\d{4}$|^\d{2}-\d{2}-\d{4}$/;
    if (!dateRegex.test(row.date.trim())) {
      errors.push(`Row ${rowIndex}: Date must be in format YYYY-MM-DD, MM/DD/YYYY, or MM-DD-YYYY`);
    }
  }

  // Validate amount (must be a valid number)
  if (row.amount?.trim()) {
    const amount = parseFloat(row.amount.trim().replace(/[$,]/g, ''));
    if (isNaN(amount)) {
      errors.push(`Row ${rowIndex}: Amount must be a valid number`);
    }
  }

  // Validate type
  if (row.type?.trim()) {
    const type = row.type.trim().toLowerCase();
    if (type !== 'income' && type !== 'expense') {
      errors.push(`Row ${rowIndex}: Type must be either 'income' or 'expense'`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Normalize date format to YYYY-MM-DD
const normalizeDate = (dateString: string): string => {
  const trimmed = dateString.trim();
  
  // If already in YYYY-MM-DD format
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed;
  }
  
  // If in MM/DD/YYYY format
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(trimmed)) {
    const [month, day, year] = trimmed.split('/');
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  
  // If in MM-DD-YYYY format
  if (/^\d{2}-\d{2}-\d{4}$/.test(trimmed)) {
    const [month, day, year] = trimmed.split('-');
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  
  return trimmed; // Return as-is if no format matches
};

export const uploadCSV = async (req: Request, res: Response) => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const file = req.file;

    // Validate file type
    if (!file.originalname.toLowerCase().endsWith('.csv') && file.mimetype !== 'text/csv') {
      return res.status(400).json({
        success: false,
        message: 'Only CSV files are allowed'
      });
    }

    const transactions: Transaction[] = [];
    const errors: string[] = [];
    let rowIndex = 0;

    // Create a readable stream from the buffer
    const stream = Readable.from(file.buffer.toString());

    // Parse CSV data
    const parsePromise = new Promise<void>((resolve, reject) => {
      stream
        .pipe(csv({
          mapHeaders: ({ header }) => header.trim().toLowerCase()
        }))
        .on('data', (row: CSVRow) => {
          rowIndex++;
          
          // Validate the row
          const validation = validateTransaction(row, rowIndex);
          
          if (!validation.isValid) {
            errors.push(...validation.errors);
            return;
          }

          // Create transaction object
          try {
            const transaction: Transaction = {
              id: `${Date.now()}-${rowIndex}-${Math.random().toString(36).substr(2, 9)}`,
              date: normalizeDate(row.date!),
              description: row.description!.trim(),
              amount: parseFloat(row.amount!.trim().replace(/[$,]/g, '')),
              type: row.type!.trim().toLowerCase() as 'income' | 'expense',
              uploadedAt: new Date(),
              fileName: file.originalname
            };

            transactions.push(transaction);
          } catch (error) {
            errors.push(`Row ${rowIndex}: Error processing data - ${error instanceof Error ? error.message : 'Unknown error'}`);
          }
        })
        .on('end', () => {
          resolve();
        })
        .on('error', (error) => {
          reject(error);
        });
    });

    await parsePromise;

    // Check if there were any validation errors
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors found in CSV data',
        errors: errors.slice(0, 10), // Limit to first 10 errors
        totalErrors: errors.length
      });
    }

    // Check if no valid transactions were found
    if (transactions.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid transactions found in the CSV file'
      });
    }

    // Create upload session
    const session: UploadSession = {
      id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      fileName: file.originalname,
      uploadedAt: new Date(),
      transactionCount: transactions.length,
      transactions
    };

    // Store in memory
    transactionStore.addSession(session);

    // Return success response
    res.status(200).json({
      success: true,
      message: 'CSV file processed successfully',
      data: {
        sessionId: session.id,
        fileName: file.originalname,
        recordCount: transactions.length,
        uploadedAt: session.uploadedAt,
        transactions: transactions
      }
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while processing CSV file',
      error: process.env.NODE_ENV === 'development' ? (error instanceof Error ? error.message : 'Unknown error') : undefined
    });
  }
};

// Get all stored transactions
export const getTransactions = (req: Request, res: Response) => {
  try {
    const transactions = transactionStore.getAllTransactions();
    
    res.status(200).json({
      success: true,
      data: {
        transactions,
        totalCount: transactions.length
      }
    });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching transactions'
    });
  }
};

// Get transactions by session
export const getTransactionsBySession = (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const session = transactionStore.getSession(sessionId);
    
    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        session,
        transactions: session.transactions
      }
    });
  } catch (error) {
    console.error('Error fetching session transactions:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching session transactions'
    });
  }
};

// Get upload statistics
export const getUploadStats = (req: Request, res: Response) => {
  try {
    const stats = transactionStore.getStats();
    
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching upload stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching upload statistics'
    });
  }
};