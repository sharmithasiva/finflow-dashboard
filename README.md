# FinFlow — Finance Dashboard

A clean, professional, and reactive finance dashboard built with **React + Tailwind CSS**.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
cd finance-dashboard
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Sidebar (desktop) + top bar (mobile) with nav links
│   ├── RoleSwitcher.jsx     # Admin / Viewer toggle inside Navbar
│   ├── DashboardCards.jsx   # Summary stat cards (Balance, Income, Expenses)
│   ├── Charts.jsx           # Area chart, Bar chart, Pie chart (Recharts)
│   ├── TransactionsTable.jsx# Filterable, sortable transaction list
│   ├── TransactionModal.jsx # Add / Edit modal (Admin only)
│   └── Insights.jsx         # KPI insight cards
│
├── pages/
│   ├── Dashboard.jsx        # Main overview page
│   ├── Transactions.jsx     # Full transactions page
│   └── InsightsPage.jsx     # Deep-dive insights page
│
├── store/
│   └── useStore.js          # Zustand global state (persisted to localStorage)
│
├── data/
│   └── mockData.js          # Mock transactions, monthly data, helpers
│
├── App.jsx                  # Router + layout shell
├── main.jsx                 # React entry point
└── index.css                # Tailwind + global styles
```

---

## ✨ Features

### Dashboard Overview
- **Summary cards** — Total Balance, Income, Expenses with MoM % change badges
- **Balance Trend** — Area chart showing daily balance for the current month
- **Monthly Overview** — Grouped bar chart comparing income vs expenses over 6 months
- **Spending Breakdown** — Donut pie chart with category legend
- **Key Insights strip** — Top category, savings rate, MoM deltas

### Transactions
- Full list with **Date**, **Description**, **Category**, **Type**, **Amount**
- **Search** by description or category
- **Filter** by type (Income / Expense) and category
- **Sort** by date or amount (asc / desc)
- **Export to CSV** button
- **Add / Edit / Delete** (Admin role only)

### Insights Page
- KPI cards (top category, savings rate, MoM income + expense changes)
- Monthly bar chart + spending pie chart
- Monthly breakdown table with net per month
- Category deep-dive ranked bar visualization
- Savings health gauge with 20% target marker

### Role-Based UI
| Feature | Admin | Viewer |
|---|---|---|
| View all data | ✅ | ✅ |
| Add transactions | ✅ | ❌ |
| Edit transactions | ✅ | ❌ |
| Delete transactions | ✅ | ❌ |
| Export CSV | ✅ | ✅ |

Switch roles via the **Role** toggle in the sidebar.

### Dark Mode
Toggle via the **Dark Mode** button in the sidebar. Preference persisted to `localStorage`.

### State Management (Zustand)
- `transactions` — array, persisted
- `role` — `'admin'` | `'viewer'`, persisted
- `darkMode` — boolean, persisted
- `filters` — `{ search, type, category, sortBy, sortDir }` — session only
- `modal` — `{ open, mode, transaction }` — ephemeral

---

## 🛠 Tech Stack

| Library | Purpose |
|---|---|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Zustand | Global state + localStorage persistence |
| Recharts | Charts (Area, Bar, Pie) |
| Tailwind CSS | Utility-first styling |
| Lucide React | Icons |
| date-fns | Date formatting |
| clsx | Conditional class names |
| Vite | Dev server + build tool |

---

## 🎨 Design Decisions

- **Sora** (display) + **JetBrains Mono** (numbers) for a modern, readable UI
- Green (`#25a36c`) as the brand accent — conveys growth and finance
- Layered card system with subtle shadows and dark mode support
- Staggered `animate-in` on page load for a polished feel
- Responsive: sidebar on desktop → hamburger drawer on mobile
- Empty states handled gracefully (no data, filtered-out results)
