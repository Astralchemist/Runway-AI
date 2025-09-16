# PostgreSQL Database Setup Guide

## Overview
Complete PostgreSQL integration with user authentication, transaction management, and AI-powered analysis.

## Prerequisites

1. **Install PostgreSQL** (version 12+)
   - Windows: Download from https://www.postgresql.org/download/windows/
   - macOS: `brew install postgresql`
   - Ubuntu: `sudo apt-get install postgresql postgresql-contrib`

2. **Install Node.js dependencies**
   ```bash
   npm install
   ```

## Database Setup

### 1. Create Database and User

```sql
-- Connect to PostgreSQL as superuser
sudo -u postgres psql

-- Create database
CREATE DATABASE runway_ai;

-- Create user (optional - you can use postgres user)
CREATE USER runway_user WITH PASSWORD 'secure_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE runway_ai TO runway_user;

-- Exit psql
\q
```

### 2. Configure Environment Variables

Update `.env` file:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=runway_ai
DB_USER=postgres  # or runway_user if created
DB_PASSWORD=your_password_here
DB_MAX_CONNECTIONS=20

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-in-production-make-it-long

# Claude AI API
ANTHROPIC_API_KEY=your-anthropic-api-key
```

### 3. Run Migrations

```bash
# Run all pending migrations
npm run migrate

# Check migration status
npm run migrate status

# Rollback last migration (if needed)
npm run migrate rollback
```

### 4. Start the Server

```bash
# Development
npm run dev

# Production
npm run build && npm start
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### Transactions Table
```sql
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    description TEXT NOT NULL,
    amount DECIMAL(15,2) NOT NULL CHECK (amount > 0),
    type VARCHAR(10) NOT NULL CHECK (type IN ('income', 'expense')),
    category VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update user profile

### Transactions
- `GET /api/transactions` - Get user transactions (with filters)
- `POST /api/transactions` - Create single transaction
- `POST /api/transactions/bulk` - Create multiple transactions
- `GET /api/transactions/stats` - Get transaction statistics
- `GET /api/transactions/monthly` - Get monthly breakdown
- `GET /api/transactions/:id` - Get specific transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Analysis
- `POST /api/analysis/transactions` - AI-powered transaction analysis
- `GET /api/analysis/health` - Check analysis service status

### File Upload
- `POST /api/upload/csv` - Upload and parse CSV transactions

## Example Usage

### 1. Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Create Transaction
```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "date": "2024-01-15",
    "description": "Coffee shop",
    "amount": 5.50,
    "type": "expense",
    "category": "Food"
  }'
```

### 4. Get Transactions
```bash
curl -X GET "http://localhost:5000/api/transactions?limit=10&type=expense" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Get Analysis
```bash
curl -X POST http://localhost:5000/api/analysis/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "transactions": [
      {
        "id": "1",
        "date": "2024-01-15",
        "description": "Coffee",
        "amount": 5.50,
        "type": "expense"
      }
    ]
  }'
```

## Security Features

- ✅ **Password Hashing**: bcrypt with 12 salt rounds
- ✅ **JWT Authentication**: 7-day expiration with secure signing
- ✅ **Input Validation**: Comprehensive request validation
- ✅ **SQL Injection Protection**: Parameterized queries
- ✅ **CORS Configuration**: Configurable origins
- ✅ **User Isolation**: All data scoped to authenticated user

## Performance Features

- ✅ **Database Indexes**: Optimized queries for user data
- ✅ **Connection Pooling**: Efficient database connections
- ✅ **Pagination**: Large dataset handling
- ✅ **Bulk Operations**: Efficient multi-transaction inserts
- ✅ **Query Optimization**: Proper WHERE clauses and indexes

## Troubleshooting

### Database Connection Issues
```bash
# Test PostgreSQL connection
psql -h localhost -p 5432 -U postgres -d runway_ai

# Check if PostgreSQL is running
# Windows: Check Services
# macOS/Linux: sudo systemctl status postgresql
```

### Migration Issues
```bash
# Reset migrations (caution: drops all data)
DROP TABLE IF EXISTS schema_migrations, transactions, users CASCADE;

# Re-run migrations
npm run migrate
```

### JWT Token Issues
- Ensure `JWT_SECRET` is set in `.env`
- Token expires after 7 days - users need to re-login
- Check token format: `Authorization: Bearer <token>`

## Production Deployment

1. **Environment Variables**:
   - Use strong, unique `JWT_SECRET`
   - Set `NODE_ENV=production`
   - Use secure database credentials

2. **Database Security**:
   - Enable SSL connections
   - Use connection pooling
   - Regular backups

3. **Server Security**:
   - Use HTTPS
   - Configure proper CORS origins
   - Enable rate limiting
   - Use environment-specific configs

The database integration is now complete with full authentication, transaction management, and AI analysis capabilities!