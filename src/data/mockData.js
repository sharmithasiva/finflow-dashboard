import { subDays, format } from 'date-fns'

export const CATEGORIES = {
  Food: { color: '#f97316', bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-600 dark:text-orange-400'},
  Transport: { color: '#3b82f6', bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400'},
  Shopping: { color: '#a855f7', bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-600 dark:text-purple-400'},
  Entertainment: { color: '#ec4899', bg: 'bg-pink-100 dark:bg-pink-900/30', text: 'text-pink-600 dark:text-pink-400'},
  Health: { color: '#14b8a6', bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-600 dark:text-teal-400'},
  Bills: { color: '#f59e0b', bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-600 dark:text-amber-400'},
  Salary: { color: '#25a36c', bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-600 dark:text-green-400'},
  Freelance: { color: '#06b6d4', bg: 'bg-cyan-100 dark:bg-cyan-900/30', text: 'text-cyan-600 dark:text-cyan-400'},
  Investments: { color: '#8b5cf6', bg: 'bg-violet-100 dark:bg-violet-900/30', text: 'text-violet-600 dark:text-violet-400'},
}

const seed = [
  { description: 'Monthly Salary', amount: 4800, category: 'Salary', type: 'income', daysAgo: 1 },
  { description: 'Freelance Project – UI Kit', amount: 650, category: 'Freelance', type: 'income', daysAgo: 3 },
  { description: 'Swiggy Order', amount: -42, category: 'Food', type: 'expense', daysAgo: 1 },
  { description: 'Zomato Dinner', amount: -78, category: 'Food', type: 'expense', daysAgo: 2 },
  { description: 'Uber Ride', amount: -18, category: 'Transport', type: 'expense', daysAgo: 2 },
  { description: 'Amazon – Wireless Keyboard', amount: -112, category: 'Shopping', type: 'expense', daysAgo: 4 },
  { description: 'Netflix Subscription', amount: -15, category: 'Entertainment', type: 'expense', daysAgo: 5 },
  { description: 'Gym Membership', amount: -45, category: 'Health', type: 'expense', daysAgo: 5 },
  { description: 'Electricity Bill', amount: -95, category: 'Bills', type: 'expense', daysAgo: 6 },
  { description: 'Mutual Fund SIP', amount: -500, category: 'Investments', type: 'expense', daysAgo: 6 },
  { description: 'Coffee + Lunch', amount: -22, category: 'Food', type: 'expense', daysAgo: 7 },
  { description: 'Rapido Bike Taxi', amount: -8, category: 'Transport', type: 'expense', daysAgo: 7 },
  { description: 'Flipkart – Headphones', amount: -189, category: 'Shopping', type: 'expense', daysAgo: 9 },
  { description: 'Spotify Premium', amount: -10, category: 'Entertainment', type: 'expense', daysAgo: 10 },
  { description: 'Internet Bill (ACT)', amount: -55, category: 'Bills', type: 'expense', daysAgo: 10 },
  { description: 'Freelance – Logo Design', amount: 280, category: 'Freelance', type: 'income', daysAgo: 11 },
  { description: 'Doctor Consultation', amount: -30, category: 'Health', type: 'expense', daysAgo: 12 },
  { description: 'Grocery – Big Basket', amount: -130, category: 'Food', type: 'expense', daysAgo: 13 },
  { description: 'Ola Cab – Airport', amount: -62, category: 'Transport', type: 'expense', daysAgo: 14 },
  { description: 'Amazon Prime Renewal', amount: -15, category: 'Entertainment', type: 'expense', daysAgo: 15 },
  { description: 'Mobile Recharge', amount: -28, category: 'Bills', type: 'expense', daysAgo: 16 },
  { description: 'Dividend – Infosys', amount: 120, category: 'Investments', type: 'income', daysAgo: 17 },
  { description: 'Dominos Pizza', amount: -34, category: 'Food', type: 'expense', daysAgo: 18 },
  { description: 'Metro Card Recharge', amount: -25, category: 'Transport', type: 'expense', daysAgo: 19 },
  { description: 'Myntra – Clothes', amount: -210, category: 'Shopping', type: 'expense', daysAgo: 20 },
  { description: 'Pharmacy – Vitamins', amount: -18, category: 'Health', type: 'expense', daysAgo: 21 },
  { description: 'YouTube Premium', amount: -14, category: 'Entertainment', type: 'expense', daysAgo: 22 },
  { description: 'Gas Bill', amount: -40, category: 'Bills', type: 'expense', daysAgo: 23 },
  { description: 'Freelance – Content Writing', amount: 180, category: 'Freelance', type: 'income', daysAgo: 24 },
  { description: 'Zepto – Groceries', amount: -88, category: 'Food', type: 'expense', daysAgo: 25 },
]

export const TRANSACTIONS = seed.map((t, i) => ({
  id: `txn-${i + 1}`,
  ...t,
  date: format(subDays(new Date(), t.daysAgo), 'yyyy-MM-dd'),
}))

export const MONTHLY_DATA = [
  { month: 'Oct', income: 5200, expenses: 2800 },
  { month: 'Nov', income: 4900, expenses: 3100 },
  { month: 'Dec', income: 6100, expenses: 3800 },
  { month: 'Jan', income: 5400, expenses: 2900 },
  { month: 'Feb', income: 4800, expenses: 2600 },
  { month: 'Mar', income: 5850, expenses: 3250 },
]

export const BALANCE_TREND = [
  { day: '1 Mar', balance: 9200 },
  { day: '5 Mar', balance: 9800 },
  { day: '10 Mar', balance: 9400 },
  { day: '15 Mar', balance: 10100 },
  { day: '20 Mar', balance: 9700 },
  { day: '25 Mar', balance: 11200 },
  { day: '30 Mar', balance: 10850 },
]

export function computeSummary(transactions) {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0)
  const balance = income - expenses

  const byCategory = {}
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      byCategory[t.category] = (byCategory[t.category] || 0) + Math.abs(t.amount)
    })

  const categoryBreakdown = Object.entries(byCategory)
    .map(([name, value]) => ({ name, value, color: CATEGORIES[name]?.color || '#94a3b8' }))
    .sort((a, b) => b.value - a.value)

  return { income, expenses, balance, categoryBreakdown }
}
