export const transactions = [
  { id: 1, description: "Grocery Store", category: "Food", amount: -45.5, date: "2024-10-23", type: "expense" },
  { id: 2, description: "Salary Deposit", category: "Income", amount: 3500, date: "2024-10-20", type: "income" },
  { id: 3, description: "Gas Station", category: "Transport", amount: -35.0, date: "2024-10-19", type: "expense" },
  { id: 4, description: "Restaurant", category: "Food", amount: -62.3, date: "2024-10-18", type: "expense" },
  {
    id: 5,
    description: "Movie Tickets",
    category: "Entertainment",
    amount: -28.0,
    date: "2024-10-17",
    type: "expense",
  },
  { id: 6, description: "Electric Bill", category: "Utilities", amount: -120.0, date: "2024-10-15", type: "expense" },
  { id: 7, description: "Freelance Work", category: "Income", amount: 500, date: "2024-10-14", type: "income" },
  { id: 8, description: "Coffee Shop", category: "Food", amount: -5.5, date: "2024-10-13", type: "expense" },
];

export const chartData = [
  { month: "Jan", spent: 2400, budget: 3000 },
  { month: "Feb", spent: 1398, budget: 3000 },
  { month: "Mar", spent: 2800, budget: 3000 },
  { month: "Apr", spent: 3908, budget: 3000 },
  { month: "May", spent: 4800, budget: 3000 },
  { month: "Jun", spent: 3800, budget: 3000 },
];

export const categoryData = [
  { name: "Food", value: 1200, percentage: 30 },
  { name: "Transport", value: 800, percentage: 20 },
  { name: "Entertainment", value: 600, percentage: 15 },
  { name: "Utilities", value: 1000, percentage: 25 },
  { name: "Other", value: 400, percentage: 10 },
];

export const categoriesData = [
  { id: 1, name: "Food & Dining", color: "bg-chart-1", icon: "🍔", transactions: 24, total: 320 },
  { id: 2, name: "Transportation", color: "bg-chart-2", icon: "🚗", transactions: 12, total: 180 },
  { id: 3, name: "Entertainment", color: "bg-chart-3", icon: "🎬", transactions: 8, total: 150 },
  { id: 4, name: "Utilities", color: "bg-chart-4", icon: "💡", transactions: 4, total: 380 },
  { id: 5, name: "Shopping", color: "bg-chart-5", icon: "🛍️", transactions: 15, total: 420 },
  { id: 6, name: "Healthcare", color: "bg-gray-500", icon: "⚕️", transactions: 3, total: 200 },
];

export const budgets = [
  { id: 1, category: "Food & Dining", limit: 500, spent: 320, percentage: 64 },
  { id: 2, category: "Transportation", limit: 300, spent: 180, percentage: 60 },
  { id: 3, category: "Entertainment", limit: 200, spent: 150, percentage: 75 },
  { id: 4, category: "Utilities", limit: 400, spent: 380, percentage: 95 },
  { id: 5, category: "Shopping", limit: 300, spent: 120, percentage: 40 },
];