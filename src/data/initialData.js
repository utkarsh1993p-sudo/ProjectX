export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investment Returns', 'Rental Income', 'Side Business', 'Other Income'],
  expense: ['Housing', 'Food & Dining', 'Transportation', 'Utilities', 'Healthcare', 'Entertainment', 'Shopping', 'Education', 'Travel', 'Insurance', 'Other'],
};

export const GOAL_ICONS = ['🏠', '🚗', '✈️', '🎓', '💍', '🏖️', '💻', '💰', '🏋️', '🎯', '🌍', '🛡️'];

export const INVESTMENT_TYPES = ['Stocks', 'ETF', 'Mutual Fund', 'Crypto', 'Bonds', 'Real Estate', 'Commodities', 'Other'];

export const CHART_COLORS = ['#4ade80', '#60a5fa', '#f472b6', '#fb923c', '#a78bfa', '#34d399', '#fbbf24', '#f87171'];

export const sampleTransactions = [
  { id: 1, date: '2026-03-01', description: 'Monthly Salary', category: 'Salary', type: 'income', amount: 8500 },
  { id: 2, date: '2026-03-02', description: 'Apartment Rent', category: 'Housing', type: 'expense', amount: 1800 },
  { id: 3, date: '2026-03-03', description: 'Grocery Shopping', category: 'Food & Dining', type: 'expense', amount: 220 },
  { id: 4, date: '2026-03-05', description: 'Netflix & Spotify', category: 'Entertainment', type: 'expense', amount: 28 },
  { id: 5, date: '2026-03-07', description: 'Freelance Project', category: 'Freelance', type: 'income', amount: 1200 },
  { id: 6, date: '2026-03-08', description: 'Electric Bill', category: 'Utilities', type: 'expense', amount: 95 },
  { id: 7, date: '2026-03-10', description: 'Restaurant Dinner', category: 'Food & Dining', type: 'expense', amount: 85 },
  { id: 8, date: '2026-03-12', description: 'Gas & Fuel', category: 'Transportation', type: 'expense', amount: 60 },
  { id: 9, date: '2026-03-14', description: 'Online Course', category: 'Education', type: 'expense', amount: 49 },
  { id: 10, date: '2026-03-15', description: 'Dividend Payment', category: 'Investment Returns', type: 'income', amount: 340 },
  { id: 11, date: '2026-03-18', description: 'Gym Membership', category: 'Healthcare', type: 'expense', amount: 45 },
  { id: 12, date: '2026-03-20', description: 'Amazon Shopping', category: 'Shopping', type: 'expense', amount: 130 },
  { id: 13, date: '2026-03-22', description: 'Car Insurance', category: 'Insurance', type: 'expense', amount: 110 },
  { id: 14, date: '2026-03-24', description: 'Side Business', category: 'Side Business', type: 'income', amount: 450 },
];

export const sampleGoals = [
  { id: 1, name: 'Emergency Fund', icon: '🛡️', target: 20000, saved: 14500, deadline: '2026-12-31', color: '#4ade80' },
  { id: 2, name: 'Vacation to Japan', icon: '✈️', target: 5000, saved: 2200, deadline: '2026-08-01', color: '#60a5fa' },
  { id: 3, name: 'New Car', icon: '🚗', target: 35000, saved: 8000, deadline: '2027-06-01', color: '#f472b6' },
];

export const sampleInvestments = [
  { id: 1, name: 'Apple Inc.', ticker: 'AAPL', type: 'Stocks', shares: 15, buyPrice: 175, currentPrice: 198, quantity: 15 },
  { id: 2, name: 'S&P 500 ETF', ticker: 'VOO', type: 'ETF', shares: 20, buyPrice: 430, currentPrice: 478, quantity: 20 },
  { id: 3, name: 'Bitcoin', ticker: 'BTC', type: 'Crypto', shares: 0.5, buyPrice: 52000, currentPrice: 67000, quantity: 0.5 },
  { id: 4, name: 'Microsoft Corp.', ticker: 'MSFT', type: 'Stocks', shares: 10, buyPrice: 380, currentPrice: 415, quantity: 10 },
  { id: 5, name: 'Total Bond ETF', ticker: 'BND', type: 'Bonds', shares: 30, buyPrice: 72, currentPrice: 74, quantity: 30 },
];

export const monthlyData = [
  { month: 'Oct', income: 9200, expenses: 3100 },
  { month: 'Nov', income: 9800, expenses: 2900 },
  { month: 'Dec', income: 11200, expenses: 4200 },
  { month: 'Jan', income: 9500, expenses: 3300 },
  { month: 'Feb', income: 10100, expenses: 3050 },
  { month: 'Mar', income: 10490, expenses: 2622 },
];
