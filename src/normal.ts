// The standard normal distribution. Already built: use it for every p-value, so your numbers match
// everyone else's to the stated decimals. Don't change this file.

/** The two-sided 95% critical value of the standard normal distribution. */
export const Z_95 = 1.959963984540054;

/**
 * The error function, by Abramowitz and Stegun formula 7.1.26 (absolute error below 1.5e-7):
 * erf(x) = 1 - (a1 t + a2 t^2 + a3 t^3 + a4 t^4 + a5 t^5) e^(-x^2), with t = 1 / (1 + 0.3275911 x),
 * for x >= 0, and erf(-x) = -erf(x).
 */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const poly =
    t *
    (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  return sign * (1 - poly * Math.exp(-ax * ax));
}

/** P(Z <= z) for a standard normal Z: 0.5 * (1 + erf(z / sqrt(2))). */
export function normalCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}
