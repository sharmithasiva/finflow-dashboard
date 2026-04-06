import { useState } from 'react'
import { format } from 'date-fns'
import {
  Search,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Pencil,
  Trash2,
  Plus,
  Filter,
  X,
  Download,
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { CATEGORIES } from '../data/mockData'
import TransactionModal from './TransactionModal'
import clsx from 'clsx'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.abs(n))

function SortIcon({ field, current, dir }) {
  if (current !== field) return <ChevronsUpDown size={14} className="text-slate-300" />
  return dir === 'asc' ? <ChevronUp size={14} className="text-brand-500" /> : <ChevronDown size={14} className="text-brand-500" />
}

export default function TransactionsTable({ limit }) {
  const { transactions, filters, setFilter, resetFilters, role, deleteTransaction, openAddModal, openEditModal } =
    useStore()

  const isAdmin = role === 'admin'

  // Apply filters
  let filtered = transactions.filter((t) => {
    const q = filters.search.toLowerCase()
    const matchSearch =
      !q || t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
    const matchType = filters.type === 'all' || t.type === filters.type
    const matchCat = filters.category === 'all' || t.category === filters.category
    return matchSearch && matchType && matchCat
  })

  filtered.sort((a, b) => {
    if (filters.sortBy === 'amount') {
      return filters.sortDir === 'asc'
        ? Math.abs(a.amount) - Math.abs(b.amount)
        : Math.abs(b.amount) - Math.abs(a.amount)
    }
    return filters.sortDir === 'asc'
      ? new Date(a.date) - new Date(b.date)
      : new Date(b.date) - new Date(a.date)
  })

  if (limit) filtered = filtered.slice(0, limit)

  const toggleSort = (field) => {
    if (filters.sortBy === field) {
      setFilter('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setFilter('sortBy', field)
      setFilter('sortDir', 'desc')
    }
  }

  const handleExport = () => {
    const csv = [
      ['Date', 'Description', 'Category', 'Type', 'Amount'].join(','),
      ...filtered.map((t) =>
        [t.date, `"${t.description}"`, t.category, t.type, t.amount].join(',')
      ),
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'transactions.csv'
    a.click()
  }

  const categories = [...new Set(transactions.map((t) => t.category))].sort()
  const hasActiveFilters = filters.search || filters.type !== 'all' || filters.category !== 'all'

  return (
    <>
      <TransactionModal />

      {/* Controls */}
      {!limit && (
        <div className="flex flex-wrap gap-3 mb-4 animate-in stagger-1">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search transactions…"
              value={filters.search}
              onChange={(e) => setFilter('search', e.target.value)}
              className="input-field pl-9"
            />
          </div>

          {/* Type filter */}
          <select
            value={filters.type}
            onChange={(e) => setFilter('type', e.target.value)}
            className="input-field !w-auto"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Category filter */}
          <select
            value={filters.category}
            onChange={(e) => setFilter('category', e.target.value)}
            className="input-field !w-auto"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {hasActiveFilters && (
            <button onClick={resetFilters} className="btn-ghost !text-rose-500 !gap-1.5">
              <X size={14} /> Clear
            </button>
          )}

          <div className="flex gap-2 ml-auto">
            <button onClick={handleExport} className="btn-ghost">
              <Download size={15} /> Export CSV
            </button>
            {isAdmin && (
              <button onClick={openAddModal} className="btn-primary">
                <Plus size={16} /> Add
              </button>
            )}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="card overflow-hidden animate-in stagger-2">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/50">
                <th
                  className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide cursor-pointer hover:text-brand-500 transition-colors select-none"
                  onClick={() => toggleSort('date')}
                >
                  <div className="flex items-center gap-1.5">
                    Date <SortIcon field="date" current={filters.sortBy} dir={filters.sortDir} />
                  </div>
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Description
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Category
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Type
                </th>
                <th
                  className="px-5 py-3 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide cursor-pointer hover:text-brand-500 transition-colors select-none"
                  onClick={() => toggleSort('amount')}
                >
                  <div className="flex items-center justify-end gap-1.5">
                    Amount <SortIcon field="amount" current={filters.sortBy} dir={filters.sortDir} />
                  </div>
                </th>
                {isAdmin && !limit && (
                  <th className="px-5 py-3 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-400 dark:text-slate-500">
                    <Filter size={32} className="mx-auto mb-2 opacity-40" />
                    <p className="font-medium">No transactions found</p>
                    <p className="text-sm mt-1">Try adjusting your filters</p>
                  </td>
                </tr>
              ) : (
                filtered.map((t, i) => {
                  const cat = CATEGORIES[t.category]
                  return (
                    <tr
                      key={t.id}
                      className={clsx(
                        'border-b border-slate-50 dark:border-slate-700/30 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors',
                        i === filtered.length - 1 && 'border-0'
                      )}
                    >
                      <td className="px-5 py-3.5 text-sm text-slate-500 dark:text-slate-400 font-mono whitespace-nowrap">
                        {format(new Date(t.date), 'dd MMM yy')}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <span className="text-base">{cat?.icon}</span>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                            {t.description}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={clsx('badge', cat?.bg, cat?.text)}>
                          {t.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={clsx(
                            'badge',
                            t.type === 'income'
                              ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                              : 'bg-rose-50 dark:bg-rose-900/20 text-rose-500 dark:text-rose-400'
                          )}
                        >
                          {t.type === 'income' ? '▲' : '▼'} {t.type}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span
                          className={clsx(
                            'text-sm font-semibold font-mono',
                            t.type === 'income'
                              ? 'text-green-600 dark:text-green-400'
                              : 'text-rose-500 dark:text-rose-400'
                          )}
                        >
                          {t.type === 'income' ? '+' : '-'}{formatINR(t.amount)}
                        </span>
                      </td>
                      {isAdmin && !limit && (
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => openEditModal(t)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all"
                            >
                              <Pencil size={14} />
                            </button>
                            <button
                              onClick={() => deleteTransaction(t.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer count */}
        {filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-slate-50 dark:border-slate-700/30 flex items-center justify-between">
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Showing <span className="font-medium text-slate-600 dark:text-slate-300">{filtered.length}</span>{' '}
              {filtered.length === 1 ? 'transaction' : 'transactions'}
            </p>
            {limit && (
              <a href="/transactions" className="text-xs font-medium text-brand-500 hover:text-brand-600 transition-colors">
                View all →
              </a>
            )}
          </div>
        )}
      </div>
    </>
  )
}
