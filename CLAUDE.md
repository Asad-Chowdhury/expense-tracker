# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Starter project for a Claude Code course (see README.md). It's a single-page expense/finance tracker built with React + Vite. The starter **intentionally** shipped with a bug, poor UI, and messy code, meant to be fixed incrementally as course exercises — don't "clean up" or "fix" things beyond what's asked. Some of this has already been addressed during the course (see Architecture below): the totals bug is fixed and the UI is split into components.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start Vite dev server at http://localhost:5173
npm run build     # production build
npm run preview   # preview the production build locally
npm run lint      # run ESLint over the project
```

There is no test framework configured in this project.

## Architecture

Small component tree, no routing and no external state management — everything is plain React `useState`:

- `src/main.jsx` — entry point, mounts `<App />` into `#root`.
- `src/App.jsx` — owns the source-of-truth `transactions` state (seeded with hardcoded sample data) and the shared `categories` list. Renders `Summary`, `TransactionForm`, and `TransactionList`, passing data/callbacks down as props.
- `src/Summary.jsx` — takes `transactions` as a prop and derives `totalIncome`/`totalExpenses`/`balance` itself; renders the summary cards.
- `src/TransactionForm.jsx` — owns its own form field state (`description`, `amount`, `type`, `category`). On submit calls the `onAddTransaction` prop with the new transaction's fields (not including `id`/`date`).
- `src/TransactionList.jsx` — owns its own filter state (`filterType`, `filterCategory`) and renders the filtered transaction table.
- `src/App.css` / `src/index.css` — styling.

State is in-memory only — no backend, no persistence layer, no localStorage; `transactions` resets on every page reload. `App.jsx`'s `handleAddTransaction` generates `id` (`Date.now()`) and `date` and appends to `transactions`, which flows back down to `Summary` and `TransactionList`.

Transaction `amount` is stored and handled as a `number` throughout (seed data and `TransactionForm`'s submit both convert to `Number`) — this was originally a string-typed bug (amounts summed via string concatenation) that has been fixed.
