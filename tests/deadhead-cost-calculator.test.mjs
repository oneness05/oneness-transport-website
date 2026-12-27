import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDeadhead, compareDeadhead, deadheadScenarios, deadheadExample, alternateExample, roundRequiredRevenue } from '../lib/deadhead-cost-calculator.ts';
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} != ${expected}`);

test('illustrative trip: combines pickup and reposition, separate mpg, fees and fixed expenses', () => {
 const r=calculateDeadhead(deadheadExample).result;
 assert.equal(r.emptyMiles,200);assert.equal(r.totalMiles,1000);close(r.emptyPercent,20);
 close(r.emptyFuel,100);close(r.emptyNonFuel,70);close(r.emptyMileageCost,170);close(r.emptyCostPerMile,.85);
 close(r.pickupCost,68);close(r.repositionCost,102);close(r.loadedMileageCost,760);
 close(r.operatingCosts,1330);close(r.revenueFees,40);close(r.totalCosts,1370);close(r.profit,630);
 close(r.grossRateLoaded,2.5);close(r.grossRateAll,2);close(r.profitWithoutEmptyMiles,800);
 close(r.extraRevenueForEmptyMiles,170/.98);close(r.breakEvenRevenue,1330/.98);
 assert.equal(roundRequiredRevenue(r.breakEvenRevenue),1357.15);
 assert.equal(roundRequiredRevenue(r.breakEvenLoadedRate),1.70);
});
test('zero empty miles; fixed costs stay allocated to trip', () => {
 const r=calculateDeadhead({...deadheadExample,pickupMiles:0,repositionMiles:0}).result;
 close(r.emptyMileageCost,0);close(r.emptyPercent,0);close(r.profit,800);close(r.profitWithoutEmptyMiles,800);
});
test('empty-only move and no mileage never divide by zero', () => {
 const r=calculateDeadhead({...deadheadExample,loadedMiles:0,grossRevenue:0}).result;
 assert.equal(r.emptyPercent,100);assert.equal(r.grossRateLoaded,null);assert.equal(r.breakEvenLoadedRate,null);assert.equal(r.profitMargin,null);
 close(r.profit,-570);
 const z=calculateDeadhead({...deadheadExample,pickupMiles:0,repositionMiles:0,loadedMiles:0,grossRevenue:0}).result;
 assert.equal(z.emptyPercent,null);assert.equal(z.grossRateAll,null);close(z.profit,-400);
});
test('alternative accounts for lower quote and fee effects; break-even match is rounded up', () => {
 const r=compareDeadhead(deadheadExample,alternateExample.emptyMiles,alternateExample.grossRevenue).result;
 close(r.alternative.emptyMileageCost,85);close(r.mileageCostSavings,85);close(r.profitDifference,6.6);
 close(r.minimumMatchingRevenue,(630+1245)/.98);
 const gross=roundRequiredRevenue(r.minimumMatchingRevenue);
 assert.ok(compareDeadhead(deadheadExample,100,gross).result.profitDifference>=-1e-8);
});
test('comparison holds fixed and other trip costs and loaded miles constant', () => {
 const r=compareDeadhead(deadheadExample,200,2000).result;
 close(r.profitDifference,0);close(r.mileageCostSavings,0);
 close(r.alternative.operatingCosts,1330);
});
test('comparison clamps minimum gross to zero when original suffers a large modeled loss', () => {
 const r=compareDeadhead({...deadheadExample,grossRevenue:0,pickupMiles:10000},0,0).result;
 assert.equal(r.minimumMatchingRevenue,0);assert.ok(r.profitDifference>0);
});
test('scenarios include zero and actual, uniquely sorted; profit changes by mileage cost', () => {
 const s=deadheadScenarios(deadheadExample);assert.deepEqual(s.map(s=>s.emptyMiles),[0,100,150,200,250,300]);
 assert.equal(s.filter(s=>s.current).length,1);
 close(s[0].profit,800);close(s.at(-1).profit,545);close(s[3].cost,170);
 const z=deadheadScenarios({...deadheadExample,pickupMiles:0,repositionMiles:0});
 assert.equal(z.filter(s=>s.current).length,1);assert.equal(z.filter(s=>s.emptyMiles===0).length,1);
});
test('invalid negative, nonfinite, blank and boundary inputs are rejected', () => {
 for(const edit of [{pickupMiles:-1},{loadedMiles:NaN},{repositionMiles:Infinity},{grossRevenue:-1},{dieselPrice:1001},{emptyMpg:0},{loadedMpg:.09},{nonFuelPerMile:-1},{fixedTripCosts:-1},{otherTripCosts:-1},{feePercent:100}]) assert.equal(calculateDeadhead({...deadheadExample,...edit}).result,null);
 assert.equal(compareDeadhead(deadheadExample,-1,2000).result,null);
 assert.equal(compareDeadhead(deadheadExample,100,-1).result,null);
});
test('zero diesel, zero mileage costs, zero fee and exact-cent minimum', () => {
 const r=calculateDeadhead({...deadheadExample,dieselPrice:0,nonFuelPerMile:0,feePercent:0}).result;
 close(r.emptyMileageCost,0);close(r.profit,1600);close(r.breakEvenRevenue,400);
 assert.equal(roundRequiredRevenue(1.70),1.70);assert.equal(roundRequiredRevenue(1.701),1.71);
});
