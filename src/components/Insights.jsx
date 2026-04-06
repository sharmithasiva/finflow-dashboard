import { TrendingUp, TrendingDown, AlertCircle, Award, ArrowUp, ArrowDown } from 'lucide-react'
import { useStore } from '../store/useStore'
import { computeSummary, CATEGORIES, MONTHLY_DATA } from '../data/mockData'
import clsx from 'clsx'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

function InsightCard({ icon: Icon, iconClass, title, value, sub, accent, delay }) {
  return (
    <div className={clsx('card card-hover p-5 animate-in', delay)}>
      <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center mb-4', accent)}>
        <Icon size={20} className={iconClass} strokeWidth={2} />
      </div>
      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
        {title}
      </p>
      <p className="text-xl font-bold text-slate-800 dark:text-white">{value}</p>
      {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{sub}</p>}
    </div>
  )
}

export default function Insights({ compact = false }) {
  const { transactions } = useStore()
  const { income, expenses, categoryBreakdown } = computeSummary(transactions)

  const savingsRate = income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : 0
  const topCategory = categoryBreakdown[0]
  const topCategoryMeta = topCategory ? CATEGORIES[topCategory.name] : null

  // Monthly comparison
  const lastMonth = MONTHLY_DATA[MONTHLY_DATA.length - 2]
  const thisMonth = MONTHLY_DATA[MONTHLY_DATA.length - 1]
  const expenseDelta = thisMonth
    ? (((thisMonth.expenses - lastMonth.expenses) / lastMonth.expenses) * 100).toFixed(1)
    : 0
  const incomeDelta = thisMonth
    ? (((thisMonth.income - lastMonth.income) / lastMonth.income) * 100).toFixed(1)
    : 0

  const cards = [
    {
      icon: Award,
      iconClass: 'text-amber-500',
      title: 'Top Spending Category',
      value: topCategory ? topCategory.name : '—',
      sub: topCategory ? `${formatINR(topCategory.value)} spent` : 'No data',
      accent: 'bg-amber-50 dark:bg-amber-900/20',
      delay: 'stagger-1',
    },
    {
      icon: TrendingUp,
      iconClass: 'text-brand-500',
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      sub:
        savingsRate >= 20
          ? `💪 ${savingsRate}% — ${(savingsRate / 20).toFixed(1)}× above target`
          : `⚠️ ${(20 - savingsRate).toFixed(1)}% below recommended 20%`,
      accent: 'bg-brand-50 dark:bg-brand-900/20',
      delay: 'stagger-2',
    },
    {
      icon: expenseDelta > 0 ? TrendingUp : TrendingDown,
      iconClass: expenseDelta > 0 ? 'text-rose-500' : 'text-green-500',
      title: 'Expense Change (MoM)',
      value: `${expenseDelta > 0 ? '+' : ''}${expenseDelta}%`,
      sub: expenseDelta > 0 ? 'Higher than last month' : 'Lower than last month',
      accent: expenseDelta > 0 ? 'bg-rose-50 dark:bg-rose-900/20' : 'bg-green-50 dark:bg-green-900/20',
      delay: 'stagger-3',
    },
    {
      icon: incomeDelta >= 0 ? ArrowUp : ArrowDown,
      iconClass: incomeDelta >= 0 ? 'text-green-500' : 'text-rose-500',
      title: 'Income Change (MoM)',
      value: `${incomeDelta > 0 ? '+' : ''}${incomeDelta}%`,
      sub: `vs ₹${(lastMonth?.income / 1000).toFixed(1)}k last month`,
      accent: incomeDelta >= 0 ? 'bg-green-50 dark:bg-green-900/20' : 'bg-rose-50 dark:bg-rose-900/20',
      delay: 'stagger-4',
    },
  ]

  return (
    <div className={clsx('grid gap-4', compact ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4')}>
      {cards.map((c) => (
        <InsightCard key={c.title} {...c} />
      ))}
    </div>
  )
}
