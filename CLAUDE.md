# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Starter project for a Claude Code course (see README.md). It's a single-page expense/finance tracker built with React + Vite. The app **intentionally** ships with a bug, poor UI, and messy code — these are meant to be fixed incrementally as course exercises, so don't "clean up" or "fix" things unless specifically asked to.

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

This is a minimal Vite scaffold, not a multi-module app — nearly all application logic lives in one file:

- `src/main.jsx` — React entry point, mounts `<App />` into `#root`.
- `src/App.jsx` — the entire application: state, derived totals, form handling, and filtering/rendering of the transaction table. There are no sub-components, no routing, and no external state management.
- `src/App.css` / `src/index.css` — styling.

State is all local (`useState`) and in-memory only — no backend, no persistence layer, and no localStorage. `transactions` is seeded with hardcoded sample data in `App.jsx` and reset on every page reload. New transactions are appended via `handleSubmit`, with `id` generated from `Date.now()`.

Note that transaction `amount` values are stored and read as strings (from `<input type="number">`'s `.value` and hardcoded seed data), not converted to numbers — relevant if working on totals/calculations.
