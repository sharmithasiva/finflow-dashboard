import Insights from '../components/Insights'
import { MonthlyBarChart, SpendingPieChart } from '../components/Charts'
import { useStore } from '../store/useStore'
import { computeSummary, CATEGORIES, MONTHLY_DATA } from '../data/mockData'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import clsx from 'clsx'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

function MonthCompareRow({ month, income, expenses }) {
  const net = income - expenses
  const isPositive = net >= 0
  return (
    <div className="flex items-center gap-4 py-3 border-b border-slate-50 dark:border-slate-700/30 last:border-0">
      <span className="text-sm font-medium text-slate-600 dark:text-slate-300 w-10">{month}</span>
      <div className="flex-1 flex gap-2">
        <div className="h-2 rounded-full bg-brand-400" style={{ width: `${(income / 7000) * 100}%`, minWidth: 4 }} />
      </div>
      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 w-20 text-right">{formatINR(income)}</span>
      <div className="flex-1 flex gap-2">
        <div className="h-2 rounded-full bg-rose-400" style={{ width: `${(expenses / 7000) * 100}%`, minWidth: 4 }} />
      </div>
      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 w-20 text-right">{formatINR(expenses)}</span>
      <span className={clsx('text-xs font-semibold font-mono w-20 text-right', isPositive ? 'text-green-500' : 'text-rose-500')}>
        {isPositive ? '+' : ''}{formatINR(net)}
      </span>
    </div>
  )
}

export default function InsightsPage() {
  const { transactions } = useStore()
  const { categoryBreakdown, income, expenses } = computeSummary(transactions)

  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0

  return (
    <div className="space-y-6 pb-8">
      <div className="animate-in">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Insights</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Understand your spending patterns and financial health
        </p>
      </div>

      {/* KPI cards */}
      <Insights />

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MonthlyBarChart delay="stagger-2" />
        <SpendingPieChart delay="stagger-3" />
      </div>

      {/* Monthly comparison table */}
      <div className="card p-5 animate-in stagger-3">
        <h3 className="font-semibold text-slate-800 dark:text-white mb-1">Monthly Breakdown</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">Income vs Expenses vs Net per month</p>
        <div className="flex items-center gap-4 mb-2 px-0">
          <span className="w-10" />
          <span className="flex-1 text-xs font-semibold text-slate-400 uppercase tracking-wide">Income</span>
          <span className="w-20" />
          <span className="flex-1 text-xs font-semibold text-slate-400 uppercase tracking-wide">Expenses</span>
          <span className="w-20" />
          <span className="w-20 text-right text-xs font-semibold text-slate-400 uppercase tracking-wide">Net</span>
        </div>
        {MONTHLY_DATA.map((m) => (
          <MonthCompareRow key={m.month} {...m} />
        ))}
      </div>

      {/* Category deep-dive */}
      <div className="card p-5 animate-in stagger-4">
        <h3 className="font-semibold text-slate-800 dark:text-white mb-1">Category Deep Dive</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">Ranked by total spending</p>
        <div className="space-y-3">
          {categoryBreakdown.map((cat, i) => {
            const meta = CATEGORIES[cat.name]
            const pct = expenses > 0 ? ((cat.value / expenses) * 100).toFixed(1) : 0
            return (
              <div key={cat.name} className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500 w-4">{i + 1}</span>
                <span className="w-4" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200 w-28">{cat.name}</span>
                <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, background: cat.color }}
                  />
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500 w-10 text-right">{pct}%</span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 font-mono w-24 text-right">
                  {formatINR(cat.value)}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Savings health */}
      <div className="card p-5 animate-in stagger-5">
        <h3 className="font-semibold text-slate-800 dark:text-white mb-1">Savings Health</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">
          Your current savings rate is{' '}
          <span className={clsx('font-bold', savingsRate >= 20 ? 'text-green-500' : 'text-amber-500')}>
  {savingsRate.toFixed(1)}%
</span>{' '}
— {savingsRate >= 20
  ? `${(savingsRate - 20).toFixed(1)}% above the recommended 20% target`
  : `${(20 - savingsRate).toFixed(1)}% below target`}
        </p>
        <div className="relative h-4 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className={clsx(
              'absolute left-0 top-0 h-full rounded-full transition-all duration-700',
              savingsRate >= 30 ? 'bg-brand-500' : savingsRate >= 20 ? 'bg-amber-400' : 'bg-rose-400'
            )}
            style={{ width: `${Math.min(savingsRate, 100)}%` }}
          />
          {/* 20% target marker */}
          <div
            className="absolute top-0 h-full w-0.5 bg-white/60"
            style={{ left: '20%' }}
            title="20% savings target"
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-xs text-slate-400">0%</span>
          <span className="text-xs text-slate-400">Target: 20%</span>
          <span className="text-xs text-slate-400">50%+</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: 'Total Income', value: formatINR(income), color: 'text-green-500' },
            { label: 'Total Expenses', value: formatINR(expenses), color: 'text-rose-500' },
            { label: 'Net Saved', value: formatINR(income - expenses), color: 'text-brand-500' },
          ].map((s) => (
            <div key={s.label} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-400 dark:text-slate-500">{s.label}</p>
              <p className={clsx('text-base font-bold font-mono mt-0.5', s.color)}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
