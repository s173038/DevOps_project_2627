import { useState, type FormEvent } from "react";
import ThemeToggle from "../components/ThemeToggle";
import { card, Logo, NetWorthChart, primaryBtn, Progress } from "../components/ui";
import { accounts, budgetLimits, initialTransactions, money, netWorthHistory, type Transaction } from "../data/sample";

const field = "rounded-lg border border-stone-300 bg-transparent px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-900";

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  const netWorth = accounts.reduce((sum, a) => sum + a.balance, 0);
  const income = transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const expenses = -transactions.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
  const spent = (category: string) =>
    -transactions.filter((t) => t.category === category && t.amount < 0).reduce((s, t) => s + t.amount, 0);

  // Adds an expense for this session only; account balances stay as sample values.
  function addExpense(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payee = String(data.get("payee")).trim();
    const amount = Number(data.get("amount"));
    if (!payee || !(amount > 0)) return;
    setTransactions((list) => [
      { id: Date.now(), date: new Date().toLocaleDateString("en-CA"), payee, category: String(data.get("category")), amount: -amount },
      ...list,
    ]);
    form.reset();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <header className="flex h-16 items-center justify-between">
        <Logo />
        <ThemeToggle />
      </header>
      <h1 className="mt-4 text-2xl font-bold">Dashboard</h1>
      <p className="text-sm text-stone-500">Sample data. Changes reset when you reload.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[["Net worth", netWorth], ["Income this month", income], ["Spent this month", expenses]].map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-sm text-stone-500">{label}</p>
            <p className="mt-1 text-2xl font-bold">{money(Number(value))}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <section className={`${card} lg:col-span-2`}>
          <h2 className="mb-4 font-semibold">Net worth history</h2>
          <NetWorthChart data={netWorthHistory} format={money} />
        </section>
        <section className={card}>
          <h2 className="mb-4 font-semibold">Accounts</h2>
          <ul className="space-y-3">
            {accounts.map((a) => (
              <li key={a.name} className="flex justify-between text-sm">
                <span>{a.name}<span className="block text-xs text-stone-500">{a.type}</span></span>
                <span className="font-medium">{money(a.balance)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${card} lg:col-span-2`}>
          <h2 className="mb-4 font-semibold">Transactions</h2>
          <form onSubmit={addExpense} className="mb-4 flex flex-wrap gap-2">
            <input name="payee" required placeholder="Payee" aria-label="Payee" className={`${field} min-w-32 flex-1`} />
            <input name="amount" required type="number" min="0.01" step="0.01" placeholder="Amount" aria-label="Amount" className={`${field} w-28`} />
            <select name="category" aria-label="Category" className={field}>
              {Object.keys(budgetLimits).map((c) => <option key={c}>{c}</option>)}
            </select>
            <button className={primaryBtn}>Add expense</button>
          </form>
          <ul className="divide-y divide-stone-200 dark:divide-stone-800">
            {transactions.map((t) => (
              <li key={t.id} className="flex justify-between gap-3 py-3 text-sm">
                <span>{t.payee}<span className="block text-xs text-stone-500">{t.category} · {t.date}</span></span>
                <span className={`font-medium ${t.amount > 0 ? "text-nest-600 dark:text-nest-500" : ""}`}>
                  {t.amount > 0 && "+"}{money(t.amount)}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className={card}>
          <h2 className="mb-4 font-semibold">Budgets</h2>
          <div className="space-y-5">
            {Object.entries(budgetLimits).map(([name, limit]) => (
              <Progress key={name} label={name} value={spent(name)} max={limit} detail={`${money(spent(name))} of ${money(limit)}`} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
