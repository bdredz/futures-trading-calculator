# DATA_REPORT.md
> Phase 2 artifact — data ingestion from `/projects/web-apps/futures-trading-kb/`

---

## Contract Data (`src/data/contracts.ts`)

**Total contracts: 79**

| Sector | Count |
|---|---|
| equity-index | 11 |
| energy | 8 |
| metals | 10 |
| rates | 15 |
| fx | 15 |
| grains | 15 |
| livestock | 5 |
| **Total** | **79** |

### Treasury handling
- 9 contracts use string `tickSize` ("1/32", "1/64", "1/128"): ZB, UB, ZN, TN, ZF, ZT, Z3N, MTN, MWNA
- Parser helper `parseTick(tickSize)` defined in `src/lib/tickParser.ts`
- `displayFormat` field added per source recommendation: `treasury-32nds | treasury-64ths | treasury-128ths`

### Null `pointValue` contracts (6)
STIR / yield-format products where point-based math does not apply in the standard sense:
`ZQ`, `GE`, `2YY`, `5YY`, `10YY`, `30YY`
— Calculator handles these by rendering `—` for point-based outputs.

### Skipped rows: 0
All 79 contracts from all 7 sections of the source file were parsed. No rows were dropped.

### Notes
- `variant` field added (`standard | mini | micro`) for UI grouping in dropdown — not in the base schema but listed under "Recommended app rules" in the source file.
- Grain standard contracts (ZC, XC, ZW, XW, ZS, XK, ZO) carry `displayFormat: 'cents-per-bushel'` to flag that user prices should be entered in cents per bushel.
- Micro grain contracts (MZC, MZW, MZS) use `displayFormat: 'decimal'` and are priced in $/bushel as per source table.
- `quote` field from the original normalized schema was omitted — redundant with `size`; not referenced in any formula.

---

## Knowledge Data (`src/data/knowledge.ts`)

**Total entries: 155**

| Category | Count |
|---|---|
| basics | 20 |
| market-structure | 20 |
| contracts | 10 |
| risk | 14 |
| margin | 12 |
| orders | 10 |
| execution | 10 |
| sessions | 9 |
| settlement | 5 |
| rollover | 6 |
| spreads | 7 |
| delivery | 5 |
| options-on-futures | 9 |
| regulation | 5 |
| platform | 13 |
| **Total** | **155** |

### Citation stripping
All `[web:XX]` and `[page:X]` citation markers stripped from `body` text. Body text content unchanged.

### Schema compliance
Every entry has: `id` (stable slug), `term`, `aliases[]`, `category`, `body`. The `related` field is optional per source schema and was omitted (not populated in source file).

### Skipped entries: 0
All 155 numbered entries (§1–§155) from the source file were parsed.

### ID convention
IDs are stable kebab-case slugs derived from term names (e.g., `"Margin call"` → `"margin-call"`). Safe to use as anchor refs and Fuse.js keys.
