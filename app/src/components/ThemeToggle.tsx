import { useEffect, useState } from "react";

function initialDark(): boolean {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
  } catch { /* storage unavailable */ }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(initialDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggle = () => {
    setDark(!dark);
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch { /* ignore */ }
  };

  return (
    <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="rounded-full p-2 hover:bg-stone-200 dark:hover:bg-stone-800">
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
