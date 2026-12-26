import { test } from "node:test";
import assert from "node:assert/strict";
import { actualExample, benchmarkScenarios, calculateSurcharge, compareActualFuel, contractExample, roundMoney, settlementDifference } from "../lib/fuel-surcharge-calculator.ts";
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
test("hypothetical contract calculates per-mile and total FSC",()=>{
  const {result:r}=calculateSurcharge(contractExample);
  near(r.difference,2.7); near(r.rawRate,0.45); near(r.applicableRate,0.45); assert.equal(r.total,405);
});
test("full precision and selected rate rounding produce different totals",()=>{
  const i={...contractExample,benchmark:6.285,basePrice:1.5,contractMpg:6,contractMiles:1000};
  assert.equal(calculateSurcharge(i).result.total,797.5);
  assert.equal(calculateSurcharge({...i,rounding:"cent"}).result.total,800);
  assert.equal(calculateSurcharge({...i,rounding:"tenth-cent"}).result.total,798);
});
test("below-base floor and negative schedules, equality and signed rounding",()=>{
  const i={...contractExample,benchmark:1.2,basePrice:1.5};
  const floor=calculateSurcharge(i).result;
  assert.equal(floor.total,0); assert.equal(floor.floorApplied,true);
  assert.equal(calculateSurcharge({...i,belowBase:"signed"}).result.total,-45);
  assert.equal(calculateSurcharge({...i,benchmark:1.5}).result.total,0);
  assert.equal(roundMoney(-1.005),-1.01); assert.equal(roundMoney(1.005),1.01); assert.equal(roundMoney(-0.004),0);
});
test("invalid inputs are rejected without infinities or NaN",()=>{
  for(const input of [{contractMpg:0},{contractMpg:NaN},{benchmark:Infinity},{basePrice:-1},{contractMiles:0},{contractMiles:1000001},{rounding:"nonsense"},{belowBase:"bad"}]){
    const r=calculateSurcharge({...contractExample,...input}); assert.equal(r.result,null); assert.ok(r.error);
  }
});
test("actual estimate uses all miles and actual MPG; variance is not total expense",()=>{
  const {result:r}=compareActualFuel(actualExample,1.5,405);
  near(r.gallons,1000/7); near(r.fuelCost,1000/7*4.05); near(r.fuelCostPerMile,4.05/7);
  near(r.baseFuelCost,1000/7*1.5); near(r.fuelVariance,1000/7*(4.05-1.5)); near(r.surchargeLessVariance,405-r.fuelVariance);
});
test("actual analysis handles cheaper fuel, zero fuel price, and invalid trip assumptions",()=>{
  const r=compareActualFuel({netDiesel:1,actualMpg:5,allMiles:100},1.5,0).result;
  assert.equal(r.fuelVariance,-10); assert.equal(r.surchargeLessVariance,10);
  assert.equal(compareActualFuel({...actualExample,netDiesel:0},1.5,405).result.fuelCost,0);
  for(const fields of [{actualMpg:0},{allMiles:0},{netDiesel:NaN}]) assert.equal(compareActualFuel({...actualExample,...fields},1.5,405).result,null);
});
test("benchmark scenarios use the same calculation and omit impossible prices",()=>{
  const scenarios=benchmarkScenarios(contractExample);
  assert.equal(scenarios.length,5); assert.equal(scenarios[2].total,405);
  assert.deepEqual(scenarios.map(x=>x.total),[255,330,405,480,555]);
  const low=benchmarkScenarios({...contractExample,benchmark:0.3});
  assert.equal(low.length,3); assert.ok(low.every(x=>x.benchmark>=0));
});
test("settlement audit distinguishes blank, zero, matching, low and high payments",()=>{
  assert.equal(settlementDifference(405,null).result,null);
  assert.equal(settlementDifference(405,0).result,405);
  assert.equal(settlementDifference(405,405).result,0);
  assert.equal(settlementDifference(405,390).result,15);
  assert.equal(settlementDifference(405,410).result,-5);
  assert.equal(settlementDifference(-45,-45).result,0);
  assert.ok(settlementDifference(405,NaN).error);
});
