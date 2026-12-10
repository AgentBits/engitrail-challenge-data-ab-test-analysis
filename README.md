# EngiTrail data challenge: Read an A/B test properly

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Intermediate**.
Interview type: **coding**.

## The problem

A subscription box company runs A/B tests on its checkout page every week. The growth team reads
the results from a dashboard that shows only "conversion up 12%!". Last quarter they shipped three
"winners" that did nothing. One of them came from a test where a bug sent far more visitors to the
control than the planned half, so the comparison was broken from the start.

Build a small analysis library that reads a test the way a careful analyst would: the conversion
rate of each arm, a two-proportion z-test, a 95% confidence interval for the lift, and a
sample-ratio-mismatch (SRM) check that **stops the analysis** when the split is broken.

| File             | What's in it                                                     |
| ---------------- | ---------------------------------------------------------------- |
| `src/normal.ts`  | Already built: `normalCdf`, `erf` and `Z_95`. Don't change it.   |
| `src/ztest.ts`   | Build `conversionRate`, `twoProportionZTest` and `liftInterval`. |
| `src/srm.ts`     | Build `srmCheck`.                                                |
| `src/analyse.ts` | Build `analyse`, which puts them together in the right order.    |

An **arm** is `{ visitors, conversions }`. The control is arm C, the treatment arm T. `n` is
visitors and `rate = conversions / n`.

### The normal distribution (already built)

`normalCdf(z)` is `0.5 × (1 + erf(z / √2))`, with `erf` by **Abramowitz and Stegun formula
7.1.26** (absolute error below 1.5 × 10⁻⁷). `Z_95` is `1.959963984540054`. Use these for every
p-value and interval, and your results match the tests to 6 decimal places.

### `conversionRate(arm)`

`conversions / visitors`. It throws `new Error("invalid arm")` unless `visitors` and `conversions`
are whole numbers with `0 ≤ conversions ≤ visitors`, and `new Error("no visitors")` when
`visitors` is 0. `twoProportionZTest` and `liftInterval` check their arms the same way.

### `twoProportionZTest(control, treatment)`: pooled standard error

| Step    | Formula                                                    |
| ------- | ---------------------------------------------------------- |
| Pooled  | `pooled = (conversionsC + conversionsT) / (nC + nT)`       |
| SE      | `se = √(pooled × (1 − pooled) × (1/nC + 1/nT))`            |
| z       | `z = (rateT − rateC) / se` (positive when T converts more) |
| p-value | `pValue = 2 × (1 − normalCdf(abs(z)))` (two-sided)         |

When `se` is 0 (no conversions at all, or every visitor converted in both arms) there's nothing to
test: return `{ z: 0, pValue: 1 }`.

### `liftInterval(control, treatment)`: unpooled standard error

`lift = rateT − rateC` (absolute, in rate units: 0.02 is two percentage points).
`se = √(rateC × (1 − rateC) / nC + rateT × (1 − rateT) / nT)`, and the 95% interval is
`low = lift − Z_95 × se`, `high = lift + Z_95 × se`. It returns `{ lift, low, high }`.

### `srmCheck(controlVisitors, treatmentVisitors, plannedControlShare = 0.5)`

A chi-square goodness-of-fit test of the visitor counts against the planned split, with **1 degree
of freedom**:

1. `expectedC = total × plannedControlShare`, `expectedT = total × (1 − plannedControlShare)`.
2. `chiSquare = (nC − expectedC)² / expectedC + (nT − expectedT)² / expectedT`.
3. With 1 degree of freedom, `pValue = 2 × (1 − normalCdf(√chiSquare))`.
4. `mismatch` is `pValue < 0.001` (`SRM_THRESHOLD`).

No visitors at all gives `{ chiSquare: 0, pValue: 1, mismatch: false }`. It throws
`new Error("invalid planned split")` unless `0 < plannedControlShare < 1`, and
`new Error("invalid arm")` unless both counts are whole numbers of 0 or more.

### `analyse({ control, treatment, plannedControlShare?, minVisitors? })`

In this order:

1. **Check the input.** Throw `new Error("invalid arm")` for an impossible arm (an arm with 0
   visitors and 0 conversions is allowed here), `new Error("invalid planned split")` as above, and
   `new Error("invalid minVisitors")` unless `minVisitors` (default **100**) is a whole number of 1 or
   more.
2. **SRM first.** On a mismatch, return `{ status: "srm", srm }` and nothing else: no rates, no lift.
3. **Minimum sample.** If either arm has fewer than `minVisitors` visitors, return
   `{ status: "too-small", srm, minVisitors }`. Exactly `minVisitors` is enough.
4. **The report.** `{ status: "ok", srm, controlRate, treatmentRate, z, pValue, lift, low, high,
significant }`, where `significant` is `pValue < 0.05`.

## Constraints

- Change only `src/ztest.ts`, `src/srm.ts` and `src/analyse.ts`, and keep the names and types of
  their exports. Don't change `src/normal.ts`.
- Plain TypeScript only: no statistics package or other dependency.
- Use exactly the formulas above (pooled for the test, unpooled for the interval, `normalCdf` for
  every p-value), so two analysts always get the same numbers.
- A broken split never reports a lift, a rate or an effect p-value.

## Done means

- Conversion rates are right, and impossible arms throw the stated errors.
- The z-test and its two-sided p-value match the formulas to 6 decimals, including zero conversions
  and equal arms.
- The lift interval uses the unpooled standard error and `Z_95`.
- The SRM check flags p below 0.001 against the planned split and stops the analysis; an arm under
  the minimum sample gives `"too-small"`.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the functions
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
