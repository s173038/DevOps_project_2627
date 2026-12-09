import { useState } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../data/content";
import ThemeToggle from "./ThemeToggle";
import { Logo, primaryBtn } from "./ui";

export default function Header() {
  const [open, setOpen] = useState(false);
  const links = navLinks.map((l) => (
    <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-sm text-stone-600 hover:text-nest-600 dark:text-stone-300">
      {l.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-10 border-b border-stone-200 bg-stone-50/90 backdrop-blur dark:border-stone-800 dark:bg-stone-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden gap-8 md:flex">{links}</nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/demo" className={`${primaryBtn} hidden sm:inline-block`}>Live demo</Link>
          <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">☰</button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 px-4 pb-4 md:hidden">
          {links}
          <Link to="/demo" className="text-sm font-semibold text-nest-600">Live demo</Link>
        </nav>
      )}
    </header>
  );
}
