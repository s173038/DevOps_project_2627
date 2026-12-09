import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export const card = "rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900";
export const primaryBtn = "inline-block rounded-full bg-nest-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-nest-700";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-lg font-bold">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect width="32" height="32" rx="9" className="fill-nest-600" />
        <circle cx="16" cy="13" r="4.5" fill="#fbbf24" />
        <path d="M6 17c2 11 18 11 20 0M9 19c4 4 10 4 14 0" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      Wealthnest
    </Link>
  );
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-stone-600 dark:text-stone-400">{intro}</p>
      <div className="mt-12">{children}</div>
    </section>
  );
}

export function Progress({ label, value, max, detail }: { label: string; value: number; max: number; detail: string }) {
  const over = value > max;
  return (
    <div>
      <div className="mb-1.5 flex justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className={over ? "text-rose-600 dark:text-rose-400" : "text-stone-500 dark:text-stone-400"}>
          {over && "Over · "}{detail}
        </span>
      </div>
      <div className="h-2 rounded-full bg-stone-200 dark:bg-stone-800" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)}>
        <div className={`h-2 rounded-full ${over ? "bg-rose-500" : "bg-nest-500"}`} style={{ width: `${Math.min((value / max) * 100, 100)}%` }} />
      </div>
    </div>
  );
}

export function NetWorthChart({ data, format }: { data: { month: string; value: number }[]; format: (n: number) => string }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-44 items-end gap-3">
      {data.map((d) => (
        <div key={d.month} className="flex h-full flex-1 flex-col justify-end text-center" title={`${d.month}: ${format(d.value)}`}>
          <div className="rounded-t-md bg-nest-500" style={{ height: `${(d.value / max) * 85}%` }} />
          <span className="mt-2 text-xs text-stone-500">{d.month}</span>
        </div>
      ))}
    </div>
  );
}
