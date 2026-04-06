import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TRANSACTIONS } from '../data/mockData'

const generateId = () => `txn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`

export const useStore = create(
  persist(
    (set, get) => ({
      // ── Auth / Role ──────────────────────────────────────────────
      role: 'admin', // 'admin' | 'viewer'
      setRole: (role) => set({ role }),

      // ── Theme ────────────────────────────────────────────────────
      darkMode: false,
      toggleDarkMode: () => {
        const next = !get().darkMode
        set({ darkMode: next })
        document.documentElement.classList.toggle('dark', next)
      },

      // ── Transactions ─────────────────────────────────────────────
      transactions: TRANSACTIONS,

      addTransaction: (tx) =>
        set((s) => ({
          transactions: [{ ...tx, id: generateId() }, ...s.transactions],
        })),

      editTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),

      // ── Filters (Transactions page) ──────────────────────────────
      filters: {
        search: '',
        type: 'all',       // 'all' | 'income' | 'expense'
        category: 'all',
        sortBy: 'date',    // 'date' | 'amount'
        sortDir: 'desc',
      },
      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),
      resetFilters: () =>
        set({
          filters: { search: '', type: 'all', category: 'all', sortBy: 'date', sortDir: 'desc' },
        }),

      // ── Modal (Add / Edit) ───────────────────────────────────────
      modal: { open: false, mode: 'add', transaction: null },
      openAddModal: () => set({ modal: { open: true, mode: 'add', transaction: null } }),
      openEditModal: (tx) => set({ modal: { open: true, mode: 'edit', transaction: tx } }),
      closeModal: () => set({ modal: { open: false, mode: 'add', transaction: null } }),
    }),
    {
      name: 'finflow-storage',
      partialize: (s) => ({
        transactions: s.transactions,
        darkMode: s.darkMode,
        role: s.role,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.darkMode) {
          document.documentElement.classList.add('dark')
        }
      },
    }
  )
)
