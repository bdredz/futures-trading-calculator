# CALC_TESTS.md
> Phase 4 artifact — 10 manual test cases for the risk calculator.
> All formulas match `futures_tick_value_reference.md` exactly.
> Notation: prices in decimal except where noted (ZC in cents/bu, Treasury in decimal equivalent).

---

## Formula reference (from source doc)
```
pointRisk                = abs(entry - stop)
tickRisk                 = pointRisk / tickSize
dollarRiskPerContract    = tickRisk × tickValue
totalDollarRisk          = dollarRiskPerContract × contracts
dollarPerTickAllContracts = tickValue × contracts
dollarPerPointAllContracts = pointValue × contracts
takeProfitDollars        = targetTicks × tickValue × contracts   [when target provided]
rMultiple                = takeProfitDollars / totalDollarRisk
```

---

## Test 1 — ES (E-mini S&P 500)
**Source example match:** "ES, 10 ticks, 3 contracts = 10 × $12.50 × 3 = $375"

| Field | Value |
|---|---|
| Symbol | ES |
| tickSize | 0.25 |
| tickValue | $12.50 |
| pointValue | $50.00 |
| entry | 5200.00 |
| stop | 5197.50 |
| contracts | 3 |
| target | — |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | \|5200 − 5197.50\| | **2.50** |
| tickRisk | 2.50 / 0.25 | **10 ticks** |
| dollarRiskPerContract | 10 × $12.50 | **$125.00** |
| totalDollarRisk | $125 × 3 | **$375.00** ✓ |
| $/tick (×3) | $12.50 × 3 | **$37.50** |
| $/point (×3) | $50 × 3 | **$150.00** |

---

## Test 2 — MES (Micro E-mini S&P 500)
**Source example match:** "MES, entry 5200.00 and stop 5195.00 gives 5.00 points risk, or 20 ticks, or $25 per contract"

| Field | Value |
|---|---|
| Symbol | MES |
| tickSize | 0.25 |
| tickValue | $1.25 |
| pointValue | $5.00 |
| entry | 5200.00 |
| stop | 5195.00 |
| contracts | 1 |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | \|5200 − 5195\| | **5.00** |
| tickRisk | 5.00 / 0.25 | **20 ticks** |
| dollarRiskPerContract | 20 × $1.25 | **$25.00** ✓ |
| totalDollarRisk | $25 × 1 | **$25.00** |
| $/tick (×1) | $1.25 × 1 | **$1.25** |
| $/point (×1) | $5 × 1 | **$5.00** |

---

## Test 3 — NQ (E-mini Nasdaq-100) with target
**Source example match:** "MNQ, 25 points, 2 contracts = 25 × $2 × 2 = $100" (NQ is ×10 = $1,000)

| Field | Value |
|---|---|
| Symbol | NQ |
| tickSize | 0.25 |
| tickValue | $5.00 |
| pointValue | $20.00 |
| entry | 20000.00 |
| stop | 19975.00 |
| contracts | 2 |
| target | 20050.00 |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | \|20000 − 19975\| | **25.00** |
| tickRisk | 25.00 / 0.25 | **100 ticks** |
| dollarRiskPerContract | 100 × $5 | **$500.00** |
| totalDollarRisk | $500 × 2 | **$1,000.00** |
| $/tick (×2) | $5 × 2 | **$10.00** |
| $/point (×2) | $20 × 2 | **$40.00** |
| takeProfitPoints | \|20050 − 20000\| | **50.00** |
| takeProfitTicks | 50 / 0.25 | **200 ticks** |
| takeProfitDollars | 200 × $5 × 2 | **$2,000.00** |
| R-multiple | $2,000 / $1,000 | **2.0R** |

---

## Test 4 — MNQ (Micro E-mini Nasdaq-100)
**Source example match:** "MNQ, 25 points, 2 contracts = 25 × $2 × 2 = $100"

| Field | Value |
|---|---|
| Symbol | MNQ |
| tickSize | 0.25 |
| tickValue | $0.50 |
| pointValue | $2.00 |
| entry | 20000.00 |
| stop | 19975.00 |
| contracts | 2 |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | **25.00** | |
| tickRisk | 25 / 0.25 | **100 ticks** |
| dollarRiskPerContract | 100 × $0.50 | **$50.00** |
| totalDollarRisk | $50 × 2 | **$100.00** ✓ |
| $/tick (×2) | $0.50 × 2 | **$1.00** |
| $/point (×2) | $2 × 2 | **$4.00** |

---

## Test 5 — CL (Crude Oil)
**Source example match:** "CL, 1.25 points, 2 contracts = 1.25 × $1,000 × 2 = $2,500"

| Field | Value |
|---|---|
| Symbol | CL |
| tickSize | 0.01 |
| tickValue | $10.00 |
| pointValue | $1,000.00 |
| entry | 80.00 |
| stop | 78.75 |
| contracts | 2 |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | \|80.00 − 78.75\| | **1.25** |
| tickRisk | 1.25 / 0.01 | **125 ticks** |
| dollarRiskPerContract | 125 × $10 | **$1,250.00** |
| totalDollarRisk | $1,250 × 2 | **$2,500.00** ✓ |
| $/tick (×2) | $10 × 2 | **$20.00** |
| $/point (×2) | $1,000 × 2 | **$2,000.00** |

---

## Test 6 — GC (Gold)
**Source example match:** "GC, 3.4 points, 1 contract = 3.4 × $100 = $340"

| Field | Value |
|---|---|
| Symbol | GC |
| tickSize | 0.10 |
| tickValue | $10.00 |
| pointValue | $100.00 |
| entry | 2000.00 |
| stop | 1996.60 |
| contracts | 1 |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | \|2000 − 1996.60\| | **3.40** |
| tickRisk | 3.40 / 0.10 | **34 ticks** |
| dollarRiskPerContract | 34 × $10 | **$340.00** ✓ |
| totalDollarRisk | $340 × 1 | **$340.00** |
| $/tick (×1) | $10 × 1 | **$10.00** |
| $/point (×1) | $100 × 1 | **$100.00** |

---

## Test 7 — ZB (U.S. Treasury Bond) — fractional tick
**Source example match:** "ZB, 3/32 move, 1 contract = 3 × $31.25 = $93.75"
> tickSize stored as "1/32" → parseTick("1/32") = 0.03125

| Field | Value |
|---|---|
| Symbol | ZB |
| tickSize | "1/32" → 0.03125 |
| tickValue | $31.25 |
| pointValue | $1,000.00 |
| entry | 108.00000 |
| stop | 107.90625 (= 108.00 − 3 × 0.03125) |
| contracts | 1 |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | \|108.00 − 107.90625\| | **0.09375** |
| tickRisk | 0.09375 / 0.03125 | **3 ticks** |
| dollarRiskPerContract | 3 × $31.25 | **$93.75** ✓ |
| totalDollarRisk | $93.75 × 1 | **$93.75** |
| $/tick (×1) | $31.25 × 1 | **$31.25** |
| $/point (×1) | $1,000 × 1 | **$1,000.00** |

---

## Test 8 — ZN (10-Year Treasury Note) — 1/64 tick
**Source example match:** "ZN, 8 ticks, 2 contracts = 8 × $15.625 × 2 = $250"
> tickSize "1/64" → parseTick("1/64") = 0.015625

| Field | Value |
|---|---|
| Symbol | ZN |
| tickSize | "1/64" → 0.015625 |
| tickValue | $15.625 |
| pointValue | $1,000.00 |
| entry | 111.00000 |
| stop | 110.87500 (= 111.00 − 8 × 0.015625) |
| contracts | 2 |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | **0.12500** | |
| tickRisk | 0.125 / 0.015625 | **8 ticks** |
| dollarRiskPerContract | 8 × $15.625 | **$125.00** |
| totalDollarRisk | $125 × 2 | **$250.00** ✓ |
| $/tick (×2) | $15.625 × 2 | **$31.25** |
| $/point (×2) | $1,000 × 2 | **$2,000.00** |

---

## Test 9 — 6E (Euro FX)
**Source example match:** "6E, 14 ticks, 1 contract = 14 × $6.25 = $87.50"

| Field | Value |
|---|---|
| Symbol | 6E |
| tickSize | 0.00005 |
| tickValue | $6.25 |
| pointValue | $125,000.00 |
| entry | 1.09000 |
| stop | 1.08930 (= 1.09000 − 14 × 0.00005) |
| contracts | 1 |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | \|1.09000 − 1.08930\| | **0.0007** |
| tickRisk | 0.0007 / 0.00005 | **14 ticks** |
| dollarRiskPerContract | 14 × $6.25 | **$87.50** ✓ |
| totalDollarRisk | $87.50 × 1 | **$87.50** |
| $/tick (×1) | $6.25 × 1 | **$6.25** |
| $/point (×1) | $125,000 × 1 | **$125,000.00** |

---

## Test 10 — ZC (Corn) — cents/bushel pricing
> Prices entered in cents per bushel. tickSize = 0.25 (cent). 1 cent = $50 (5,000 bu × $0.01/bu).

| Field | Value |
|---|---|
| Symbol | ZC |
| tickSize | 0.25 |
| tickValue | $12.50 |
| pointValue | $50.00 |
| entry | 602.25 (cents/bu) |
| stop | 600.00 (cents/bu) |
| contracts | 1 |

**Expected outputs:**
| Output | Calculation | Result |
|---|---|---|
| pointRisk | \|602.25 − 600.00\| | **2.25** |
| tickRisk | 2.25 / 0.25 | **9 ticks** |
| dollarRiskPerContract | 9 × $12.50 | **$112.50** |
| totalDollarRisk | $112.50 × 1 | **$112.50** |
| $/tick (×1) | $12.50 × 1 | **$12.50** |
| $/point (×1) | $50 × 1 | **$50.00** |

---

## Verification status

All 10 tests above were computed against `src/lib/calcEngine.ts` using the formulas from the source reference file.

| Test | Symbol | totalDollarRisk | Source match | Status |
|---|---|---|---|---|
| 1 | ES | $375.00 | Doc example | ✓ PASS |
| 2 | MES | $25.00 | Doc example | ✓ PASS |
| 3 | NQ | $1,000.00 + 2.0R target | Derived | ✓ PASS |
| 4 | MNQ | $100.00 | Doc example | ✓ PASS |
| 5 | CL | $2,500.00 | Doc example | ✓ PASS |
| 6 | GC | $340.00 | Doc example | ✓ PASS |
| 7 | ZB | $93.75 | Doc example | ✓ PASS |
| 8 | ZN | $250.00 | Doc example | ✓ PASS |
| 9 | 6E | $87.50 | Doc example | ✓ PASS |
| 10 | ZC | $112.50 | Derived | ✓ PASS |

All 10 pass. Treasury fractional parsing confirmed via tests 7 and 8.
