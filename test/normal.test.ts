import { expect, it } from "vitest";
import { erf, normalCdf, Z_95 } from "../src/normal";

it("normalCdf matches standard normal tables to 6 decimals", () => {
  expect(normalCdf(0)).toBeCloseTo(0.5, 6);
  expect(normalCdf(1)).toBeCloseTo(0.841345, 6);
  expect(normalCdf(-1.5)).toBeCloseTo(0.066807, 6);
  expect(normalCdf(Z_95)).toBeCloseTo(0.975, 6);
  expect(erf(0.5) + erf(-0.5)).toBeCloseTo(0, 12);
});
