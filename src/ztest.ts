// Conversion rates, the two-proportion z-test and the confidence interval for the lift.
// The README gives every formula. Use normalCdf and Z_95 from ./normal.

import { normalCdf, Z_95 } from "./normal";

/** One arm of the test: how many visitors saw it, and how many of them converted. */
export interface Arm {
  visitors: number;
  conversions: number;
}

/** The result of the two-proportion z-test. */
export interface ZTest {
  z: number; // positive when the treatment converts better
  pValue: number; // two-sided
}

/** The absolute lift (treatment rate minus control rate) and its 95% confidence interval. */
export interface LiftInterval {
  lift: number;
  low: number;
  high: number;
}

/**
 * Build me. conversions / visitors.
 *
 * Throws new Error("invalid arm") unless visitors and conversions are whole numbers with
 * 0 <= conversions <= visitors, and new Error("no visitors") when visitors is 0.
 */
export function conversionRate(arm: Arm): number {
  throw new Error("conversionRate isn't built yet");
}

/**
 * Build me. The two-proportion z-test with a pooled standard error.
 *
 * Hints:
 * - pooled = (all conversions) / (all visitors); se = sqrt(pooled * (1 - pooled) * (1/nC + 1/nT)).
 * - z = (rateT - rateC) / se; pValue = 2 * (1 - normalCdf(|z|)).
 * - When se is 0 (no conversions at all, or everyone converted), return { z: 0, pValue: 1 }.
 */
export function twoProportionZTest(control: Arm, treatment: Arm): ZTest {
  throw new Error("twoProportionZTest isn't built yet");
}

/**
 * Build me. The 95% confidence interval for rateT - rateC, with an unpooled standard error.
 *
 * Hint: se = sqrt(rateC * (1 - rateC) / nC + rateT * (1 - rateT) / nT); the interval is
 * lift - Z_95 * se to lift + Z_95 * se.
 */
export function liftInterval(control: Arm, treatment: Arm): LiftInterval {
  throw new Error("liftInterval isn't built yet");
}
