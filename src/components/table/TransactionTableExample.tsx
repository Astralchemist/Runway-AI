import React, { useState, useEffect } from 'react';
import TransactionTable, { Transaction } from './TransactionTable';

// Mock data
const generateMockTransactions = (): Transaction[] => {
  const categories = [
    'groceries', 'restaurant', 'gas', 'utilities', 'rent', 'salary',
    'freelance', 'shopping', 'entertainment', 'healthcare', 'insurance',
    'education', 'travel', 'subscription', 'investment', 'dividend'
  ];
  
  const merchants = [
    'Whole Foods', 'Starbucks', 'Shell', 'Amazon', 'Netflix', 'Spotify',
    'Uber', 'Target', 'Home Depot', 'CVS Pharmacy', 'Apple Store',
    'Google Pay', 'PayPal', 'Venmo', 'Chase Bank', 'Wells Fargo'
  ];

  const accounts = ['Checking', 'Savings', 'Credit Card', 'Investment'];
  const statuses: Transaction['status'][] = ['completed', 'pending', 'failed'];

  return Array.from({ length: 150 }, (_, i) => {
    const isIncome = Math.random() < 0.3; // 30% chance of income
    const category = categories[Math.floor(Math.random() * categories.length)];
    const merchant = merchants[Math.floor(Math.random() * merchants.length)];
    const amount = isIncome 
      ? Math.floor(Math.random() * 5000) + 1000 // Income: $1000-$6000
      : Math.floor(Math.random() * 500) + 10;   // Expense: $10-$510
    
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 90)); // Last 90 days
    
    return {
      id: `txn-${i + 1}`,
      date: date.toISOString(),
      description: isIncome 
        ? `${category.charAt(0).toUpperCase() + category.slice(1)} Payment`
        : `Purchase at ${merchant}`,
      category,
      amount: isIncome ? amount : -amount,
      type: isIncome ? 'income' : 'expense',
      status: statuses[Math.floor(Math.random() * statuses.length)],
      account: accounts[Math.floor(Math.random() * accounts.length)],
      merchant: isIncome ? undefined : merchant
    };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

const TransactionTableExample: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setTransactions(generateMockTransactions());
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleTransactionClick = (transaction: Transaction) => {
    console.log('Transaction clicked:', transaction);
    // Handle transaction click (e.g., open modal, navigate to detail page)
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income' && t.status === 'completed')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense' && t.status === 'completed')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const netCashFlow = totalIncome - totalExpenses;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Transactions</h1>
          <p className="text-gray-600">Monitor your financial transactions and spending patterns</p>
        </div>

        {/* Summary Cards */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-card border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Income</p>
                  <p className="text-2xl font-bold text-success-600">
                    ${totalIncome.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-card border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${totalExpenses.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-card border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Net Cash Flow</p>
                  <p className={`text-2xl font-bold ${
                    netCashFlow >= 0 ? 'text-success-600' : 'text-error-600'
                  }`}>
                    {netCashFlow >= 0 ? '+' : ''}${netCashFlow.toLocaleString()}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  netCashFlow >= 0 ? 'bg-success-100' : 'bg-error-100'
                }`}>
                  <svg className={`w-6 h-6 ${
                    netCashFlow >= 0 ? 'text-success-600' : 'text-error-600'
                  }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transaction Table */}
        <TransactionTable
          transactions={transactions}
          loading={loading}
          onTransactionClick={handleTransactionClick}
        />
      </div>
    </div>
  );
};

export default TransactionTableExample;