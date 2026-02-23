/**
 * Calculates the total value of a list of line items.
 *
 * @param {Array<{qty?: number, price?: number}>} items - Line items to sum.
 * @returns {number} Sum of `qty * price` for each item; missing fields treated as 0.
 */
export function calc(items) {
  return items.reduce((a, x) => a + (x.qty || 0) * (x.price || 0), 0);
}

/**
 * Formats a number as a GBP currency string.
 *
 * @param {*} n - Value to format; coerced to a number internally.
 * @returns {string} GBP string (e.g. `"£12.50"`), or `"—"` if `n` is not finite.
 */
export function fmtGBP(n) {
  const v = Number(n);
  return Number.isFinite(v) ? '£' + v.toFixed(2) : '—';
}
