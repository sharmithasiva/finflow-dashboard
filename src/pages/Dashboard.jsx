import DashboardCards from '../components/DashboardCards'
import { BalanceTrendChart, MonthlyBarChart, SpendingPieChart } from '../components/Charts'
import TransactionsTable from '../components/TransactionsTable'
import Insights from '../components/Insights'
import { useStore } from '../store/useStore'
import { Shield, Eye } from 'lucide-react'

export default function Dashboard() {
  const { role } = useStore()

  return (
    <div className="space-y-6 pb-8">
      {/* Page header */}
      <div className="flex items-start justify-between animate-in">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Welcome back — here's your financial overview
          </p>
        </div>
        <span
          className={`badge mt-1 ${
            role === 'admin'
              ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
              : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
          }`}
        >
          {role === 'admin' ? <Shield size={11} /> : <Eye size={11} />}
          {role === 'admin' ? 'Admin' : 'Viewer'}
        </span>
      </div>

      {/* Summary cards */}
      <DashboardCards />

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <BalanceTrendChart className="lg:col-span-2" delay="stagger-4" />
        <SpendingPieChart delay="stagger-5" />
      </div>

      {/* Monthly bar */}
      <MonthlyBarChart delay="stagger-5" />

      {/* Insights strip */}
      <div>
        <h2 className="font-semibold text-slate-700 dark:text-slate-200 mb-3 animate-in stagger-5">
          Key Insights
        </h2>
        <Insights compact />
      </div>

      {/* Recent transactions */}
      <div>
        <div className="flex items-center justify-between mb-3 animate-in stagger-5">
          <h2 className="font-semibold text-slate-700 dark:text-slate-200">Recent Transactions</h2>
          <a
            href="/transactions"
            className="text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors"
          >
            View all →
          </a>
        </div>
        <TransactionsTable limit={6} />
      </div>
    </div>
  )
}
