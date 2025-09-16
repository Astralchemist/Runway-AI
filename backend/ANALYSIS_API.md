# Transaction Analysis API

## Overview
Backend service that analyzes transaction data using Claude AI to provide insights about spending patterns, burn rate, and cash flow predictions.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`:
```env
ANTHROPIC_API_KEY=your_claude_api_key_here
PORT=5000
NODE_ENV=development
```

3. Build and start:
```bash
npm run build
npm start
# or for development
npm run dev
```

## API Endpoints

### POST /api/analysis/transactions
Analyzes transaction data and returns financial insights.

**Request Body:**
```json
{
  "transactions": [
    {
      "id": "unique_id",
      "date": "2024-01-15",
      "description": "Office rent",
      "amount": 2500,
      "type": "expense"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "currentRunway": 12.5,
    "monthlyBurnRate": 8500,
    "spendingCategories": [
      {
        "category": "Housing",
        "amount": 2500,
        "percentage": 29.4
      }
    ],
    "predictions": {
      "nextMonthSpending": 8200,
      "runwayInMonths": 12,
      "recommendedActions": [
        "Consider reducing software subscription costs",
        "Look for opportunities to increase revenue"
      ]
    }
  },
  "metadata": {
    "transactionCount": 45,
    "analyzedAt": "2024-01-20T10:30:00Z"
  }
}
```

### GET /api/analysis/health
Health check for the analysis service.

**Response:**
```json
{
  "status": "healthy",
  "service": "analysis",
  "apiKeyConfigured": true,
  "timestamp": "2024-01-20T10:30:00Z"
}
```

## Error Handling

The API includes comprehensive error handling for:
- Invalid request format
- Missing or malformed transaction data
- Claude API failures
- Rate limiting
- Configuration issues

Error responses include specific error codes for better client-side handling:
- `INVALID_INPUT` - Malformed request body
- `INVALID_TRANSACTION_DATA` - Invalid transaction structure
- `INSUFFICIENT_DATA` - Too few transactions for analysis
- `API_CONFIG_ERROR` - Claude API configuration issues
- `RATE_LIMIT_EXCEEDED` - API rate limit hit
- `ANALYSIS_FAILED` - General analysis failure
- `INTERNAL_ERROR` - Server error

## Features

- **Automatic Categorization**: Smart categorization of expenses based on description
- **Spending Pattern Analysis**: Identifies trends and patterns in spending
- **Cash Flow Prediction**: Predicts future spending and runway
- **Actionable Insights**: Provides specific recommendations for improving financial health
- **Robust Error Handling**: Graceful handling of API failures and invalid data
- **Data Validation**: Comprehensive validation of transaction data structure