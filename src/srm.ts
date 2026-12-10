// The sample-ratio-mismatch check: did the visitors split the way the test planned?

import { normalCdf } from "./normal";

/** The result of the sample-ratio-mismatch check. */
export interface SrmResult {
  chiSquare: number;
  pValue: number;
  mismatch: boolean; // true when pValue < SRM_THRESHOLD
}

/** A split this unlikely (p below 0.001) means the test is broken. */
export const SRM_THRESHOLD = 0.001;

/**
 * Build me. A chi-square goodness-of-fit test of the visitor counts against the planned split,
 * with 1 degree of freedom.
 *
 * Hints:
 * - expected control = total * plannedControlShare; expected treatment = total * (1 - share).
 * - chiSquare = sum over both arms of (observed - expected)^2 / expected.
 * - With 1 degree of freedom, pValue = 2 * (1 - normalCdf(sqrt(chiSquare))).
 * - No visitors at all: { chiSquare: 0, pValue: 1, mismatch: false }.
 * - Throws new Error("invalid planned split") unless 0 < plannedControlShare < 1, and
 *   new Error("invalid arm") unless both counts are whole numbers of 0 or more.
 */
export function srmCheck(
  controlVisitors: number,
  treatmentVisitors: number,
  plannedControlShare = 0.5,
): SrmResult {
  throw new Error("srmCheck isn't built yet");
}
