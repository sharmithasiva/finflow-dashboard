import TransactionsTable from '../components/TransactionsTable'
import { useStore } from '../store/useStore'
import { computeSummary } from '../data/mockData'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

export default function Transactions() {
  const { transactions } = useStore()
  const { income, expenses } = computeSummary(transactions)

  return (
    <div className="space-y-6 pb-8">
      <div className="animate-in">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Transactions</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Browse, filter, and manage all your transactions
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-4 animate-in stagger-1">
        <div className="card p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
            <ArrowUpRight size={20} className="text-green-500" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Income</p>
            <p className="text-lg font-bold text-green-600 dark:text-green-400 font-mono">{formatINR(income)}</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center">
            <ArrowDownRight size={20} className="text-rose-500" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Expenses</p>
            <p className="text-lg font-bold text-rose-500 dark:text-rose-400 font-mono">{formatINR(expenses)}</p>
          </div>
        </div>
      </div>

      <TransactionsTable />
    </div>
  )
}
