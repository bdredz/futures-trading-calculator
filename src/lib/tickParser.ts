// tickParser.ts
// Parses Treasury fractional tick notation into decimal equivalents.
// Used by calcEngine.ts to normalize tickSize before computation.
// All math per futures_tick_value_reference.md Treasury parsing notes.

const FRACTION_MAP: Record<string, number> = {
  '1/32': 0.03125,
  '1/64': 0.015625,
  '1/128': 0.0078125,
};

/**
 * Convert a tickSize value (number or string fraction) to a decimal number.
 * For numeric tickSizes, returns the value unchanged.
 * For string fractions ("1/32", "1/64", "1/128"), returns the decimal equivalent.
 */
export function parseTick(tickSize: number | string): number {
  if (typeof tickSize === 'number') return tickSize;
  if (FRACTION_MAP[tickSize] !== undefined) return FRACTION_MAP[tickSize];
  // Fallback: evaluate "a/b" literally
  const parts = tickSize.split('/');
  if (parts.length === 2) {
    const num = parseFloat(parts[0]);
    const den = parseFloat(parts[1]);
    if (!isNaN(num) && !isNaN(den) && den !== 0) return num / den;
  }
  throw new Error(`Unknown tick format: "${tickSize}"`);
}

/**
 * Format a tickSize for display in the UI.
 * Numbers with many decimal places get formatted cleanly; fractions shown as-is.
 */
export function formatTickSize(tickSize: number | string): string {
  if (typeof tickSize === 'string') return tickSize;
  // Show up to 7 decimal places, strip trailing zeros
  return parseFloat(tickSize.toFixed(7)).toString();
}

/**
 * Returns the human-readable fraction label for Treasury products.
 */
export function tickFractionLabel(tickSize: number | string): string {
  if (typeof tickSize === 'string') return tickSize;
  return formatTickSize(tickSize);
}
