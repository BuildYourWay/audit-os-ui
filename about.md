# AuditFlow UI — context for LLMs

This document ties the **current codebase** to the **original product brief** so another model (or human) can continue work without re-reading the whole thread.

---

## Original brief (what the user asked for)

- **Product:** AuditFlow — audit **execution** workspace for Chartered Accountant firms.
- **Tone / UX:** Not a generic “dashboard with charts.” Should feel like **structured product software** (Notion / Linear vibe): lists, files, clear hierarchy, **usability over marketing**.
- **Shell:**
  - Top navigation bar
  - Left sidebar navigation
  - Main content workspace
  - Optional **right panel** for an AI assistant (used on section workspace)
- **Sidebar destinations:** Dashboard, Clients, Engagements, Documents, Reviews, Settings.
- **Dashboard:** Active audit engagements, pending reviews, missing documents — **clean list view** (no heavy charts).
- **Audit file page** (`/engagements/[id]`): Header shows **client name**, **status**, **materiality**; navigate **sections:** Planning, Trial Balance, Revenue, Expenses, Compliance, Completion.
- **Section workspace** (`/engagements/[id]/sections/[section]`): **Three columns** — procedures list | working paper UI | AI assistant panel.
- **Working paper UI:** Previous year / current year / **variance**; **evidence upload** area; **AI-generated explanation** block; conclusion actions **Accept** and **Needs investigation**.
- **Document requests page:** List of requested items, **upload status** indicators, **checklist** feel.
- **Review page:** **Review queue**, **comments timeline**, **Approve / Reject** buttons.
- **Visual style:** Modern SaaS, minimal spacing, **card-based** UI, **light** background, professional / fintech calm.

---

## What was implemented (mapping brief → app)

| Brief requirement | Where it lives in the app |
|-------------------|---------------------------|
| App shell (top + sidebar + main) | Global layout wraps routes in `AppShell` (top bar, drawer nav, padded main). |
| Sidebar items | Same six labels; routes `/dashboard`, `/clients`, `/engagements`, `/documents`, `/reviews`, `/settings`. |
| Dashboard lists (engagements, reviews, missing docs) | `/dashboard` — three list areas + CTA into a section. |
| Audit file header + sections | `/engagements/[id]` — engagement header + horizontal section tabs; overview lists sections and client-scoped reviews/docs. |
| Section workspace 3 columns | `/engagements/[id]/sections/[section]` — procedures (left), working paper (center), assistant (right). |
| Working paper content | Center column: PY/CY/variance table, evidence drop/upload UI, AI explanation copy, Accept / Needs investigation. |
| Document checklist + status | `/documents` — rows with status chips + top completion bar. |
| Reviews queue + timeline + actions | `/reviews` — selectable queue, timeline, Approve / Reject. |
| Settings | `/settings` — profile / firm / notifications placeholders. |
| Light, card-based SaaS look | MUI + Tailwind on top; light palette; cards for sections. |

**Routing shape:** Flat under `app/` (no route group folder). URLs are exactly the paths above. `/` redirects to `/dashboard`.

---

## Where we are now (status)

The AuditFlow UI is **feature-complete for the original brief**, plus two follow-on layers and a UX polish pass on insights.

**Layers on top of “no backend”:**

1. **API-ready data layer** — Domain types and async “API” modules in `lib/api/*.api.ts` return mock data today; **server pages** call these with `await`, and **client widgets** use hooks (`features/*/hooks/use*.ts`) that expose `{ data, loading, error, refetch }`. Swapping in real HTTP later means changing the API files (and optionally the hooks), not rewriting screens.
2. **Interactive demo layer** — `WorkspaceProvider` in `lib/workspace-store.tsx` holds **user-driven deltas only** (selected procedure, edited working paper lines, document/review overlays, AI chat). It does **not** embed seed data; hooks merge API responses with store overlays.
3. **Insight layer** — Pure client-side rules flag risks / missing evidence / incomplete work. Section banner, working-paper panel, and procedure dots stay **consistent** with the same defaults (empty evidence + pending conclusion when untouched).

**Code layout:** Product code lives under:

```
features/
  engagement/
  section/
  working-paper/
  documents/
  reviews/
  insights/
```

Each feature has `components/`, `hooks/`, and `types.ts` (insights also has `lib/generateInsights.ts`). Shared UI stays under `components/ui/` and `components/shell/`.

---

## Completion vs original brief (high level)

| Area | Status |
|------|--------|
| App shell (nav, sidebar, main) | Done |
| All sidebar routes (Dashboard → Settings) | Done |
| Dashboard: engagements, pending reviews, missing docs, CTA | Done |
| Clients table + link to engagement | Done |
| Engagements list + engagement file + section tabs | Done |
| Section workspace: 3 columns (procedures / WP / AI) | Done |
| Working paper: PY/CY, variance, evidence sim, conclusions | Done |
| Documents: checklist, statuses, progress, upload sim | Done |
| Reviews: queue, timeline, approve/reject, comments | Done |
| Loading / empty / error affordances on client data | Done (hooks + skeletons + `ApiError` retry) |
| API-ready structure (types, `lib/api`, feature hooks) | Done |
| Insight Layer (rules, panel, section banner, list dots) | Done |
| Insight UX polish (severity groups, copy, variance tones, consistency) | Done |
| Real backend / auth / server persistence | Not started (by design) |

**Rough completion:** **~100% of the scoped UI + demo interactivity + API-shaped frontend + insight signals** described so far. What remains for a production product is **backend integration** (replace mock `lib/api` bodies), auth, and any new product scope you add later.

There is a sibling folder `audit-django-backend/` in the monorepo; the UI is **not wired to it yet**.

---

## Route catalog (for agents)

- **`/`** — Redirect to dashboard.
- **`/dashboard`** — Firm-wide snapshot: engagements, review snippets, missing documents, shortcut into primary engagement section.
- **`/clients`** — Table of clients; link into engagement when `engagementId` exists on the client row from `getClients()`.
- **`/engagements`** — List of engagements with status and materiality; links to file.
- **`/engagements/[id]`** — Engagement “file” shell: breadcrumbs, header (client, status, materiality), section tab strip, overview of sections + reviews + missing docs for that client.
- **`/engagements/[id]/sections/[section]`** — Section workspace; `section` is one of: `planning`, `trial-balance`, `revenue`, `expenses`, `compliance`, `completion`. Includes section insight banner above the 3-column grid.
- **`/documents`** — Document request checklist with statuses (missing / uploaded / accepted) and progress.
- **`/reviews`** — Review queue + comment timeline + approve/reject (UI only).
- **`/settings`** — Settings placeholders.

**Errors:** `app/error.tsx` (in-shell error + retry), `app/global-error.tsx` (fallback outside normal tree), `app/not-found.tsx` (in-shell 404 + back to dashboard). **`app/loading.tsx`** — skeleton for suspense under the app root.

---

## Data and backend reality

- **Domain seed data** lives in `lib/api/*.api.ts` as async functions (`getEngagements()`, `getSections()`, `getProcedures()`, `getWorkingPaper()`, `getDocuments()`, `getReviews()`, etc.). There is **no real API or auth** yet.
- **Server components** import from `lib/api/*` and `await` results for SSR-friendly pages (dashboard, clients, engagements, engagement layout).
- **Client components** use `features/*/hooks` (built on `lib/hooks/useApi.ts`) for the same data with **loading / error** handling; they merge **workspace overlays** where needed (`useWorkspace()`).
- **Interactivity** is still a **client-side workspace store** (`lib/workspace-store.tsx`): deltas only, persisted to `localStorage` under `auditflow:workspace:v1`.
- **Engagement IDs** from `lib/api/engagement.api.ts` drive links (primary demo `eng-001`, exported as `PRIMARY_ENGAGEMENT_ID`).

---

## Interactive layer (what the UI actually does)

Mounted in `app/layout.tsx` as `<WorkspaceProvider>`; consumed via `useWorkspace()`.

**State surfaces (keys in the store):**

- `selectedProcedure[engagementId:section]` → currently active procedure id.
- `workingPapers[engagementId:section:procedureId]` → `{ lines, conclusion, evidence, updatedAt }`.
- `procedureStatus[engagementId:section:procedureId]` → derived chip (`open | in_progress | cleared`) flipped by the conclusion.
- `documents[requestId]` → `{ status: not_uploaded | uploaded | accepted, fileName? }`.
- `reviews[reviewId]` → `{ status: pending | approved | rejected, comments[] }`.
- `aiChats[engagementId:section]` → `ChatMessage[]` (chat history, per section).

**Behaviors wired up:**

- **Section workspace** (`/engagements/[id]/sections/[section]`)
  - Clicking a procedure in `features/section/components/ProcedureList.tsx` updates the working paper for that procedure (per engagement+section+procedure key).
  - `WorkingPaper` (`features/working-paper/components/WorkingPaper.tsx`) PY/CY are editable inputs; variance is recomputed live on every keystroke.
  - Variance cells use **conditional color**: absolute % **>20%** rose, **10–20%** amber, **<10%** emerald (so insight signals connect to the numbers).
  - **Accept** / **Needs investigation** persist a conclusion *and* flip the procedure’s status chip; an alert banner reflects state.
  - Evidence uploads are simulated (no backend) and listed inline with size formatting.
  - `AiAssistantPanel` (`features/section/components/AiAssistantPanel.tsx`) is a chat: input + suggested prompts (`Explain variance`, `What is missing?`, `Identify key risks`, `Draft a conclusion note`); sending dispatches a placeholder “thinking” message that resolves with a canned reply via `setTimeout`.
- **Documents** (`/documents`)
  - Per-row file picker simulates upload (`not_uploaded → uploaded`); explicit **Accept** moves it to `accepted`; **Reset** returns to `not_uploaded`.
  - Top progress bar reflects `accepted / total` and animates on change.
- **Reviews** (`/reviews`)
  - Selecting a queue item loads its details and per-review comment timeline.
  - **Approve / Reject** persist on each item; the queue row shows a status chip (Pending / Approved / Rejected) and the detail panel shows a banner.
  - Comment input adds a “Just now” entry to the timeline (Enter to submit, Shift+Enter for newline).
- **Cross-page consistency**
  - Dashboard “Pending reviews” hides items the user has approved or rejected.
  - Engagement file page reuses the same client-filtered widgets so changes on `/reviews` flow through to `/dashboard` and `/engagements/[id]`.

**State + UX details:**

- Persistence: provider hydrates from `localStorage` on mount and writes on every state change; before hydration, lists render MUI `Skeleton` blocks (also satisfies the “loading state” requirement).
- Empty states: `EmptyState` is rendered when a section has no procedures, a review has no comments, or all documents are accepted.
- Hover / active polish: list items use Tailwind `transition-colors duration-150` and MUI `selected` styling from the theme.

---

## Insight layer (proactive signals)

A lightweight, **purely derived** layer that flags audit issues from existing client-side state — no AI, no API calls, no extra persistence.

**Code:** `features/insights/`

- `types.ts` — `Insight`, `InsightType` (`warning | error | info`), `worstSeverity()`.
- `lib/generateInsights.ts` — pure rules (human-toned copy):
  - Variance > 20% (any line) → **warning** “High variance detected — exceeds the 20% threshold”.
  - Empty evidence → **error** “No supporting evidence uploaded for this procedure”.
  - Conclusion `pending` → **info** “Conclusion not finalized yet”.
  - Procedure status `open` → **info** “Procedure has not been started yet”.
- `hooks/useProcedureInsights.ts` — memoized wrapper for the active procedure (full check including variance when lines are loaded).
- `hooks/useSectionInsights.ts` — aggregates across all procedures in a section.
  - **Defaults match WorkingPaper** so the section banner never says “All clear” while a procedure shows issues: untouched procedures are treated as `evidence: []` and `conclusion: "pending"`.
  - Variance lines are only checked when a workspace overlay exists for that procedure (no per-row API fetch).
  - Returns `byProcedure`, `totalCount`, `errorCount`, `warningCount`, `infoCount`, `firstProcedureWithIssues`.
- `components/InsightPanel.tsx` — grouped by severity (Issues → Warnings → Notes), header like **“2 items require attention”** (not a flat “INSIGHTS · 2” list).
- `components/SectionInsightSummary.tsx` — banner: “N issues detected in this section” (or “All clear”); clicking selects the first procedure with issues.
- `components/InsightDot.tsx` — severity dot (`sm` / `md`) with ring; rose / amber / blue / emerald.

**Wired into:**

- `features/working-paper/components/WorkingPaper.tsx` — `<InsightPanel />` above the PY/CY table; variance cells tinted by magnitude.
- `app/engagements/[id]/sections/[section]/page.tsx` — `<SectionInsightSummary />` above the 3-column workspace.
- `features/section/components/ProcedureList.tsx` — trailing `<InsightDot size="md" />` per row (worst severity, or emerald when clear); tooltip / aria-label “All clear” or “N issues”.

---

## Build phases completed (chronological)

1. **Initial SaaS UI** — Shell, routes, static screens matching the brief (MUI + Tailwind).
2. **Production polish** — Reusable components, flat `app/` routing, spacing consistency.
3. **Interactive layer** — Workspace store, editable WP, documents/reviews flows, AI chat simulation, skeletons / empty / error.
4. **API-ready refactor** — `features/*`, `lib/api/*.api.ts`, hooks with `{ data, loading, error }`, no direct mock imports in UI.
5. **Insight layer** — Rules, panel, section summary, procedure dots.
6. **Insight UX polish** — Severity grouping, actionable header copy, section/WP consistency, variance color bands, stronger list indicators, softer messages.

---

## Stack (one line, for continuation)

Next.js App Router + React, **MUI** for structure/components, **Tailwind** for additive styling, Emotion via MUI; **`lib/api`** for async domain access (mock today); **`features/*/hooks`** for client fetch state; **`WorkspaceProvider`** (Context + reducer + `localStorage`) for interactive overlays; **`features/insights`** for derived audit signals.

---

## How to extend this project (for an LLM)

- **Wire a backend:** implement real HTTP (or server actions) inside `lib/api/*.api.ts` (or split into `lib/api/client.ts` + route handlers). Keep the same function names so `features/*/hooks` and server `page.tsx` files stay stable. A Django backend folder may exist separately — do not assume it is connected until routes and types are mapped.
- **Add new state surfaces** by extending `WorkspaceState` and adding a reducer case + methods on the context value in `lib/workspace-store.tsx`. Persistence is automatic once serialized fields are included.
- **Add / tweak insight rules** only in `features/insights/lib/generateInsights.ts`; keep panel / banner / dots as presentation.
- **Keep shell** in `app/layout.tsx` unless you introduce a separate unauthenticated layout (then split layouts).
- **New product areas:** add a sidebar item in `components/shell/SidebarNav.tsx` and a matching `app/<route>/page.tsx`; add a `features/<area>/` folder with `types.ts`, `hooks/`, and `components/` as needed.
- **Reset demo local state:** `localStorage.removeItem('auditflow:workspace:v1')` in DevTools.
