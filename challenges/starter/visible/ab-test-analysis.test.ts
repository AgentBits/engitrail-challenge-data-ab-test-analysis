import { expect, it } from "vitest";
import { analyse } from "../../../src/analyse";
import { conversionRate, twoProportionZTest } from "../../../src/ztest";

it("conversion rate is conversions over visitors", () => {
  expect(conversionRate({ visitors: 400, conversions: 30 })).toBe(0.075);
});

it("the z-test finds a 5-point lift on 1,000 visitors an arm", () => {
  const t = twoProportionZTest(
    { visitors: 1000, conversions: 200 },
    { visitors: 1000, conversions: 250 },
  );
  expect(t.z).toBeCloseTo(2.677398, 6);
  expect(t.pValue).toBeCloseTo(0.00742, 6);
});

it("a broken split stops the analysis", () => {
  const result = analyse({
    control: { visitors: 10000, conversions: 1000 },
    treatment: { visitors: 9500, conversions: 1100 },
  });
  expect(result.status).toBe("srm");
  expect(result).not.toHaveProperty("lift");
});
