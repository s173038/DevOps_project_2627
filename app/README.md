# Wealthnest

Personal finance landing page and demo dashboard. React + TypeScript + Tailwind CSS v4 + Vite.

## Run

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # type-check and production build in dist/

Requires Node 20.19+ or 22.12+.

## Structure

    src/
      components/   Logo, ThemeToggle, Header, Footer, ui helpers
      pages/        Landing (/), Dashboard (/demo)
      data/         All copy, prices and sample figures
      index.css     Tailwind import and brand colors

## Before going live

- This is front end only: no sign-in, database or bank connections.
- Prices, features and FAQ answers in `src/data/content.ts` are placeholders.
  Edit them to match what you actually offer.
- When hosting, rewrite all routes to `index.html` so `/demo` works on refresh.
