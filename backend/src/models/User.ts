import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../config/database';

export interface User {
  id: string;
  email: string;
  name: string;
  password_hash: string;
  stripe_customer_id?: string;
  subscription_plan: 'free' | 'basic' | 'pro';
  subscription_status: 'inactive' | 'active' | 'past_due' | 'canceled' | 'unpaid' | 'incomplete';
  stripe_subscription_id?: string;
  subscription_current_period_start?: Date;
  subscription_current_period_end?: Date;
  subscription_cancel_at_period_end: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface CreateUserData {
  email: string;
  name: string;
  password: string;
}

export interface UserWithoutPassword {
  id: string;
  email: string;
  name: string;
  stripe_customer_id?: string;
  subscription_plan: 'free' | 'basic' | 'pro';
  subscription_status: 'inactive' | 'active' | 'past_due' | 'canceled' | 'unpaid' | 'incomplete';
  stripe_subscription_id?: string;
  subscription_current_period_start?: Date;
  subscription_current_period_end?: Date;
  subscription_cancel_at_period_end: boolean;
  created_at: Date;
  updated_at: Date;
}

class UserModel {
  private static readonly SALT_ROUNDS = 12;
  private static readonly JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

  // Create a new user with hashed password
  static async create(userData: CreateUserData): Promise<UserWithoutPassword> {
    const { email, name, password } = userData;
    
    // Check if user already exists
    const existingUser = await this.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash the password
    const password_hash = await bcrypt.hash(password, this.SALT_ROUNDS);

    const query = `
      INSERT INTO users (email, name, password_hash, subscription_plan, subscription_status)
      VALUES ($1, $2, $3, 'free', 'active')
      RETURNING id, email, name, stripe_customer_id, subscription_plan, subscription_status, 
               stripe_subscription_id, subscription_current_period_start, subscription_current_period_end,
               subscription_cancel_at_period_end, created_at, updated_at
    `;

    const result = await db.query(query, [email, name, password_hash]);
    return result.rows[0];
  }

  // Find user by email (includes password hash)
  static async findByEmail(email: string): Promise<User | null> {
    const query = `
      SELECT id, email, name, password_hash, stripe_customer_id, subscription_plan, 
             subscription_status, stripe_subscription_id, subscription_current_period_start,
             subscription_current_period_end, subscription_cancel_at_period_end,
             created_at, updated_at
      FROM users
      WHERE email = $1
    `;

    const result = await db.query(query, [email]);
    return result.rows[0] || null;
  }

  // Find user by ID (without password hash)
  static async findById(id: string): Promise<UserWithoutPassword | null> {
    const query = `
      SELECT id, email, name, stripe_customer_id, subscription_plan, subscription_status,
             stripe_subscription_id, subscription_current_period_start, subscription_current_period_end,
             subscription_cancel_at_period_end, created_at, updated_at
      FROM users
      WHERE id = $1
    `;

    const result = await db.query(query, [id]);
    return result.rows[0] || null;
  }

  // Update user information
  static async update(id: string, updateData: Partial<Pick<User, 'email' | 'name'>>): Promise<UserWithoutPassword | null> {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (updateData.email) {
      fields.push(`email = $${paramCount}`);
      values.push(updateData.email);
      paramCount++;
    }

    if (updateData.name) {
      fields.push(`name = $${paramCount}`);
      values.push(updateData.name);
      paramCount++;
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const query = `
      UPDATE users
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING id, email, name, created_at, updated_at
    `;

    const result = await db.query(query, values);
    return result.rows[0] || null;
  }

  // Delete user
  static async delete(id: string): Promise<boolean> {
    const query = `DELETE FROM users WHERE id = $1`;
    const result = await db.query(query, [id]);
    return result.rowCount > 0;
  }

  // Verify password
  static async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  // Generate JWT token
  static generateToken(user: UserWithoutPassword): string {
    const payload = {
      id: user.id,
      email: user.email,
      name: user.name,
    };

    return jwt.sign(payload, this.JWT_SECRET, {
      expiresIn: '7d',
      issuer: 'runway-ai',
    });
  }

  // Verify JWT token
  static verifyToken(token: string): any {
    try {
      return jwt.verify(token, this.JWT_SECRET);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  // Authenticate user (login)
  static async authenticate(email: string, password: string): Promise<{ user: UserWithoutPassword; token: string } | null> {
    const user = await this.findByEmail(email);
    if (!user) {
      return null;
    }

    const isPasswordValid = await this.verifyPassword(password, user.password_hash);
    if (!isPasswordValid) {
      return null;
    }

    const userWithoutPassword: UserWithoutPassword = {
      id: user.id,
      email: user.email,
      name: user.name,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };

    const token = this.generateToken(userWithoutPassword);

    return { user: userWithoutPassword, token };
  }

  // Get all users (admin function)
  static async findAll(limit: number = 50, offset: number = 0): Promise<UserWithoutPassword[]> {
    const query = `
      SELECT id, email, name, created_at, updated_at
      FROM users
      ORDER BY created_at DESC
      LIMIT $1 OFFSET $2
    `;

    const result = await db.query(query, [limit, offset]);
    return result.rows;
  }

  // Count total users
  static async count(): Promise<number> {
    const query = `SELECT COUNT(*) as count FROM users`;
    const result = await db.query(query);
    return parseInt(result.rows[0].count);
  }

  // Update user subscription information
  static async updateSubscription(userId: string, subscriptionData: {
    stripe_customer_id?: string;
    subscription_plan?: 'free' | 'basic' | 'pro';
    subscription_status?: 'inactive' | 'active' | 'past_due' | 'canceled' | 'unpaid' | 'incomplete';
    stripe_subscription_id?: string;
    subscription_current_period_start?: Date;
    subscription_current_period_end?: Date;
    subscription_cancel_at_period_end?: boolean;
  }): Promise<UserWithoutPassword | null> {
    const fields = [];
    const values = [];
    let paramCount = 1;

    const allowedFields = [
      'stripe_customer_id',
      'subscription_plan', 
      'subscription_status',
      'stripe_subscription_id',
      'subscription_current_period_start',
      'subscription_current_period_end',
      'subscription_cancel_at_period_end'
    ];

    for (const field of allowedFields) {
      if (subscriptionData[field as keyof typeof subscriptionData] !== undefined) {
        fields.push(`${field} = $${paramCount}`);
        values.push(subscriptionData[field as keyof typeof subscriptionData]);
        paramCount++;
      }
    }

    if (fields.length === 0) {
      return this.findById(userId);
    }

    fields.push(`updated_at = NOW()`);
    values.push(userId);

    const query = `
      UPDATE users
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING id, email, name, stripe_customer_id, subscription_plan, subscription_status,
               stripe_subscription_id, subscription_current_period_start, subscription_current_period_end,
               subscription_cancel_at_period_end, created_at, updated_at
    `;

    const result = await db.query(query, values);
    return result.rows[0] || null;
  }

  // Find user by Stripe customer ID
  static async findByStripeCustomerId(customerId: string): Promise<UserWithoutPassword | null> {
    const query = `
      SELECT id, email, name, stripe_customer_id, subscription_plan, subscription_status,
             stripe_subscription_id, subscription_current_period_start, subscription_current_period_end,
             subscription_cancel_at_period_end, created_at, updated_at
      FROM users
      WHERE stripe_customer_id = $1
    `;

    const result = await db.query(query, [customerId]);
    return result.rows[0] || null;
  }

  // Check if user has active subscription
  static async hasActiveSubscription(userId: string): Promise<boolean> {
    const user = await this.findById(userId);
    if (!user) return false;
    
    return user.subscription_status === 'active' && 
           user.subscription_plan !== 'free' &&
           (!user.subscription_current_period_end || 
            new Date(user.subscription_current_period_end) > new Date());
  }

  // Get subscription limits for user
  static async getSubscriptionLimits(userId: string): Promise<{
    transactions: number;
    analysis: number;
    plan: 'free' | 'basic' | 'pro';
  }> {
    const user = await this.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Define limits based on subscription plan
    const limits = {
      free: { transactions: 100, analysis: 3 },
      basic: { transactions: 1000, analysis: 10 },
      pro: { transactions: -1, analysis: -1 } // unlimited
    };

    const userLimits = limits[user.subscription_plan] || limits.free;
    
    return {
      ...userLimits,
      plan: user.subscription_plan
    };
  }
}

export default UserModel;