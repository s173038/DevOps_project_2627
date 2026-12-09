import { Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row">
        <Logo />
        <p className="text-sm text-stone-500">© {new Date().getFullYear()} Wealthnest. All rights reserved.</p>
      </div>
    </footer>
  );
}
