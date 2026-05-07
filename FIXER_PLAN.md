# magicpath-react-fixer Execution Plan

**Date:** 2026-05-07
**Branch:** main
**Generator detected:** magic-path

Confirmed by sentinels:

- `src/settings/theme.ts` → `%INJECTED_THEME%`, `%INJECTED_CONTAINER%`
- `src/App.tsx` → `// %IMPORT_STATEMENT`
- `src/components/generated/` folder present

## Repository snapshot

- Files under `src/`: 10 (ts/tsx)
- Total LOC (ts/tsx): 14,531
- Largest component files:
  - `src/components/generated/PropertyManagementApp.tsx` — 7,077 lines
  - `src/components/generated/AdminDashboard.tsx` — 4,405 lines
  - `src/components/generated/MaintenanceTeamApp.tsx` — 2,891 lines
- Dependencies: 31 total, **25 unused** (see below)
- `yarn lint`: **2 errors** (both `prefer-const` in `src/App.tsx`)
- `yarn build`: green (453 KB JS / 35 KB CSS)
- `yarn format:check`: **6 files unformatted** (3 generated monoliths, `main.tsx`, `index.css`, `package.json`)
- `yarn npm audit`: not run — `yarn audit` shells out to `npm` which isn't on PATH; will retry under action 01 with `npm audit` directly

**Working-tree state (uncommitted):**

- `src/App.tsx` — already trimmed in this session to render only `AdminDashboard` (per user request)
- `yarn.lock` — touched by `yarn install`

These uncommitted changes will be committed as a separate "session prep" commit before action 01 runs (or rolled into action 01 if you prefer).

## Generator-specific preservation rules (do-not-touch)

- `src/settings/theme.ts` — contains `%INJECTED_THEME%` / `%INJECTED_CONTAINER%` sentinels. Do not edit.
- `src/components/generated/*.tsx` — generator-owned. Only modified inside actions 01, 02, 06 (and only with explicit per-step approval).
- `// %IMPORT_STATEMENT` marker in `App.tsx` — keep intact.

## Pattern detection results

| Pattern                  | Found?     | Where                                                                                                                                        |
| ------------------------ | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Force-hacks in entry     | YES        | `src/main.tsx:16,21,44,48,52` — `forceLightMode()` + media-query listener + DOMContentLoaded handler                                         |
| Contradictory toggle     | YES        | `main.tsx` forces light; `App.tsx` calls `setTheme('dark')`. Contradiction.                                                                  |
| Inline shared components | YES        | `Badge`, `GoldBtn`, `BottomSheet`, `Divider`, `PBadge`, `OutlineBtn` declared inside parent functions across all 3 monoliths (10+ instances) |
| Theme as JS objects      | YES        | `LIGHT` / `DARK` in all 3 monoliths                                                                                                          |
| Routing                  | NONE       | No `react-router`, `BrowserRouter`, `useNavigate`                                                                                            |
| Auth                     | NONE       | No `AuthContext`, `LoginScreen`, token persistence                                                                                           |
| Data layer               | NONE       | No `fetch`, `axios`, `useQuery` — all data inline                                                                                            |
| Hardcoded identities     | likely YES | Need deeper scan inside the monolith (action 09)                                                                                             |

## Unused dependencies (25 of 31)

`@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@headless-tree/core`, `@headless-tree/react`, `@hookform/resolvers`, `@react-three/drei`, `@react-three/fiber`, `class-variance-authority`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `next-themes`, `radix-ui`, `react-day-picker`, `react-hook-form`, `react-resizable-panels`, `recharts`, `sonner`, `tailwindcss-animate`, `three`, `uuid`, `vaul`, `zod`

**Used:** `framer-motion`, `lucide-react`, `react`, `react-dom`, `clsx`, `tailwind-merge`

## Judgment-call answers (locked in)

| #   | Question                             | Answer                                                                              |
| --- | ------------------------------------ | ----------------------------------------------------------------------------------- |
| 1   | Theme default (force-hack vs toggle) | **A** — Default dark, remove force-light hack, persist toggle in localStorage       |
| 2   | Delete unused monolith files         | **A** — Delete `PropertyManagementApp.tsx` + `MaintenanceTeamApp.tsx`               |
| 3   | Magic-path re-run policy             | **B** — Frozen, action 06 may run (will pause for explicit confirm before starting) |
| 4   | Add router                           | **A** — Yes, per-section routes inside admin                                        |
| 5   | Auth                                 | **A** — Demo auth, `admin@admin.com / admin`, token in localStorage                 |
| 6   | HTTP data layer                      | **A** — json-server with mutation persistence off                                   |
| 7   | Unused deps to keep                  | **none** — remove all 25                                                            |

## Judgment-call questions (kept for record)

1. **Theme default (action 02).** `main.tsx` aggressively forces light mode (3 hooks). `App.tsx` then calls `setTheme('dark')`. They contradict.

   - **A.** Default to **dark** — remove the force-light hack, persist user toggle in localStorage.
   - **B.** Default to **light** — remove the App.tsx dark setter, keep light as the only mode.
   - **C.** Keep both, document the contradiction (not recommended).

2. **Unused monolith files (action 01).** `PropertyManagementApp.tsx` (7K lines) and `MaintenanceTeamApp.tsx` (2.9K lines) are no longer rendered.

   - **A.** Delete both.
   - **B.** Keep them as reference but mark them out of scope.

3. **Generator re-run policy (action 06 — BLOCKING).** Will magic-path ever re-generate `AdminDashboard.tsx` against this repo?

   - **A. Yes** → action 06 (monolith extraction) is **skipped** to avoid clobbering. Generated file stays as-is.
   - **B. No, frozen** → action 06 runs; we extract pieces of the 4,405-line monolith into smaller modules.

4. **Router (action 04).** Now that only `AdminDashboard` renders, do you want URL routes for the admin's internal tabs / pages (e.g. `/dashboard`, `/properties`, `/tenants`)?

   - **A.** Yes, add router with per-section routes — list which sections.
   - **B.** No, keep internal `useState` tabs.

5. **Auth (action 10).** Add a login screen?

   - **A.** Demo auth (hardcoded `admin@admin.com / admin`, token in localStorage).
   - **B.** Real backend stub — give me the login endpoint shape.
   - **C.** Skip auth for now.

6. **HTTP data layer (action 11).** All data is currently inline. Wire up a mock backend?

   - **A.** json-server (separate process, swap base URL to go real later).
   - **B.** MSW (in-browser intercept, no server).
   - **C.** Skip — keep inline data.

7. **Specific deps to keep** despite being unused right now? (Anything you plan to use within the next sprint that I should NOT remove in action 01?)

## Proposed execution plan

| #   | Action                  | Status                     | Why                                            |
| --- | ----------------------- | -------------------------- | ---------------------------------------------- |
| 01  | Baseline hygiene        | ✅ run                     | 25 unused deps, 2 lint errors, 6 format issues |
| 02  | Remove force-hacks      | ✅ run (after Q1)          | `main.tsx` ↔ `App.tsx` contradiction          |
| 03  | Move inline components  | ✅ run                     | 10+ component-in-component patterns            |
| 04  | Introduce router        | ✅ run                     | Per-section URL routes                         |
| 05  | AppContext              | ✅ run                     | Cross-cutting context for theme + future auth  |
| 06  | Monolith extraction     | ✅ run (PAUSE for confirm) | Frozen generator; 4,405-line file              |
| 07  | Theme → CSS vars        | ✅ run                     | LIGHT/DARK objects exist                       |
| 08  | Type/data/UI separation | ✅ run                     | Inline types + data in monolith                |
| 09  | Kill hardcoded values   | ✅ run                     | Demo data leaks into JSX                       |
| 10  | Auth scaffolding        | ✅ run                     | Demo auth                                      |
| 11  | HTTP data layer         | ✅ run                     | json-server, mutations restart-clean           |
| 12  | Gate modal queries      | ✅ run                     | Depends on 11                                  |

## Non-negotiables (per safety-rules.md)

- Commit after every action. Never combine actions.
- Run `yarn lint && yarn build && yarn format:check` between actions.
- Preserve magic-path sentinels (`%INJECTED_*`, `%IMPORT_STATEMENT`).
- Stop and ask if any verification fails.

## Out of scope

- Real backend deployment.
- Payment integration.
- CI/CD setup (no `.github/` exists).
- Test framework — none configured; can be added if you want a separate "add tests" pass after fixer actions land.
