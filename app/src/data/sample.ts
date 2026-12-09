export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(n);

export interface Account { name: string; type: string; balance: number }
export interface Transaction { id: number; date: string; payee: string; category: string; amount: number }

export const accounts: Account[] = [
  { name: "Checking", type: "Bank", balance: 5762.64 },
  { name: "Savings", type: "Bank", balance: 12500 },
  { name: "Brokerage", type: "Investment", balance: 28340.5 },
  { name: "Credit card", type: "Debt", balance: -1240.2 },
];

export const netWorthHistory = [
  { month: "Jul", value: 38900 },
  { month: "Aug", value: 40150 },
  { month: "Sep", value: 39800 },
  { month: "Oct", value: 42300 },
  { month: "Nov", value: 43900 },
  { month: "Dec", value: 45362.94 },
];

export const budgetLimits: Record<string, number> = {
  Groceries: 400, "Eating out": 200, Transport: 150, Subscriptions: 60,
};

export const initialTransactions: Transaction[] = [
  { id: 1, date: "2026-12-06", payee: "Green Basket", category: "Groceries", amount: -84.2 },
  { id: 2, date: "2026-12-05", payee: "Bean & Leaf", category: "Eating out", amount: -6.5 },
  { id: 3, date: "2026-12-04", payee: "Metro Card", category: "Transport", amount: -45 },
  { id: 4, date: "2026-12-03", payee: "Playloop", category: "Subscriptions", amount: -12.99 },
  { id: 5, date: "2026-12-02", payee: "Table Nine", category: "Eating out", amount: -212.4 },
  { id: 6, date: "2026-12-01", payee: "Brightworks Payroll", category: "Salary", amount: 4200 },
];
