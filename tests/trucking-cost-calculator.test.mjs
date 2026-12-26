import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateTruckingCost, exampleInputs, roundRateUp } from "../lib/trucking-cost-calculator.ts";

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, String(actual) + " != " + String(expected));

test("illustrative scenario includes empty miles, fixed costs, mileage costs, fees, and target margin", () => {
  const { result } = calculateTruckingCost(exampleInputs);
  assert.ok(result);
  near(result.totalMiles, 10000);
  near(result.deadheadPercent, 15);
  near(result.fixedCost, 9100);
  near(result.fuelCost, 10000 / 7 * 4);
  near(result.maintenanceCost, 2500);
  near(result.otherMileageCost, 1200);
  const cost = 9100 + (10000 / 7 * 4) + 2500 + 1200;
  near(result.totalCost, cost);
  near(result.costPerMile, cost / 10000);
  near(result.breakEvenRate, cost / 0.98 / 8500);
  near(result.targetRate, cost / 0.88 / 8500);
  near(result.projection.revenue, 21250);
  near(result.projection.revenueFees, 425);
  near(result.projection.surplus, 21250 - 425 - cost);
});

test("break-even and margin formulas are derived from gross revenue", () => {
  const { result } = calculateTruckingCost({ ...exampleInputs, feePercent: 5, marginPercent: 15, plannedRate: null });
  const revenue = result.targetRate * exampleInputs.loadedMiles;
  near((revenue * 0.95 - result.totalCost) / revenue, 0.15);
  near(result.breakEvenRevenue * 0.95 - result.totalCost, 0);
  assert.equal(result.projection, null);
});

test("zero empty miles and zero fees yield same all-mile and loaded-mile break-even", () => {
  const { result } = calculateTruckingCost({ ...exampleInputs, emptyMiles: 0, feePercent: 0, marginPercent: 0 });
  near(result.costPerMile, result.breakEvenRate);
  near(result.targetRate, result.breakEvenRate);
});

test("invalid values, zero denominators and impossible margin are rejected", () => {
  for (const values of [
    { loadedMiles: 0 }, { mpg: 0 }, { emptyMiles: -1 }, { insurance: NaN },
    { dieselPrice: Infinity }, { feePercent: 50, marginPercent: 50 },
    { feePercent: 100 }, { plannedRate: -1 }, { loadedMiles: Number.MAX_VALUE, emptyMiles: Number.MAX_VALUE },
  ]) {
    const out = calculateTruckingCost({ ...exampleInputs, ...values });
    assert.equal(out.result, null);
    assert.ok(out.error);
  }
});

test("zero rate is a real loss, while no planned rate omits projection", () => {
  const out = calculateTruckingCost({ ...exampleInputs, plannedRate: 0 });
  assert.equal(out.result.projection.margin, null);
  near(out.result.projection.surplus, -out.result.totalCost);
  assert.equal(calculateTruckingCost({ ...exampleInputs, plannedRate: null }).result.projection, null);
});

test("minimum rates are rounded upward without over-rounding exact cents", () => {
  near(roundRateUp(2.2222), 2.23);
  near(roundRateUp(2.4), 2.4);
  assert.equal(roundRateUp(0), 0);
  near(roundRateUp(0.00000000001), 0.01);
});
