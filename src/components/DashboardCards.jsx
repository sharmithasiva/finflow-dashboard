import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { useStore } from '../store/useStore'
import { computeSummary } from '../data/mockData'
import clsx from 'clsx'

function formatCurrency(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.abs(n))
}

function StatCard({ title, value, change, icon: Icon, accent, delay }) {
  const isPositive = change >= 0
  return (
    <div className={clsx('card card-hover p-5 animate-in', delay)}>
      <div className="flex items-start justify-between mb-4">
        <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center', accent.bg)}>
          <Icon size={20} className={accent.text} strokeWidth={2} />
        </div>
        <span
          className={clsx(
            'badge',
            isPositive
              ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
              : 'bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400'
          )}
        >
          {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {Math.abs(change)}%
        </span>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">{title}</p>
      <p className="text-2xl font-bold text-slate-800 dark:text-white font-mono tracking-tight">
        {formatCurrency(value)}
      </p>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">vs last month</p>
    </div>
  )
}

export default function DashboardCards() {
  const { transactions } = useStore()
  const { income, expenses, balance } = computeSummary(transactions)

  const cards = [
    {
      title: 'Total Balance',
      value: balance,
      change: 8.2,
      icon: Wallet,
      accent: { bg: 'bg-brand-50 dark:bg-brand-900/20', text: 'text-brand-500' },
      delay: 'stagger-1',
    },
    {
      title: 'Total Income',
      value: income,
      change: 12.4,
      icon: TrendingUp,
      accent: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-500' },
      delay: 'stagger-2',
    },
    {
      title: 'Total Expenses',
      value: expenses,
      change: -4.1,
      icon: TrendingDown,
      accent: { bg: 'bg-rose-50 dark:bg-rose-900/20', text: 'text-rose-500' },
      delay: 'stagger-3',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((c) => (
        <StatCard key={c.title} {...c} />
      ))}
    </div>
  )
}
