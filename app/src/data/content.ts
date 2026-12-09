// Placeholder copy and prices. Replace with your real offering.
export const navLinks = [
  { label: "Features", to: "/#features" },
  { label: "How it works", to: "/#how" },
  { label: "Pricing", to: "/#pricing" },
  { label: "FAQ", to: "/#faq" },
];

export const features = [
  { icon: "🏦", title: "All accounts together", text: "Bank, card and cash balances side by side, with one running total." },
  { icon: "🏷️", title: "Smart categories", text: "Rules sort repeat merchants so you don't tag the same thing twice." },
  { icon: "📊", title: "Budgets that make sense", text: "Set a limit per category and see what is left at a glance." },
  { icon: "🎯", title: "Savings goals", text: "Name a target and follow your progress toward it." },
  { icon: "📈", title: "Net worth tracking", text: "Assets minus debts, charted month by month." },
  { icon: "🔁", title: "Recurring payments", text: "Keep subscriptions and bills visible before they hit." },
];

export const steps = [
  { title: "Add your accounts", text: "Enter them by hand or import a statement file." },
  { title: "Sort once", text: "Pick categories and save rules for merchants you see often." },
  { title: "Decide with clarity", text: "Check budgets, goals and net worth from one dashboard." },
];

export const plans = [
  { name: "Starter", monthly: 0, text: "For getting organised.", items: ["Manual accounts", "3 budgets", "1 savings goal"] },
  { name: "Plus", monthly: 6, text: "For everyday money management.", items: ["Unlimited budgets and goals", "Statement import", "Category rules"], featured: true },
  { name: "Family", monthly: 10, text: "For a shared household.", items: ["Everything in Plus", "Up to 5 members", "Shared goals"] },
];

export const faqs = [
  { q: "Do I need to connect my bank?", a: "No. You can add accounts and transactions by hand or import a file." },
  { q: "Can I export my data?", a: "Export is planned as a CSV download of all your transactions." },
  { q: "Is the demo real data?", a: "No. Every figure and merchant in the demo is made up." },
  { q: "Can I cancel a paid plan?", a: "Yes, at any time. Your account then returns to the Starter plan." },
];
