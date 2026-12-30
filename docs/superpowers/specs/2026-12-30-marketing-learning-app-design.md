# Marketing Visual Engine — Personal Mastery Learning App (v1 Design)

Date: 2026-12-30
Status: Ready for user approval (builder check resolved)

## 1. Intent & The Why

Turn the existing standalone reference/simulator ([marketing_visual_engine.html](../../marketing_visual_engine.html)) into a **personal, paid-product-quality learning web app** for one marketer to actually learn, understand, and retain marketing terms across the field — without paying for hosting, adding a payment card, running a backend server, or turning it into a multi-tenant SaaS product.

The original HTML file is great at **showing cause and effect** (sliders, dependency graph, diagnostic flowchart, and 87 term cards with an 8-question quiz), but it lacks structured learning paths, deep pre-loaded explanations for every term, active recall/spaced repetition, mastery tracking, cross-discipline marketing coverage, and persistent personal progress.

### Non-Negotiable Principles
1. **Zero drift on cause & effect (math, structure & logic):** Every simulator equation, fatigue rule, preset, slider range, baseline value, currency conversion rate, 16-node / 19-edge dependency graph topology, 18 explorer metrics' `When ↑ / When ↓` causal directions and formula see-saws, and 7-scenario diagnostic flowchart (including `autoDiagnoseFromSimulator` threshold priority/logic) from `marketing_visual_engine.html` must be preserved verbatim and verified by automated parity tests.
2. **Zero hallucination / strict accuracy:** Every term definition, formula, worked numeric example, and causal statement must be factually accurate and internally consistent. Exact mathematical identities must be distinguished from typical directional market behavior (e.g., `ROAS = Revenue ÷ Spend` is *exact math*; "Frequency > 3.5x often raises CPM" is an *illustrative simulation rule / directional pattern*, not a universal platform law). Where original HTML *prose* contains unverified percentages, universalized rules of thumb (e.g., fixed ATC/LPV/CAPI/SERP percentages), or legacy/ambiguous formulas (`Bounce Rate` UA vs GA4, `Contribution Margin` vs gross profit minus ad spend, e-commerce repeat-order `LTV` vs subscription `ARPU × Margin ÷ Churn`), **keep the simulator/logic unchanged while qualifying or clarifying the prose accurately** (see Section 7). Worked numeric examples will be verified by automated tests wherever they compute a number. No fabricated universal industry benchmarks.
3. **Free, local-first, Vercel-ready:** Zero backend, zero cloud billing, zero payment method, zero login wall or password storage. Runs entirely in the browser as a static Vite + React + TypeScript build (`dist/`), deploys cleanly to Vercel anytime later with zero extra config.
4. **Personal learning experience (not SaaS):** No pricing page, no fake paywall, no multi-tenant auth, no team billing. Includes a lightweight local **Learner Profile** (name, daily goal, currency preference, saved snapshots, progress, streaks, spaced-review queue, bookmarks, quiz history) stored in `localStorage` with one-click JSON Export / Import backup.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Paid-grade learning UX:** Cohesive light visual design (building on the crisp Inter / JetBrains Mono palette from the original app), clear hierarchy, responsive desktop + mobile experience, zero clutter, smooth interactions, and accessible controls.
- **Complete, pre-loaded marketing curriculum:**
  - Preserve **all 87 existing terms** verbatim in identity (enriched with deeper pre-loaded lessons, not stripped down).
  - Expand across major marketing disciplines into **~200–240 verified marketing terms** grouped into structured learning tracks (see Section 5.2).
  - Every term ships **pre-loaded** with: plain-English definition, "Why it matters", formula (when applicable), verified worked example, "Common mistake / trap", **When ↑ / When ↓** ripple pairs (tagged `Math` vs `Directional` vs `Context`), related terms, discipline track, difficulty level (`Foundation` / `Core` / `Advanced`), and direct jump links to the Live Simulator or Explorer when linked.
- **Real learning system (not just a glossary):**
  - **Today / Learn Dashboard:** Mastery ring/progress by track, daily review queue count, study streak, daily goal progress, "Continue Learning" next lesson, and quick entry to Review / Quiz / Simulator.
  - **Structured Tracks & Lessons:** Ordered modules from Foundation → Core → Advanced, each term learnable via an interactive Lesson Drawer/Page (Concept → Formula Breakdown → Worked Example → When ↑ / When ↓ Impact → Quick Check → Mark Learned / Add to Review Queue).
  - **Spaced-Repetition Flashcards (SM-2 style):** Active recall across terms AND cause-and-effect prompts ("If CTR doubles while CPM stays flat, what happens to CPC?"), graded `Again / Hard / Good / Easy` with persisted next-review timestamps.
  - **Expanded Quiz Studio:** Multiple modes — `Cause & Effect` (preserving all 8 original quiz questions + new verified items), `Term Match`, `Formula Lab` (computed numeric checks), and `Diagnostic Scenarios` — filtered by track or `Weakest Terms`, with full explanations after every answer and wrong answers auto-queued for review.
  - **Full Cause & Effect Preservation:** Dedicated navigation tabs/views for **Live Simulator**, **When ↑ / When ↓ Explorer** (18 core metrics + interactive SVG dependency graph + formula see-saw), and **Diagnostic Map** (7 symptoms + auto-diagnose from simulator + fix playbooks) — upgraded visually and seamlessly cross-linked with the learning tracks.
- **Local Learner Profile & Portability:** Onboarding modal (skippable) for display name, daily term/review target, experience level, and default currency (`₹ INR` default, toggleable to `$ USD`); Settings view with JSON Export (download backup), JSON Import (validated merge/replace with schema check), and Reset Progress (double-confirmed).

### Non-Goals
- Multi-user cloud authentication, passwords, or remote database sync.
- Live FX rate fetching, live ad-account API integrations, or AI chatbot calls.
- SaaS marketing landing page, Stripe/checkout flows, pricing tiers, or paywall gates.
- Deploying live to Vercel during this build (must be *ready* to deploy cleanly, not deployed unless asked).
- Deleting or overwriting `marketing_visual_engine.html`.

### Anti-Goals (would count as failure even if the code runs)
- Changing any simulator math, fatigue penalty formula, preset values, or `When ↑ / When ↓` causal directions relative to `marketing_visual_engine.html`.
- Including hallucinated formulas, broken worked arithmetic, invented "industry average" stats presented as universal truth, or contradictory ripple statements.
- Making the app feel like a raw CRUD admin panel or a wall of static encyclopedia cards with no guided path to learn.
- Losing learner progress on refresh or breaking silently on corrupted/old JSON imports.

---

## 3. Constraints

- Existing repo contains only `marketing_visual_engine.html` (3,846 lines, single standalone HTML file) and `.git`.
- Keep `marketing_visual_engine.html` untouched at the repository root as the permanent reference and parity baseline.
- Node `v22.23.5` and npm `12.2.2` are available in the environment.
- Offline-friendly / graceful font fallback: Inter & JetBrains Mono can be loaded via Google Fonts link (or bundled via CSS fallback stacks) and charts/visuals rendered cleanly without fragile external runtime dependencies (prefer `chart.js` bundled via npm rather than CDN `<script>`, so the app works reliably offline and in static builds).
- Storage stays within browser `localStorage` under a versioned key (e.g., `mve_learner_state_v1`) with pure, schema-validated serialization so a future cloud adapter could drop in cleanly without rewriting UI components.
- Note on currency rate: Original simulator hardcodes `CURRENCY_RATE = 80` (`₹80 = $1`). Preserve `80` for exact parity and display a concise label noting it is a fixed illustrative rate for learning (not live FX).
- Note on fatigue model: Original simulator triggers illustrative fatigue penalties above `freq > 3.5` (`cpmPenaltyPct = min(120, round((freq - 3.5) * 18))`, `ctrPenaltyPct = min(60, round((freq - 3.5) * 11))`). Preserve exact numbers and label clearly as an illustrative simulation model.

---

## 4. Approaches Considered

| Approach | Summary | Trade-offs | Decision |
| --- | --- | --- | --- |
| **Approach A: Vite + React + TypeScript static app (Vercel-ready) + `localStorage` + JSON backup** | Modular app scaffolded at repo root alongside untouched `marketing_visual_engine.html`. Typed data modules, automated Vitest parity & content-integrity checks, bundled `chart.js`, SM-2 scheduler, static `dist/` output ready for Vercel. | Requires `npm run dev` / `npm run build` rather than double-clicking a raw HTML file. | **Selected by user** |
| **Approach B: Single upgraded `marketing_visual_engine.html`** | Expand existing file in place with zero build tooling. | 8,000+ line single file becomes brittle to edit, hard to test math/content integrity automatically, and awkward to extend. | Rejected |

---

## 5. Detailed Design

### 5.1 Information Architecture & Navigation
Clean top/side navigation shell (collapsible sidebar on desktop, bottom tab bar + compact header on mobile) with 6 primary views:

1. **Today (`Dashboard`)** — Personal learner overview: greeting (from profile name), streak, daily goal progress ring, `Due for Review` CTA, track mastery cards, `Continue Next Lesson`, recent quiz accuracy, quick links to Simulator & Cause-Effect drills.
2. **Learn (`Tracks & Lessons`)** — Curriculum hub organized into progressive tracks with Foundation → Core → Advanced badges, term mastery status (`New`, `Learning`, `Reviewing`, `Mastered`), filters (discipline, difficulty, status, search), and an interactive **Term Lesson View** (also accessible as a slide-over drawer from anywhere in the app so clicking a term inside the Simulator/Explorer/Diagnostic never loses context).
3. **Practice (`Flashcards & Quizzes`)** —
   - **Spaced-Review Deck:** Flip flashcards (Term→Concept, Concept→Term, Ripple Prompt `When X ↑, what happens to Y?`) powered by SM-2 scheduling.
   - **Quiz Studio:** Configurable sessions (Cause & Effect, Term Identification, Formula Lab, Diagnostic Triage, Mixed), 5/10/20 questions or All, track filter, instant explanation, and auto-queueing missed terms for review.
4. **Live Simulator** — Faithful upgrade of Tab 1 from `marketing_visual_engine.html`:
   - All 5 presets (`Healthy Baseline`, `Ad Fatigue Spiral`, `Viral Ad, Broken Landing Page`, `High AOV / Upsell Boost`, `Scaling Wall`)
   - All 9 sliders with exact min/max/step/baseline defaults:
     - `spend`: 5,000–500,000 (step 5,000, baseline 50,000)
     - `cpm`: 50–1,500 (step 10, baseline 250)
     - `ctr`: 0.2–8.0 (step 0.1, baseline 2.0)
     - `lpv`: 30–100 (step 1, baseline 85)
     - `cvr`: 0.2–12.0 (step 0.1, baseline 3.0)
     - `aov`: 500–15,000 (step 100, baseline 2,500)
     - `margin`: 15–90 (step 1, baseline 60)
     - `freq`: 1.0–9.0 (step 0.1, baseline 1.8)
     - `repeat`: 1.0–4.0 (step 0.1, baseline 1.8)
   - Fatigue toggle (`applyFatigue`, default on), Pin Snapshot (plus **Save Named Snapshot** to learner history so the user can compare past experiments), `Auto-Diagnose` jump, `₹ INR / $ USD` toggle (`CURRENCY_RATE = 80`), Reset.
   - Funnel visual, KPI cards with deltas vs Baseline/Pinned, Sensitivity Curve (`chart.js`, bundled via npm) with exact Break-Even ROAS reference line, and live **Ripple Explanation Banner** driven by exact `RIPPLE_RULES` extracted from the original file.
   - Clicking any KPI/slider term label opens its Term Lesson drawer inline.
5. **When ↑ / When ↓ (`Explorer`)** — Faithful upgrade of Tab 2:
   - Exact 16-node SVG dependency graph (`DEP_NODES` & `DEP_EDGES`) with upstream (sky), selected (blue), and downstream (violet) highlights, clickable nodes, mobile swipe support.
   - All 18 core metrics (`CPM`, `CTR`, `CPC`, `Hook Rate`, `Hold Rate`, `Frequency`, `LPV Rate`, `CVR`, `Bounce Rate`, `Cart Abandonment`, `AOV`, `CPA / CAC`, `ROAS`, `MER`, `Break-Even ROAS`, `Churn Rate`, `LTV`, `Quality Score`) with formula see-saw visual, exact upstream/downstream `When ↑ / When ↓` cards, jump-to-simulator lever highlights, and `Open Full Lesson` / `Drill This Metric` actions.
6. **Diagnostic Map (`Triage`)** — Faithful upgrade of Tab 3:
   - All 7 scenarios (`lowRoas`, `noClicks`, `clickNoBuy`, `adDied`, `highCpm`, `cheapLeads`, `fakeRoas`) with interactive flowchart nodes and fix playbooks.
   - Exact `autoDiagnoseFromSimulator` threshold logic (preserving priority order and exact thresholds: `freq > 3.5`, `effCtr >= 2.5 && (lpv < 70 || cvr < 1.5)`, `effCtr < 1.2`, `effCpm > 400`, `roas < breakEvenRoas`, healthy fallback).
   - Cross-link diagnostic nodes to their corresponding Term Lessons.
7. **Profile & Settings** (modal/drawer or route via header avatar chip) — Display name, daily review/new-term goal, currency preference, experience level, streak summary, saved snapshots manager, JSON Export/Import backup, and Reset Progress.

### 5.2 Curriculum & Term Library (Anti-Hallucination Scope)
Keep all **87 original terms** across the first 6 tracks, then add **6 new foundational-to-advanced marketing tracks** (~125–155 additional well-established marketing terms, total target **~210–240 terms**):

**Existing Tracks (all 87 original terms preserved + enriched):**
1. Paid Ads & Auction (25 original terms)
2. Creative & Video (9 original terms)
3. Funnel & CRO (12 original terms)
4. Unit Economics & Growth (14 original terms)
5. Core Marketing & Strategy (14 original terms)
6. Tracking, Attribution & SEO (13 original terms)

**New Tracks (broadening to "every marketing term" accurately — distinct concepts without duplicating Tracks 1–6):**
7. Brand & Positioning (~18–22 new terms + cross-listed `Brand Equity`, `Positioning Statement` from Track 5: Brand Awareness, Share of Voice, Mental Availability, Brand Recall, Aided vs Unaided Awareness, Brand Architecture, Category Entry Points, Distinctive Brand Assets, Rebrand, Brand Lift, Tone of Voice, etc.)
8. Content, Social & Community (~20–24 new terms: Engagement Rate, Save Rate, Share Rate, Amplification Rate, Dark Social, Organic Reach, Viral Coefficient / K-Factor, Content Pillar, Content Decay, Evergreen Content, Earned vs Owned vs Paid Media, UGC, EGC, Creator Whitelisting, Seeding, Community-Led Growth, etc.)
9. Email, CRM & Lifecycle (~20–24 new terms + cross-listed `Cohort Analysis` from Track 4: Deliverability, Open Rate, CTOR, Bounce Soft vs Hard, Spam Complaint Rate, Unsubscribe Rate, List Hygiene, Sunset Policy, RFM Segmentation, Welcome Flow, Browse Abandonment, Win-Back Flow, Sunset Flow, IP Warming, Sender Reputation, SPF/DKIM/DMARC, Transactional vs Promotional, etc.)
10. Product Marketing & Pricing (~18–22 new terms + cross-listed `ICP (Ideal Customer Profile)`, `Buyer Persona` from Track 5: JTBD, Messaging Hierarchy, Competitive Battlecard, Win/Loss Analysis, Category Design, Go-To-Market (GTM), Launch Tier, Price Elasticity, Willingness to Pay, Van Westendorp, Value-Based Pricing, Psychological Pricing, Anchoring, Tiered Pricing, Freemium, Usage-Based Pricing, Bundling, Price Skimming vs Penetration, etc.)
11. B2B, Sales & Demand Gen (~18–22 new terms + cross-listed `MRR / ARR` from Track 4: Demand Gen vs Lead Gen, MQL, SQL, PQL, SAL, Opportunity, Pipeline Coverage, Pipeline Velocity, Win Rate, Sales Cycle Length, ACV, TCV, NRR, GRR, Expansion Revenue, ABM, Buying Committee, Lead Scoring, SDR/AE Handoff, etc.)
12. Analytics, Experimentation & Offline/PR (~18–22 new terms + cross-listed `Statistical Significance`, `A/B Testing (Split Test)` from Track 3: P-Value, Confidence Interval, Sample Size, Minimum Detectable Effect, Holdout Test, Multivariate Test, Simpson's Paradox, Correlation vs Causation, Vanity Metric, North Star Metric, Leading vs Lagging Indicator, GRP/TRP, OOH, Earned Media Value, Press Release, Crisis Comms, Share of Shelf, Trade Promotion, etc.)

**Cross-listing rule:** All 87 original terms remain in their original primary `trackId` (Tracks 1–6) with `origin: 'core-engine'`, keeping compound names verbatim (`MRR / ARR`, `TOFU / MOFU / BOFU`, `TAM / SAM / SOM`). Overlapping topics are cross-listed into Tracks 7–12 via `secondaryTrackIds?: string[]` so there are zero duplicate records and SRS progress stays unified. Each track's mastery bar counts unique terms assigned to that track (primary + secondary), while the overall dashboard mastery total counts unique `TermRecord.id` values once (no double-counting).

**Strict Term Schema (`TermRecord`):**
```ts
type CausalType = 'math' | 'directional' | 'context';
type Direction = 'higher' | 'lower' | 'context';
type Difficulty = 'foundation' | 'core' | 'advanced';

interface RippleImpact {
  statement: string;       // e.g. "CPM ↑ → CPC ↑, CPA ↑"
  explanation: string;     // concise causal reason
  type: CausalType;        // explicitly distinguishes math identity vs market tendency
}

interface FormulaVar {
  symbol: string;          // e.g. "Gross Margin"
  meaning: string;         // plain-English role in formula
  termId?: string;         // optional deep-link to related term
}

interface TermExample {
  scenario: string;
  calculation?: string;    // optional verified formula substitution
  result: string;
  check?: {                // optional machine-verified numeric assertion for tests
    fn: string;            // references named pure check helper in tests
    inputs: Record<string, number>;
    expected: number;
    tolerance?: number;
  };
}

interface TermRecord {
  id: string;              // stable kebab-case slug
  term: string;
  acronym?: string;
  trackId: string;         // primary track (original Track 1–6 for all 87 core terms)
  secondaryTrackIds?: string[]; // optional cross-listing into Tracks 7–12
  difficulty: Difficulty;
  dir: Direction;
  origin: 'core-engine' | 'expanded';
  expId?: string;          // links to 18 EXPLORER_METRICS
  simLever?: SliderKey;    // links to Live Simulator slider
  calcId?: string;         // optional inline mini-calculator ID (top ~15 core formulas)
  formula?: string;
  formulaVars?: FormulaVar[];
  plainSummary: string;    // 1-sentence core definition
  explanation: string;     // deeper 2-4 sentence explanation
  whyItMatters: string;
  example: TermExample;
  commonMistake: string;
  ripples: RippleImpact[];
  whenUp?: string;         // concise "When this increases..."
  whenDown?: string;       // concise "When this decreases..."
  relatedIds: string[];
  tags: string[];
}
```
Notice the `check` field on numeric examples, `formulaVars` for structured formula breakdowns (paired with reusable inline mini-calculators on ~15 core quantitative formulas like ROAS, Break-Even ROAS, POAS, CPA, CPC, CTR, CPM, LTV, LTV:CAC, MER, Lifespan/Churn, K-Factor, Pipeline Velocity, NRR, GRR), and `type: 'math' | 'directional' | 'context'` on ripples — those directly operationalize the **zero-hallucination** rule!

**Quiz & Quick Check architecture:**
- **`Term Match` & Lesson `Quick Check`:** Deterministically generated from `TermRecord` using same-track distractors (zero duplicate prompts or hallucinated answers; supports every single track).
- **`Formula Lab`:** Parameterized templates backed by pure calculation functions in `src/lib/formulas.ts` (computed answers checked mathematically at runtime and in unit tests). Only shown/filtered for tracks that have quantitative formula terms (with an honest disabled/empty hint if a filtered track has none).
- **`Cause & Effect`:** Curated static bank containing **all 8 original `QUIZ_BANK` questions** (with Q8 clarified as the subscription-model LTV formula `ARPU ÷ Churn`) plus **~40–50 new verified causal questions** covering all 12 tracks (~48–58 static items total).
- **`Diagnostic Scenarios`:** Built from the 7 verified diagnostic trees (Tracks 1–6 / Paid Ads & Funnel). When a user filters Quiz Studio to Tracks 7–12 in Diagnostic mode, clearly explain that diagnostic flowcharts currently cover Tracks 1–6 and offer to switch to `All Tracks` or `Cause & Effect`.

### 5.3 Spaced-Repetition Scheduler (SM-2 Variant)
Pure module (`src/lib/srs.ts`), unit-tested:
- State per term: `{ reps: number; intervalDays: number; ease: number; lapses: number; dueAt: number; lastReviewedAt: number; status: 'new' | 'learning' | 'reviewing' | 'mastered' }`.
- Ratings:
  - `Again (1)`: resets `reps = 0`, `lapses += 1`, `intervalDays = 0` (re-queued in ~10 minutes for current session), `ease = max(1.3, ease - 0.2)`, status = `learning`.
  - `Hard (2)`: if `reps === 0` → `1 day`; else `max(1, round(intervalDays * 1.2))`, `ease = max(1.3, ease - 0.15)`.
  - `Good (3)`: `reps === 0` → `1 day`, `reps === 1` → `6 days`, else `round(intervalDays * ease)`; `reps += 1`.
  - `Easy (4)`: `reps === 0` → `4 days`, else `round(intervalDays * ease * 1.3)`, `ease = ease + 0.15`, `reps += 1`.
- Mastery definition: `reps >= 2 && intervalDays >= 6` (or manual `Mark Mastered`, which sets `status = 'mastered'` and schedules a gentle 14-day refresher). Users can also un-master or reset any term.

### 5.4 Local Storage Schema & Export/Import
Single versioned JSON object saved to `localStorage['mve_learner_state_v1']`:
- `schemaVersion: 1`
- `profile`: `{ name, experienceLevel, dailyNewGoal, dailyReviewGoal, currency: 'INR' | 'USD', onboarded: boolean, createdAt }`
- `progress`: `Record<termId, SrsState>`
- `bookmarks`: `string[]`
- `notes`: `Record<termId, string>` (personal learner notes on any term!)
- `quizHistory`: array (capped at last 100 attempts) of `{ id, timestamp, mode, trackId, score, total, missedTermIds }`
- `streak`: `{ current, longest, lastActiveDate }` (YYYY-MM-DD local date)
- `dailyLog`: `Record<YYYY-MM-DD, { reviewed: number; learned: number; quizAnswered: number }>`
- `savedSnapshots`: array of `{ id, label, createdAt, state: SimState, applyFatigue: boolean }`
- `onboardingDismissed`: boolean

Import validates `schemaVersion`, types, bounds, and unknown keys safely before applying, showing a clear inline error message if the JSON file is invalid.

### 5.5 Verification Strategy
1. **Parity tests (`tests/simulator-parity.test.ts`):** Verify `computeMetrics`, `getEffectiveState`, `PRESETS`, `BASELINE`, `CURRENCY_RATE = 80`, `RIPPLE_RULES` causal directions, `autoDiagnoseFromSimulator` threshold priority/logic, `DEP_NODES` (16), `DEP_EDGES` (19), and all 18 `EXPLORER_METRICS` IDs/directions + 7 `DIAGNOSTIC_SCENARIOS` IDs/node topologies match `marketing_visual_engine.html`. (Editorial prose & unverified benchmark percentages are intentionally qualified rather than string-matched verbatim.)
2. **Content integrity tests (`tests/content-integrity.test.ts`):**
   - All 87 original term names are present in the new library (zero dropped terms, preserved in primary Tracks 1–6).
   - Zero duplicate term IDs or broken `relatedIds` / `secondaryTrackIds` / `expId` / `simLever` / `calcId` / `trackId` links.
   - Every term has non-empty `plainSummary`, `explanation`, `whyItMatters`, `example`, `commonMistake`, and at least 1 `ripple` (or explicit `context` entry).
   - Every numeric `example.check` passes its calculation assertion within tolerance.
   - Every quiz item and parameterized `Formula Lab` generator produces valid answer indexes, unique options, mathematically exact results, and valid linked `termId` values.
3. **SRS tests (`tests/srs.test.ts`):** Verify SM-2 interval progression, ease floor (`1.3`), lapse reset, due queue sorting, and mastery threshold.
4. **Storage tests (`tests/storage.test.ts`):** Verify export/import round-trip, corrupted JSON rejection, and streak date rollover.
5. **Visual & build checks:** `tsc --noEmit`, `npm run build`, and headless browser inspection across desktop & mobile viewports.

### 5.6 Suggested Directory Structure (Builder Reference)
```
/
├── marketing_visual_engine.html   # UNTOUCHED original reference/backup
├── vercel.json                    # Clean SPA fallback config for Vercel
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── docs/superpowers/specs/
│   └── 2026-12-30-marketing-learning-app-design.md
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── styles/tokens.css & global.css
│   ├── types/
│   ├── data/
│   │   ├── simulator.ts           # Exact BASELINE, PRESETS, RIPPLE_RULES, SLIDERS
│   │   ├── explorer.ts            # Exact 18 EXPLORER_METRICS, DEP_NODES, DEP_EDGES
│   │   ├── diagnostics.ts         # Exact 7 DIAGNOSTIC_SCENARIOS
│   │   ├── tracks.ts              # 12 learning tracks
│   │   ├── terms/                 # Split cleanly by track modules (core + expanded)
│   │   └── quizzes.ts             # 8 original + ~40–50 new verified causal quiz items
│   ├── lib/
│   │   ├── math.ts                # Exact safeDiv, getEffectiveState, computeMetrics, formatters
│   │   ├── formulas.ts            # Pure helpers for inline mini-calculators, Formula Lab & example checks
│   │   ├── quizGen.ts             # Deterministic Term Match, Quick Check & Formula Lab generators
│   │   ├── srs.ts                 # SM-2 spaced repetition engine
│   │   ├── storage.ts             # localStorage + JSON export/import + validation
│   │   └── search.ts              # Fast client-side fuzzy/keyword search
│   ├── context/LearnerContext.tsx
│   ├── components/                # Shell, Nav, TermDrawer, MiniCalc, MetricBadge, ProgressRing, etc.
│   └── views/                     # Dashboard, Learn, Practice, Simulator, Explorer, Diagnostic, Profile
└── tests/                         # Parity, content integrity, SRS, storage tests
```

---

## 6. Left to the Builder
- Exact visual polish, spacing, icons (`lucide-react`), micro-animations, and responsive breakpoints (keeping the crisp light slate/blue/emerald/amber/red aesthetic inspired by the original app).
- Whether to use React Router hash routing or lightweight state-based navigation with URL hash sync (`#learn`, `#simulator`, etc.) so deep links work cleanly on static hosts including Vercel.
- Exact final count and phrasing of expanded marketing terms within the 200–240 target range, provided every single term passes the strict accuracy & integrity checks above.

---

## 7. Calls Made During Builder Check (Please Verify)
1. **Math/logic parity vs. unverified prose & legacy formulas:** Keep **all** simulator math, fatigue rule, presets, sliders, `CURRENCY_RATE = 80`, graph topology (16 nodes / 19 edges), 18 `When ↑ / When ↓` directions, 7 diagnostic scenarios, and `autoDiagnoseFromSimulator` threshold logic verbatim — while **qualifying or clarifying legacy/unverified prose** (labeling rough heuristics as illustrative rules of thumb rather than universal laws, noting GA4's engaged-session Bounce Rate alongside UA's single-page formula, distinguishing e-commerce repeat-order `LTV` from SaaS subscription `ARPU × Margin ÷ Churn`, and clarifying `Contribution Margin` vs. gross profit minus ad spend).
2. **Quiz & Quick Check architecture:** Generate `Term Match` and Lesson `Quick Check` deterministically from `TermRecord` (same-track distractors), generate `Formula Lab` questions from verified pure formula functions in `src/lib/formulas.ts`, and hand-author ~48–58 static `Cause & Effect` items (all 8 original + ~40–50 new across all 12 tracks). Keep `Diagnostic Scenarios` honestly scoped to the 7 verified paid-ads/funnel trees (Tracks 1–6).
3. **Cross-listing overlapping terms:** Keep all 87 original terms in their original primary tracks (Tracks 1–6) with compound titles preserved verbatim (`MRR / ARR`, `TOFU / MOFU / BOFU`, `TAM / SAM / SOM`). Cross-list overlapping terms into Tracks 7–12 via `secondaryTrackIds` with zero duplication and unified mastery tracking.
4. **Formula Breakdown depth:** Include structured `formulaVars` on formula-bearing terms (with clickable linked terms + jump-to-simulator/explorer buttons), plus compact interactive inline mini-calculators on ~15 core quantitative formulas (`ROAS`, `Break-Even ROAS`, `POAS`, `CPA`, `CPC`, `CTR`, `CPM`, `LTV`, `LTV:CAC`, `MER`, `Churn/Lifespan`, `K-Factor`, `Pipeline Velocity`, `NRR`, `GRR`).

