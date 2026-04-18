// calcEngine.ts
// Implements the exact formulas from futures_tick_value_reference.md.
// Zero network calls. All inputs are local contract constants + user inputs.
// Sub-100ms guaranteed (pure arithmetic).

import { ContractSpec } from '../data/contracts';
import { parseTick } from './tickParser';

export type CalcInputs = {
  entry: number;
  stop: number;
  contracts: number;
  target?: number; // optional take-profit price
};

export type CalcOutputs = {
  pointRisk: number;
  tickRisk: number;
  dollarRiskPerContract: number;
  totalDollarRisk: number;
  dollarPerTickAllContracts: number;
  dollarPerPointAllContracts: number | null;
  // Target outputs (only when target provided)
  takeProfitDollars: number | null;
  takeProfitTicks: number | null;
  takeProfitPoints: number | null;
  rMultiple: number | null;
  // Meta
  valid: boolean;
  error?: string;
};

/**
 * Compute all risk outputs for a given contract and user inputs.
 * Formulas match futures_tick_value_reference.md exactly.
 */
export function calculate(spec: ContractSpec, inputs: CalcInputs): CalcOutputs {
  const { entry, stop, contracts: numContracts, target } = inputs;

  // ── Input validation ────────────────────────────────────────────────────
  if (isNaN(entry) || isNaN(stop) || isNaN(numContracts)) {
    return invalid('Entry, stop, and contracts are required.');
  }
  if (numContracts <= 0) {
    return invalid('Contracts must be greater than zero.');
  }
  if (entry === stop) {
    return invalid('Entry and stop cannot be the same price.');
  }

  const tickSizeDecimal = parseTick(spec.tickSize);
  if (tickSizeDecimal <= 0) {
    return invalid('Invalid tick size for this contract.');
  }

  // ── Core formulas (from reference doc) ─────────────────────────────────
  const pointRisk = Math.abs(entry - stop);
  const tickRisk = pointRisk / tickSizeDecimal;
  const dollarRiskPerContract = tickRisk * spec.tickValue;
  const totalDollarRisk = dollarRiskPerContract * numContracts;

  const dollarPerTickAllContracts = spec.tickValue * numContracts;
  const dollarPerPointAllContracts =
    spec.pointValue !== null ? spec.pointValue * numContracts : null;

  // ── Target / take-profit (optional) ────────────────────────────────────
  let takeProfitDollars: number | null = null;
  let takeProfitTicks: number | null = null;
  let takeProfitPoints: number | null = null;
  let rMultiple: number | null = null;

  if (target !== undefined && !isNaN(target) && target !== entry) {
    const targetPoints = Math.abs(target - entry);
    const targetTicks = targetPoints / tickSizeDecimal;
    takeProfitTicks = targetTicks;
    takeProfitPoints = targetPoints;
    takeProfitDollars = targetTicks * spec.tickValue * numContracts;
    rMultiple =
      totalDollarRisk > 0 ? round(takeProfitDollars / totalDollarRisk, 2) : null;
  }

  return {
    pointRisk: round(pointRisk, 4),
    tickRisk: round(tickRisk, 2),
    dollarRiskPerContract: round(dollarRiskPerContract, 2),
    totalDollarRisk: round(totalDollarRisk, 2),
    dollarPerTickAllContracts: round(dollarPerTickAllContracts, 2),
    dollarPerPointAllContracts:
      dollarPerPointAllContracts !== null
        ? round(dollarPerPointAllContracts, 2)
        : null,
    takeProfitDollars: takeProfitDollars !== null ? round(takeProfitDollars, 2) : null,
    takeProfitTicks: takeProfitTicks !== null ? round(takeProfitTicks, 2) : null,
    takeProfitPoints: takeProfitPoints !== null ? round(takeProfitPoints, 4) : null,
    rMultiple,
    valid: true,
  };
}

function invalid(error: string): CalcOutputs {
  return {
    pointRisk: 0,
    tickRisk: 0,
    dollarRiskPerContract: 0,
    totalDollarRisk: 0,
    dollarPerTickAllContracts: 0,
    dollarPerPointAllContracts: null,
    takeProfitDollars: null,
    takeProfitTicks: null,
    takeProfitPoints: null,
    rMultiple: null,
    valid: false,
    error,
  };
}

function round(n: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(n * factor) / factor;
}

/** Format a dollar value for display. */
export function fmtDollar(n: number): string {
  return n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Format a number with up to 4 decimal places, stripping trailing zeros. */
export function fmtNum(n: number, maxDecimals = 4): string {
  return parseFloat(n.toFixed(maxDecimals)).toString();
}
