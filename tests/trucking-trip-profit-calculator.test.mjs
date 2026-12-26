import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateTripProfit, tripExample, roundMinimum } from "../lib/trucking-trip-profit-calculator.ts";
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} != ${b}`);

test("illustrative trip includes fuel, deadhead, fees, compensation and overhead", () => {
  const { result: r } = calculateTripProfit(tripExample);
  assert.ok(r);
  near(r.totalMiles, 1000);
  near(r.deadheadPercent, 10);
  near(r.revenue, 2600);
  near(r.gallons, 1000 / 7);
  near(r.fuel, 1000 / 7 * 4);
  near(r.maintenance, 250);
  near(r.otherMileage, 80);
  near(r.overhead, 300);
  near(r.driverPay, 625);
  near(r.directCosts, 105);
  const costs = 1000 / 7 * 4 + 250 + 80 + 300 + 625 + 105;
  near(r.operatingCosts, costs);
  near(r.fees, 52);
  near(r.profit, 2600 - 52 - costs);
  near(r.profitMargin, r.profit / 2600 * 100);
  near(r.profitPerDay, r.profit / 2.5);
  near(r.revenuePerLoadedMile, 2600 / 900);
  near(r.revenuePerTotalMile, 2.6);
});
test("break-even covers all expenses and target gross margin is achieved", () => {
  const { result: r } = calculateTripProfit(tripExample);
  near(r.breakEvenRevenue * 0.98, r.operatingCosts);
  near((r.targetRevenue * 0.98 - r.operatingCosts) / r.targetRevenue, 0.15);
  near(r.targetRate, r.targetRevenue / 900);
  near(r.targetLinehaul, r.targetRevenue - 400);
});
test("lost revenue produces a loss and zero revenue gives undefined margin", () => {
  const { result: r } = calculateTripProfit({ ...tripExample, linehaul: 0, fuelSurcharge: 0, accessorials: 0 });
  near(r.profit, -r.operatingCosts);
  assert.equal(r.profitMargin, null);
  assert.equal(r.fees, 0);
});
test("deadhead changes costs and all-mile rate but not loaded-mile rate", () => {
  const { result: a } = calculateTripProfit({ ...tripExample, emptyMiles: 0 });
  const { result: b } = calculateTripProfit(tripExample);
  assert.ok(b.profit < a.profit);
  near(a.revenuePerLoadedMile, b.revenuePerLoadedMile);
  assert.ok(b.revenuePerTotalMile < a.revenuePerTotalMile);
});
test("all-in freight quote is equivalent to split revenue", () => {
  const { result: a } = calculateTripProfit(tripExample);
  const { result: b } = calculateTripProfit({ ...tripExample, linehaul: 2600, fuelSurcharge: 0, accessorials: 0 });
  near(a.profit, b.profit);
  near(a.targetRevenue, b.targetRevenue);
});
test("target linehaul never turns negative if other revenue covers the target", () => {
  const { result: r } = calculateTripProfit({ ...tripExample, fuelSurcharge: 5000 });
  assert.equal(r.targetLinehaul, 0);
});
test("zero cost categories, fee, margin and empty miles are allowed", () => {
  const { result: r } = calculateTripProfit({ ...tripExample, emptyMiles: 0, dieselPrice: 0, feePercent: 0, marginPercent: 0, maintenancePerMile: 0, otherPerMile: 0, tolls: 0, otherTripCosts: 0, overheadPerDay: 0, driverPayPerDay: 0 });
  assert.equal(r.totalExpenses, 0);
  assert.equal(r.profitMargin, 100);
  assert.equal(r.targetRate, 0);
});
test("reject invalid denominators, negative, non-finite and impossible margin", () => {
  for (const v of [{ loadedMiles: 0 }, { tripDays: 0 }, { mpg: 0 }, { emptyMiles: -1 }, { dieselPrice: NaN }, { linehaul: Infinity }, { feePercent: 85, marginPercent: 15 }, { feePercent: 100 }, { overheadPerDay: 1e20 }]) {
    const o = calculateTripProfit({ ...tripExample, ...v });
    assert.equal(o.result, null);
    assert.ok(o.error);
  }
});
test("minimum cent rounding is safe without rounding exact cents upward", () => {
  near(roundMinimum(2.2222), 2.23);
  near(roundMinimum(2.40), 2.4);
  near(roundMinimum(0), 0);
  near(roundMinimum(0.0001), 0.01);
});
