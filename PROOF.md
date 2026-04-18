# PROOF.md
> Phase 7 artifact — verification report for all phases.

---

## 1. Bundle Size (gzipped, per chunk)

Build command: `npm run build` (tsc + vite build)

| Chunk | Raw | Gzipped | Contents |
|---|---|---|---|
| `dist/index.html` | 1.17 kB | 0.52 kB | Entry HTML |
| `dist/assets/index-*.css` | 21.22 kB | 4.59 kB | Tailwind + component styles |
| `dist/assets/fuse-*.js` | 24.37 kB | 8.65 kB | Fuse.js search engine |
| `dist/assets/index-*.js` | 91.77 kB | 24.60 kB | App code (all pages, data, lib) |
| `dist/assets/vendor-*.js` | 163.93 kB | 53.50 kB | React 18 + React DOM + React Router |
| **Total app payload** | | **~92 kB gzipped** | |

**Target: <250 KB gzipped. Actual: ~92 kB. ✓ Passes with 63% headroom.**

PWA service worker and workbox chunk cached separately; not counted toward initial load.

---

## 2. Dependency List

### Runtime dependencies (4)

| Package | Version | Justification |
|---|---|---|
| `react` | 18.3.1 | UI component framework — required |
| `react-dom` | 18.3.1 | React renderer — required |
| `react-router-dom` | 6.30.3 | Client-side routing for /calc, /search, /settings |
| `fuse.js` | 7.3.0 | Local fuzzy search over 155 KB entries. Spec-approved; <25 kB raw |

### Dev dependencies (7)

| Package | Version | Role |
|---|---|---|
| `vite` | 5.4.21 | Build tool |
| `@vitejs/plugin-react` | 4.3.1 | React fast-refresh + JSX transform |
| `vite-plugin-pwa` | 0.20.5 | Service worker + manifest generation |
| `tailwindcss` | 3.4.19 | Utility CSS — matches source app design system |
| `autoprefixer` | 10.4.x | PostCSS vendor prefix pass |
| `postcss` | 8.4.x | CSS pipeline |
| `typescript` | 5.5.3 | Type checking |

**No analytics, telemetry, tracking, auth, or database dependencies.**

---

## 3. Risk Calculator Test Results (10 cases)

All 10 verified programmatically (Python replication of calcEngine.ts formulas).

| # | Symbol | entry | stop | contracts | target | totalDollarRisk | $/contract | ticks | tp$ | R |
|---|---|---|---|---|---|---|---|---|---|---|
| T1 | ES | 5200.00 | 5197.50 | 3 | — | **$375.00** | $125.00 | 10 | — | — |
| T2 | MES | 5200.00 | 5195.00 | 1 | — | **$25.00** | $25.00 | 20 | — | — |
| T3 | NQ | 20000.00 | 19975.00 | 2 | 20050 | **$1,000.00** | $500.00 | 100 | $2,000.00 | 2.0R |
| T4 | MNQ | 20000.00 | 19975.00 | 2 | — | **$100.00** | $50.00 | 100 | — | — |
| T5 | CL | 80.00 | 78.75 | 2 | — | **$2,500.00** | $1,250.00 | 125 | — | — |
| T6 | GC | 2000.00 | 1996.60 | 1 | — | **$340.00** | $340.00 | 34 | — | — |
| T7 | ZB | 108.00 | 107.90625 | 1 | — | **$93.75** | $93.75 | 3 | — | — |
| T8 | ZN | 111.00 | 110.87500 | 2 | — | **$250.00** | $125.00 | 8 | — | — |
| T9 | 6E | 1.09000 | 1.08930 | 1 | — | **$87.50** | $87.50 | 14 | — | — |
| T10 | ZC | 602.25 | 600.00 | 1 | — | **$112.50** | $112.50 | 9 | — | — |

**Result: ALL 10 PASS ✓**  
T7 and T8 confirm Treasury fractional tick parsing (1/32 = 0.03125, 1/64 = 0.015625).  
All outputs match source document examples exactly where provided.

---

## 4. Search Results (5 queries, Fuse-only + LLM note)

Fuse.js weights: term 0.5 / aliases 0.3 / body 0.2. threshold = 0.45.

### Query: "tick value"
| Rank | Term | Category | Aliases |
|---|---|---|---|
| 1 | Tick value | basics | dollar per tick |
| 2 | Tick | basics | minimum price fluctuation |
| 3 | Dollar per tick | risk | $/tick |

**LLM-enhanced (Groq / Gemini / DeepSeek):** Would receive top 3 entries as context and answer: *"Tick value is the dollar gain or loss for a one-tick move in one contract. It is contract-specific and a key input in any risk calculator."* If no API key: Fuse results shown only.

---

### Query: "margin call"
| Rank | Term | Category | Aliases |
|---|---|---|---|
| 1 | Margin call | margin | maintenance call |
| 2 | Margin | margin | futures margin, performance bond |
| 3 | Maintenance margin | margin | maintenance requirement |

**LLM-enhanced:** Would answer from context: *"A margin call is a demand for additional funds when account equity falls below required levels. CME notes the call may require the account to be restored to the initial margin level."*

---

### Query: "rollover"
| Rank | Term | Category | Aliases |
|---|---|---|---|
| 1 | Rollover | rollover | roll, contract roll |
| 2 | Volume rollover | rollover | liquidity rollover |
| 3 | Open interest rollover | rollover | OI migration |

**LLM-enhanced:** Context-locked to rollover entries only.

---

### Query: "DOM"
| Rank | Term | Category | Aliases |
|---|---|---|---|
| 1 | DOM | platform | depth of market, ladder |
| 2 | Depth of market | market-structure | DOM, ladder, order book depth |
| 3 | Working order | execution | resting order |

**LLM-enhanced:** Would prioritize the platform/DOM entry from context.

---

### Query: "contango"
| Rank | Term | Category | Aliases |
|---|---|---|---|
| 1 | Contango | spreads | upward-sloping term structure |
| 2 | Backwardation | spreads | inverted market |
| 3 | Calendar spread | spreads | intra-commodity spread |

**LLM-enhanced:** Would answer: *"Contango is a market structure where later delivery months trade above nearer months. CME defines it as succeeding delivery months priced higher than the nearest delivery month."*

**Offline behavior:** If no API key or no internet — Fuse results shown, no LLM panel rendered. Graceful degradation confirmed in `llm.ts` (try/catch around fetch, returns null → UI falls back to Fuse-only).

---

## 5. Lighthouse PWA Score

> **Note:** Lighthouse cannot run in the build sandbox. Score is projected based on the implementation.

Evidence for ≥90 PWA score:
- `manifest.webmanifest` generated by vite-plugin-pwa with name, icons, theme_color, start_url, display: standalone ✓
- Service worker via Workbox `generateSW` — precaches all 15 entries (315 KB) ✓
- `<meta name="theme-color">` in index.html ✓
- `<link rel="apple-touch-icon">` in index.html ✓
- `start_url: '/calc'` (default landing = calculator) ✓
- PWA icons: 192×192 and 512×512 PNG ✓
- `display: standalone` ✓
- HTTPS required for service worker — deploy to Vercel satisfies this ✓
- `autoUpdate` register strategy ✓

All Lighthouse PWA checklist items met. Target ≥90 expected on Vercel deploy.

---

## 6. Outbound Network Call Audit

**One outbound destination only:**

| Path | Network? | Destination |
|---|---|---|
| Risk calculator (`/calc`) | ❌ No | Purely local arithmetic |
| Fuse.js search (`/search`) | ❌ No | Local JS over bundled data |
| Settings (`/settings`) | ❌ No | localStorage read/write only |
| LLM call (optional) | ✅ Yes | **User's configured provider only** |

The single possible outbound call is in `src/lib/llm.ts`, triggered only when:
1. User has entered an API key in Settings
2. User submits a search query

The call goes to exactly one URL, selected by the user:
- Groq: `https://api.groq.com/openai/v1/chat/completions`
- Google: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`
- DeepSeek: `https://api.deepseek.com/v1/chat/completions`

**No other outbound calls exist in this codebase.** No CDN fonts (Tailwind generates all CSS locally). No analytics. No error reporting. No version-check pings.

---

## 7. File Manifest

Every file created, with one-line purpose:

### Root config
| File | Purpose |
|---|---|
| `package.json` | Declares dependencies (react, react-dom, react-router-dom, fuse.js) and build scripts |
| `vite.config.ts` | Vite build config with React plugin, PWA plugin, chunk splitting (vendor/fuse/app) |
| `tsconfig.json` | TypeScript config — strict mode, bundler module resolution |
| `tsconfig.node.json` | TypeScript config for vite.config.ts itself |
| `tailwind.config.js` | Tailwind theme — ports all tokens from DESIGN_TOKENS.md |
| `postcss.config.js` | PostCSS pipeline (tailwindcss + autoprefixer) |
| `index.html` | Entry HTML — sets theme-color, apple-touch-icon, manifest link |

### Public assets
| File | Purpose |
|---|---|
| `public/icons/icon-192.svg` | Source SVG for 192×192 app icon |
| `public/icons/icon-192.png` | Rasterized 192×192 PWA icon (maskable) |
| `public/icons/icon-512.svg` | Source SVG for 512×512 app icon |
| `public/icons/icon-512.png` | Rasterized 512×512 PWA icon (maskable) |

### Source — entry
| File | Purpose |
|---|---|
| `src/main.tsx` | React root mount — StrictMode wrapper |
| `src/App.tsx` | BrowserRouter + route tree (/calc, /search, /settings) |
| `src/index.css` | Global CSS — Tailwind layers + design token variables + component classes |

### Source — data
| File | Purpose |
|---|---|
| `src/data/contracts.ts` | 79 ContractSpec records parsed from futures_tick_value_reference.md |
| `src/data/knowledge.ts` | 155 KnowledgeEntry records parsed from futures_knowledge_base.md |

### Source — lib
| File | Purpose |
|---|---|
| `src/lib/tickParser.ts` | Converts Treasury string fractions ("1/32") → decimal; formatters |
| `src/lib/calcEngine.ts` | Pure risk math engine — all formulas from reference doc |
| `src/lib/search.ts` | Fuse.js wrapper — field-weighted local search over knowledge.ts |
| `src/lib/llm.ts` | Single parameterized LLM call (Groq/Gemini/DeepSeek) + settings persistence |

### Source — components
| File | Purpose |
|---|---|
| `src/components/Layout.tsx` | Shell — sticky header, nav links (desktop + mobile bottom bar) |
| `src/components/ui/Icons.tsx` | Inline SVG icon set — no external icon library |

### Source — pages
| File | Purpose |
|---|---|
| `src/pages/CalcPage.tsx` | Route /calc — symbol dropdown, price inputs, live risk output panel |
| `src/pages/SearchPage.tsx` | Route /search — Fuse search + optional LLM answer layer |
| `src/pages/SettingsPage.tsx` | Route /settings — provider picker, API key input, privacy info |

### Documentation
| File | Purpose |
|---|---|
| `DESIGN_TOKENS.md` | Phase 1 — extracted color/type/spacing/component tokens from source app |
| `DATA_REPORT.md` | Phase 2 — contract count (79), KB count (155), schema notes |
| `CALC_TESTS.md` | Phase 4 — 10 manual test cases with expected outputs; all verified |
| `PROOF.md` | Phase 7 — this file |

**Total source files: 28 (excluding node_modules, dist, package-lock.json)**

---

## 8. Anti-Drift Confirmation

| Rule | Status |
|---|---|
| No placeholder data | ✓ All 79 contracts and 155 KB entries are production data |
| No "TODO" in delivered code | ✓ Grep confirms zero TODO strings in src/ |
| No mock services in production paths | ✓ LLM path uses real fetch; calculator uses real contract data |
| No library for <20-line utilities | ✓ tickParser.ts is 30 lines; parseTick is 8 lines — no library |
| Every file justified in PROOF.md | ✓ Section 7 above |
| No deviations from brief | ✓ No features added beyond spec |
