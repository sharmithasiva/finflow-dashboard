# 💰 FinFlow – Finance Dashboard UI

A modern and interactive finance dashboard for tracking transactions, visualizing spending patterns, and generating actionable financial insights.

---

## Live Demo

👉 https://your-vercel-link.vercel.app

---

## 📌 Features

### Dashboard Overview

* Summary cards for **Total Balance, Income, and Expenses**
* Time-based visualization for financial trends
* Category-wise spending breakdown

### Transactions

* View all transactions with details (date, amount, category, type)
* Search, filter, and sort functionality
* Add, edit, and delete transactions *(Admin role)*
* Export transactions as CSV

### Role-Based UI

* **Admin:** Full access (add/edit/delete transactions)
* **Viewer:** Read-only access
* Role switching via toggle for demonstration

### Insights

* Top spending category
* Savings rate with target comparison
* Monthly income vs expense trends
* Category-wise deep dive analysis
* Financial health indicators

---

## Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **State Management:** Zustand
* **Charts:** Recharts
* **Icons:** Lucide React

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/your-username/finflow-dashboard.git
cd finflow-dashboard
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## Screenshots

| Dashboard                   | Transactions                   |
| --------------------------- | ------------------------------ |
| ![](./assets/dashboard.png) | ![](./assets/transactions.png) |

| Insights                   | Dark Mode                  |
| -------------------------- | -------------------------- |
| ![](./assets/insights.png) | ![](./assets/darkmode.png) |

---

## Approach

This project focuses on building a clean, intuitive, and insight-driven user interface rather than just displaying raw financial data.

Key considerations:

* Clear visual hierarchy for better readability
* Reusable and modular component structure
* Efficient state management using Zustand
* Meaningful insights (e.g., savings rate vs target)
* Smooth and responsive user experience

---

## Responsiveness

* Fully responsive layout across devices
* Adaptive charts and tables
* Optimized for desktop, tablet, and mobile views

---

## Key Highlights

* Insight-driven design (not just data display)
* Role-based UI simulation without backend
* Clean and modern interface
* Attention to UX details and edge cases
* Data visualization for better decision making

---

## License

This project is created for educational and evaluation purposes.
