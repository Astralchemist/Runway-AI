import db from '../config/database';

export interface Transaction {
  id: string;
  user_id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category?: string;
  created_at: Date;
  updated_at: Date;
}

export interface CreateTransactionData {
  user_id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category?: string;
}

export interface TransactionFilters {
  user_id: string;
  type?: 'income' | 'expense';
  category?: string;
  date_from?: string;
  date_to?: string;
  description_search?: string;
}

class TransactionModel {
  // Create a new transaction
  static async create(transactionData: CreateTransactionData): Promise<Transaction> {
    const { user_id, date, description, amount, type, category } = transactionData;

    const query = `
      INSERT INTO transactions (user_id, date, description, amount, type, category)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, user_id, date, description, amount, type, category, created_at, updated_at
    `;

    const result = await db.query(query, [user_id, date, description, amount, type, category]);
    return result.rows[0];
  }

  // Create multiple transactions (bulk insert)
  static async createMany(transactions: CreateTransactionData[]): Promise<Transaction[]> {
    if (transactions.length === 0) return [];

    return await db.transaction(async (client) => {
      const results: Transaction[] = [];
      
      for (const transactionData of transactions) {
        const query = `
          INSERT INTO transactions (user_id, date, description, amount, type, category)
          VALUES ($1, $2, $3, $4, $5, $6)
          RETURNING id, user_id, date, description, amount, type, category, created_at, updated_at
        `;

        const result = await client.query(query, [
          transactionData.user_id,
          transactionData.date,
          transactionData.description,
          transactionData.amount,
          transactionData.type,
          transactionData.category,
        ]);

        results.push(result.rows[0]);
      }

      return results;
    });
  }

  // Find transaction by ID
  static async findById(id: string, user_id: string): Promise<Transaction | null> {
    const query = `
      SELECT id, user_id, date, description, amount, type, category, created_at, updated_at
      FROM transactions
      WHERE id = $1 AND user_id = $2
    `;

    const result = await db.query(query, [id, user_id]);
    return result.rows[0] || null;
  }

  // Get all transactions for a user with optional filters
  static async findByUser(filters: TransactionFilters, limit: number = 100, offset: number = 0): Promise<Transaction[]> {
    const conditions = ['user_id = $1'];
    const values = [filters.user_id];
    let paramCount = 2;

    if (filters.type) {
      conditions.push(`type = $${paramCount}`);
      values.push(filters.type);
      paramCount++;
    }

    if (filters.category) {
      conditions.push(`category = $${paramCount}`);
      values.push(filters.category);
      paramCount++;
    }

    if (filters.date_from) {
      conditions.push(`date >= $${paramCount}`);
      values.push(filters.date_from);
      paramCount++;
    }

    if (filters.date_to) {
      conditions.push(`date <= $${paramCount}`);
      values.push(filters.date_to);
      paramCount++;
    }

    if (filters.description_search) {
      conditions.push(`description ILIKE $${paramCount}`);
      values.push(`%${filters.description_search}%`);
      paramCount++;
    }

    values.push(limit, offset);

    const query = `
      SELECT id, user_id, date, description, amount, type, category, created_at, updated_at
      FROM transactions
      WHERE ${conditions.join(' AND ')}
      ORDER BY date DESC, created_at DESC
      LIMIT $${paramCount} OFFSET $${paramCount + 1}
    `;

    const result = await db.query(query, values);
    return result.rows;
  }

  // Update a transaction
  static async update(id: string, user_id: string, updateData: Partial<Omit<Transaction, 'id' | 'user_id' | 'created_at' | 'updated_at'>>): Promise<Transaction | null> {
    const fields = [];
    const values = [];
    let paramCount = 1;

    const allowedFields = ['date', 'description', 'amount', 'type', 'category'];
    
    for (const field of allowedFields) {
      if (updateData[field as keyof typeof updateData] !== undefined) {
        fields.push(`${field} = $${paramCount}`);
        values.push(updateData[field as keyof typeof updateData]);
        paramCount++;
      }
    }

    if (fields.length === 0) {
      return this.findById(id, user_id);
    }

    fields.push(`updated_at = NOW()`);
    values.push(id, user_id);

    const query = `
      UPDATE transactions
      SET ${fields.join(', ')}
      WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
      RETURNING id, user_id, date, description, amount, type, category, created_at, updated_at
    `;

    const result = await db.query(query, values);
    return result.rows[0] || null;
  }

  // Delete a transaction
  static async delete(id: string, user_id: string): Promise<boolean> {
    const query = `DELETE FROM transactions WHERE id = $1 AND user_id = $2`;
    const result = await db.query(query, [id, user_id]);
    return result.rowCount > 0;
  }

  // Delete all transactions for a user
  static async deleteByUser(user_id: string): Promise<number> {
    const query = `DELETE FROM transactions WHERE user_id = $1`;
    const result = await db.query(query, [user_id]);
    return result.rowCount;
  }

  // Get transaction statistics for a user
  static async getStats(user_id: string, date_from?: string, date_to?: string): Promise<{
    total_income: number;
    total_expenses: number;
    net_income: number;
    transaction_count: number;
    categories: { category: string; amount: number; count: number }[];
  }> {
    const conditions = ['user_id = $1'];
    const values = [user_id];
    let paramCount = 2;

    if (date_from) {
      conditions.push(`date >= $${paramCount}`);
      values.push(date_from);
      paramCount++;
    }

    if (date_to) {
      conditions.push(`date <= $${paramCount}`);
      values.push(date_to);
      paramCount++;
    }

    // Get totals
    const totalsQuery = `
      SELECT 
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as total_income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as total_expenses,
        COUNT(*) as transaction_count
      FROM transactions
      WHERE ${conditions.join(' AND ')}
    `;

    const totalsResult = await db.query(totalsQuery, values);
    const totals = totalsResult.rows[0];

    // Get category breakdown
    const categoriesQuery = `
      SELECT 
        COALESCE(category, 'Uncategorized') as category,
        SUM(amount) as amount,
        COUNT(*) as count
      FROM transactions
      WHERE ${conditions.join(' AND ')} AND type = 'expense'
      GROUP BY category
      ORDER BY amount DESC
    `;

    const categoriesResult = await db.query(categoriesQuery, values);

    return {
      total_income: parseFloat(totals.total_income),
      total_expenses: parseFloat(totals.total_expenses),
      net_income: parseFloat(totals.total_income) - parseFloat(totals.total_expenses),
      transaction_count: parseInt(totals.transaction_count),
      categories: categoriesResult.rows.map(row => ({
        category: row.category,
        amount: parseFloat(row.amount),
        count: parseInt(row.count)
      }))
    };
  }

  // Get monthly breakdown for a user
  static async getMonthlyBreakdown(user_id: string, months: number = 12): Promise<{
    month: string;
    income: number;
    expenses: number;
    net: number;
  }[]> {
    const query = `
      SELECT 
        TO_CHAR(date, 'YYYY-MM') as month,
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expenses
      FROM transactions
      WHERE user_id = $1 
        AND date >= CURRENT_DATE - INTERVAL '${months} months'
      GROUP BY TO_CHAR(date, 'YYYY-MM')
      ORDER BY month DESC
    `;

    const result = await db.query(query, [user_id]);
    
    return result.rows.map(row => ({
      month: row.month,
      income: parseFloat(row.income),
      expenses: parseFloat(row.expenses),
      net: parseFloat(row.income) - parseFloat(row.expenses)
    }));
  }

  // Count transactions for a user
  static async count(filters: TransactionFilters): Promise<number> {
    const conditions = ['user_id = $1'];
    const values = [filters.user_id];
    let paramCount = 2;

    if (filters.type) {
      conditions.push(`type = $${paramCount}`);
      values.push(filters.type);
      paramCount++;
    }

    if (filters.category) {
      conditions.push(`category = $${paramCount}`);
      values.push(filters.category);
      paramCount++;
    }

    if (filters.date_from) {
      conditions.push(`date >= $${paramCount}`);
      values.push(filters.date_from);
      paramCount++;
    }

    if (filters.date_to) {
      conditions.push(`date <= $${paramCount}`);
      values.push(filters.date_to);
      paramCount++;
    }

    if (filters.description_search) {
      conditions.push(`description ILIKE $${paramCount}`);
      values.push(`%${filters.description_search}%`);
      paramCount++;
    }

    const query = `SELECT COUNT(*) as count FROM transactions WHERE ${conditions.join(' AND ')}`;
    const result = await db.query(query, values);
    return parseInt(result.rows[0].count);
  }
}

export default TransactionModel;