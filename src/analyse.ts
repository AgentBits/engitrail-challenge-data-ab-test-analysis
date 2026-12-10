// The whole analysis: check the split first, then the sample size, and only then report a lift.

import { srmCheck, type SrmResult } from "./srm";
import { conversionRate, liftInterval, twoProportionZTest, type Arm } from "./ztest";

export interface AnalysisInput {
  control: Arm;
  treatment: Arm;
  /** The share of visitors meant to see the control. Default 0.5. */
  plannedControlShare?: number;
  /** Each arm needs at least this many visitors. Default 100. */
  minVisitors?: number;
}

/** The split is broken: no rates, no lift, no p-value for the effect. */
export interface SrmStop {
  status: "srm";
  srm: SrmResult;
}

/** The split is fine, but an arm has fewer than minVisitors visitors. */
export interface TooSmall {
  status: "too-small";
  srm: SrmResult;
  minVisitors: number;
}

/** A full report. */
export interface Report {
  status: "ok";
  srm: SrmResult;
  controlRate: number;
  treatmentRate: number;
  z: number;
  pValue: number;
  lift: number;
  low: number;
  high: number;
  significant: boolean; // pValue < 0.05
}

export type Analysis = SrmStop | TooSmall | Report;

/** The default minimum number of visitors in each arm. */
export const MIN_VISITORS = 100;

/**
 * Build me. Reads one A/B test, in this order:
 * 1. Throw new Error("invalid arm") for an arm that isn't valid (see conversionRate), and
 *    new Error("invalid minVisitors") unless minVisitors is a whole number of 1 or more.
 * 2. Run srmCheck. On a mismatch, stop: { status: "srm", srm }.
 * 3. If either arm has fewer than minVisitors visitors: { status: "too-small", srm, minVisitors }.
 * 4. Otherwise the full report.
 */
export function analyse(input: AnalysisInput): Analysis {
  throw new Error("analyse isn't built yet");
}
