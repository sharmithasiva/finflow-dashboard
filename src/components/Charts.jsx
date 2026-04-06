import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useStore } from '../store/useStore'
import { computeSummary, BALANCE_TREND, MONTHLY_DATA } from '../data/mockData'
import clsx from 'clsx'

const formatINR = (v) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v)

function ChartCard({ title, subtitle, children, className = '', delay = '' }) {
  return (
    <div className={clsx('card p-5 animate-in', delay, className)}>
      <div className="mb-4">
        <h3 className="font-semibold text-slate-800 dark:text-white">{title}</h3>
        {subtitle && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-surface-800 border border-slate-100 dark:border-slate-700 rounded-xl shadow-card-md p-3 text-sm">
      <p className="font-medium text-slate-600 dark:text-slate-300 mb-1.5">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-500 dark:text-slate-400">{p.name}:</span>
          <span className="font-semibold text-slate-800 dark:text-white">{formatINR(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

export function BalanceTrendChart({ className, delay }) {
  return (
    <ChartCard title="Balance Trend" subtitle="March 2024" className={className} delay={delay}>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={BALANCE_TREND} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#25a36c" stopOpacity={0.18} />
              <stop offset="95%" stopColor="#25a36c" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="balance"
            name="Balance"
            stroke="#25a36c"
            strokeWidth={2.5}
            fill="url(#balanceGrad)"
            dot={false}
            activeDot={{ r: 5, fill: '#25a36c', strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function MonthlyBarChart({ className, delay }) {
  return (
    <ChartCard title="Monthly Overview" subtitle="Last 6 months" className={className} delay={delay}>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={MONTHLY_DATA} margin={{ top: 4, right: 4, bottom: 0, left: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
          <Bar dataKey="income" name="Income" fill="#25a36c" radius={[4, 4, 0, 0]} maxBarSize={28} />
          <Bar dataKey="expenses" name="Expenses" fill="#f87171" radius={[4, 4, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function SpendingPieChart({ className, delay }) {
  const { transactions } = useStore()
  const { categoryBreakdown } = computeSummary(transactions)

  const RADIAN = Math.PI / 180
  const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.07) return null
    const r = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + r * Math.cos(-midAngle * RADIAN)
    const y = cy + r * Math.sin(-midAngle * RADIAN)
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
        {(percent * 100).toFixed(0)}%
      </text>
    )
  }

  return (
    <ChartCard title="Spending Breakdown" subtitle="By category" className={className} delay={delay}>
      <div className="flex gap-4 items-center">
        <ResponsiveContainer width="55%" height={190}>
          <PieChart>
            <Pie
              data={categoryBreakdown}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={85}
              dataKey="value"
              labelLine={false}
              label={renderLabel}
            >
              {categoryBreakdown.map((entry, i) => (
                <Cell key={i} fill={entry.color} strokeWidth={0} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v) => formatINR(v)}
              contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2 overflow-hidden">
          {categoryBreakdown.slice(0, 6).map((c) => (
            <div key={c.name} className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
              <span className="text-slate-600 dark:text-slate-300 truncate flex-1">{c.name}</span>
              <span className="font-semibold text-slate-700 dark:text-slate-200 font-mono">
                {formatINR(c.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  )
}
