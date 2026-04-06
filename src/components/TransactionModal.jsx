import { useEffect, useState } from 'react'
import { X, Save } from 'lucide-react'
import { useStore } from '../store/useStore'
import { CATEGORIES } from '../data/mockData'
import clsx from 'clsx'

const EMPTY_FORM = {
  description: '',
  amount: '',
  category: 'Food',
  type: 'expense',
  date: new Date().toISOString().slice(0, 10),
}

export default function TransactionModal() {
  const { modal, closeModal, addTransaction, editTransaction } = useStore()
  const { open, mode, transaction } = modal

  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (open) {
      if (mode === 'edit' && transaction) {
        setForm({
          description: transaction.description,
          amount: Math.abs(transaction.amount).toString(),
          category: transaction.category,
          type: transaction.type,
          date: transaction.date,
        })
      } else {
        setForm(EMPTY_FORM)
      }
      setErrors({})
    }
  }, [open, mode, transaction])

  const validate = () => {
    const e = {}
    if (!form.description.trim()) e.description = 'Required'
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Enter a valid amount'
    if (!form.date) e.date = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    const payload = {
      description: form.description.trim(),
      amount: form.type === 'expense' ? -Number(form.amount) : Number(form.amount),
      category: form.category,
      type: form.type,
      date: form.date,
    }
    if (mode === 'edit') {
      editTransaction(transaction.id, payload)
    } else {
      addTransaction(payload)
    }
    closeModal()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeModal} />
      <div className="relative bg-white dark:bg-surface-800 rounded-2xl shadow-2xl w-full max-w-md border border-slate-100 dark:border-slate-700 animate-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-700/50">
          <h2 className="font-semibold text-slate-800 dark:text-white">
            {mode === 'edit' ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button onClick={closeModal} className="btn-ghost !p-2">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Type toggle */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
              Type
            </label>
            <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-0.5 gap-0.5">
              {['expense', 'income'].map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setForm((f) => ({ ...f, type: t }))
                    // auto-set a matching category
                    if (t === 'income' && !['Salary', 'Freelance', 'Investments'].includes(form.category)) {
                      setForm((f) => ({ ...f, type: t, category: 'Salary' }))
                    } else if (t === 'expense' && ['Salary', 'Freelance', 'Investments'].includes(form.category)) {
                      setForm((f) => ({ ...f, type: t, category: 'Food' }))
                    } else {
                      setForm((f) => ({ ...f, type: t }))
                    }
                  }}
                  className={clsx(
                    'flex-1 py-2 rounded-lg text-sm font-medium transition-all',
                    form.type === t
                      ? t === 'income'
                        ? 'bg-green-500 text-white shadow-sm'
                        : 'bg-rose-500 text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  )}
                >
                  {t === 'income' ? '▲ Income' : '▼ Expense'}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
              Description
            </label>
            <input
              className={clsx('input-field', errors.description && 'border-rose-400 focus:ring-rose-400')}
              placeholder="e.g. Monthly Salary"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
            {errors.description && <p className="mt-1 text-xs text-rose-500">{errors.description}</p>}
          </div>

          {/* Amount + Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                Amount (₹)
              </label>
              <input
                type="number"
                className={clsx('input-field', errors.amount && 'border-rose-400 focus:ring-rose-400')}
                placeholder="0"
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              />
              {errors.amount && <p className="mt-1 text-xs text-rose-500">{errors.amount}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                Date
              </label>
              <input
                type="date"
                className={clsx('input-field', errors.date && 'border-rose-400 focus:ring-rose-400')}
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
              Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(CATEGORIES)
                .filter(([name]) =>
                  form.type === 'income'
                    ? ['Salary', 'Freelance', 'Investments'].includes(name)
                    : !['Salary', 'Freelance', 'Investments'].includes(name)
                )
                .map(([name, meta]) => (
                  <button
                    key={name}
                    onClick={() => setForm((f) => ({ ...f, category: name }))}
                    className={clsx(
                      'flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-medium border transition-all',
                      form.category === name
                        ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'
                    )}
                  >
                    <span className="text-lg">{meta.icon}</span>
                    {name}
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 pt-0">
          <button onClick={closeModal} className="btn-ghost flex-1 justify-center">
            Cancel
          </button>
          <button onClick={handleSubmit} className="btn-primary flex-1 justify-center">
            <Save size={15} />
            {mode === 'edit' ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  )
}
