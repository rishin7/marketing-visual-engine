# Marketing Visual Engine — Personal Mastery Learning App Plan

> **For agentic workers:** Executing inline in this session (native execution) to resolve the live 404 on https://marketing-visual-engine.vercel.app/ immediately while delivering the complete Approach A design.

**Goal:** Build and push a complete, zero-hallucination, Vercel-ready Vite + React + TypeScript personal marketing learning web app preserving every exact simulator formula, dependency graph edge, `When ↑ / When ↓` direction, and diagnostic flowchart from `marketing_visual_engine.html`.

**Architecture:** Local-first static SPA using hash-based routing (`#today`, `#learn`, `#practice`, `#simulator`, `#explorer`, `#diagnostic`, `#profile`) and versioned `localStorage` (`mve_learner_state_v1`) with validated JSON export/import. All marketing math lives in pure modules (`src/lib/math.ts`, `src/lib/formulas.ts`), spaced repetition in `src/lib/srs.ts`, and quiz generation in `src/lib/quizGen.ts`.

**Tech Stack:** Vite, React 18/19, TypeScript, Vanilla CSS design tokens, `chart.js`, `lucide-react`, `vitest`.

**Spec:** `docs/superpowers/specs/2026-12-30-marketing-learning-app-design.md`

## Global Constraints
- Leave `marketing_visual_engine.html` untouched at repo root.
- Preserve exact simulator math, fatigue rule, 5 presets, 9 sliders, `CURRENCY_RATE = 80`, 16 `DEP_NODES`, 19 `DEP_EDGES`, 18 `EXPLORER_METRICS`, 7 `DIAGNOSTIC_SCENARIOS`, and `autoDiagnoseFromSimulator` threshold priority.
- Preserve all 87 original term names in primary Tracks 1–6; cross-list overlapping concepts into Tracks 7–12 via `secondaryTrackIds`.
- Distinguish `math` vs `directional` vs `context` ripples; verify worked numeric examples programmatically via `example.check`.
- No SaaS pricing/paywall, no cloud auth/backend, zero Tailwind CSS (Vanilla CSS tokens only), `vercel.json` SPA config + relative Vite `base: './'`.

## Review Focus
1. Corrupted or outdated JSON imported via Profile backup must fail gracefully with an inline message without overwriting valid progress.
2. Division by zero or extreme slider bounds in `computeMetrics` and mini-calculators must return finite fallback values (never `NaN` or `Infinity`).
3. Quiz Studio `Diagnostic Scenarios` or `Formula Lab` filtered to Tracks 7–12 must show an honest contextual message rather than crashing or inventing fake items.
4. Overall dashboard mastery total must count unique `TermRecord.id` values once even when terms are cross-listed in `secondaryTrackIds`.
5. Deep links like `#simulator` and `#learn/roas` must load cleanly on Vercel static hosting without 404 errors.

## Tasks
- **Task 1:** Scaffold Vite + React + TypeScript + Vitest + `vercel.json` + `.gitignore` + `index.html`.
- **Task 2:** Extract reference engine arrays from `marketing_visual_engine.html`, build `src/lib/math.ts`, `src/data/simulator.ts`, `src/data/explorer.ts`, `src/data/diagnostics.ts`, and `tests/simulator-parity.test.ts`.
- **Task 3:** Build `src/types/index.ts`, `src/lib/formulas.ts`, `src/lib/srs.ts`, `src/lib/storage.ts`, `src/lib/search.ts`, `src/lib/quizGen.ts`, plus `tests/srs.test.ts` and `tests/storage.test.ts`.
- **Task 4:** Author `src/data/tracks.ts`, all 12 verified term modules in `src/data/terms/` (all 87 original enriched + ~130 new verified terms = ~217 total), `src/data/quizzes.ts` (8 original + ~44 new verified causal questions), and `tests/content-integrity.test.ts`.
- **Task 5:** Build `src/styles/tokens.css`, `src/styles/global.css`, `src/context/LearnerContext.tsx`, and shared components (`AppShell`, `TermDrawer`, `MiniCalc`, `ProgressRing`, `OnboardingModal`, `CommandSearch`).
- **Task 6:** Implement all 6 views (`TodayView`, `LearnView`, `PracticeView`, `SimulatorView`, `ExplorerView`, `DiagnosticView`) + `ProfileModal/View` and wire hash routing in `src/App.tsx`.
- **Task 7:** Run `npx vitest run`, `npx tsc --noEmit`, `npm run build`, and visually inspect desktop & mobile screens.
- **Task 8:** Commit, push to `origin main`, and confirm `https://marketing-visual-engine.vercel.app/` serves the live app.
