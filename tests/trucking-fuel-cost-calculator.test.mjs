import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFuel, compareFuel, fuelPriceScenarios, fuelExample, fuelComparisonExample } from '../lib/trucking-fuel-cost-calculator.ts';
const close = (a,b) => assert.ok(Math.abs(a-b)<1e-8, a+' != '+b);
test('default trip includes all mileage, idle diesel, discounts, DEF and fees', () => {
 const r=calculateFuel(fuelExample).result;
 assert.equal(r.totalMiles,1000);close(r.loadedGallons,800/7);close(r.emptyGallons,25);close(r.idleGallons,4);
 close(r.totalGallons,800/7+29);close(r.netPrice,4.2);close(r.dieselCost,601.8);
 close(r.defGallons,r.totalGallons*.03);close(r.defCost,r.defGallons*4);
 close(r.totalCost,601.8+r.defCost+3);close(r.totalCostPerMile,r.totalCost/1000);
 close(r.loadedFuelCost+r.emptyFuelCost+r.idleFuelCost,r.dieselCost);
 close(r.retailDieselCost-r.dieselCost,r.discountSavings);close(r.extraCostPerTenCents,r.totalGallons*.1);
 close(r.drivingMpg,1000/(800/7+25));close(r.overallMpg,1000/r.totalGallons);
});
test('comparison uses net prices and MPG, with fixed trip distance, idle, DEF price and fees',()=>{
 const a=fuelComparisonExample;const r=compareFuel(fuelExample,a.netPrice,a.loadedMpg,a.emptyMpg,a.tripsPerMonth).result;
 const current=calculateFuel(fuelExample).result;
 close(r.alternative.totalGallons,800/7.5+200/8.5+4);
 close(r.alternative.totalCost,r.alternative.totalGallons*(4+.03*4)+3);
 close(r.savings,current.totalCost-r.alternative.totalCost);close(r.monthlySavings,r.savings*8);
 close(r.monthlyCurrent-r.monthlyAlternative,r.monthlySavings);close(r.gallonsSaved,current.totalGallons-r.alternative.totalGallons);
});
test('higher price and lower MPG produce additional cost; same inputs give no savings',()=>{
 const r=compareFuel(fuelExample,5,6,7,2).result;assert.ok(r.savings<0);assert.ok(r.gallonsSaved<0);
 const zero=compareFuel(fuelExample,4.2,7,8,2).result;close(zero.savings,0);close(zero.gallonsSaved,0);
});
test('empty-only and idle-only trips have well-defined costs, but undefined unavailable mileage ratios',()=>{
 const e=calculateFuel({...fuelExample,loadedMiles:0}).result;assert.equal(e.totalCostPerLoadedMile,null);close(e.totalGallons,29);
 const idle=calculateFuel({...fuelExample,loadedMiles:0,emptyMiles:0}).result;
 close(idle.totalGallons,4);assert.equal(idle.drivingMpg,null);assert.equal(idle.overallMpg,null);assert.equal(idle.totalCostPerMile,null);assert.equal(idle.fuelCostPerMile,null);
});
test('zero driving and idle creates no consumption, fees remain',()=>{
 const z=calculateFuel({...fuelExample,loadedMiles:0,emptyMiles:0,idleHours:0}).result;
 close(z.totalGallons,0);close(z.defGallons,0);close(z.totalCost,3);assert.equal(z.totalCostPerMile,null);
});
test('no discount, no DEF and no idle are supported, including zero diesel price',()=>{
 const r=calculateFuel({...fuelExample,pumpPrice:0,discount:0,defPercent:0,idleHours:0,fuelFees:0}).result;
 close(r.totalCost,0);close(r.totalGallons,800/7+25);close(r.discountSavings,0);
});
test('discount cannot exceed actual pump price but can equal it',()=>{
 assert.equal(calculateFuel({...fuelExample,discount:5}).result,null);
 const r=calculateFuel({...fuelExample,discount:4.5}).result;close(r.dieselCost,0);close(r.totalCost,r.defCost+3);
});
test('invalid, blank, negative and non-finite inputs do not generate results',()=>{
 for(const patch of [{loadedMiles:NaN},{emptyMiles:-1},{loadedMpg:0},{emptyMpg:Infinity},{idleHours:-1},{idleGallonsPerHour:101},{pumpPrice:-1},{discount:-.1},{defPercent:101},{defPrice:-1},{fuelFees:-1}])
 assert.equal(calculateFuel({...fuelExample,...patch}).result,null);
 assert.equal(compareFuel(fuelExample,-1,7,8,5).result,null);assert.equal(compareFuel(fuelExample,4,0,8,5).result,null);assert.equal(compareFuel(fuelExample,4,7,8,NaN).result,null);
 assert.deepEqual(fuelPriceScenarios({...fuelExample,loadedMpg:0}),[]);
});
test('diesel scenarios change only diesel price; DEF and fees remain unchanged',()=>{
 const r=calculateFuel(fuelExample).result;const s=fuelPriceScenarios(fuelExample);
 assert.equal(s.length,5);assert.equal(s.filter(x=>x.current).length,1);
 close(s[2].totalCost,r.totalCost);close(s[4].totalCost-s[0].totalCost,r.totalGallons);
 const boundary=fuelPriceScenarios({...fuelExample,pumpPrice:0,discount:0});
 assert.equal(boundary.length,3);assert.equal(boundary[0].price,0);assert.equal(boundary.filter(x=>x.current).length,1);
});
test('zero trips per month gives zero projection without changing per-trip savings',()=>{
 const r=compareFuel(fuelExample,4,7.5,8.5,0).result;assert.ok(r.savings>0);close(r.monthlySavings,0);
});

import { calculateQuickFuel, convertQuickFuelValue, quickFuelExample } from '../lib/trucking-fuel-cost-calculator.ts';
test('quick fuel uses distance, MPG and price, with optional round trip',()=>{
 const r=calculateQuickFuel(quickFuelExample).result;
 close(r.totalDistance,300);close(r.fuelVolume,12);close(r.fuelCost,42);close(r.costPerDistance,.14);
 const round=calculateQuickFuel({...quickFuelExample,roundTrip:true}).result;
 close(round.totalDistance,600);close(round.fuelVolume,24);close(round.fuelCost,84);close(round.costPerDistance,.14);
});
test('metric calculates liters per 100 km and dollars per liter',()=>{
 const r=calculateQuickFuel({distance:500,efficiency:8,price:1.2,roundTrip:false,units:'metric'}).result;
 close(r.fuelVolume,40);close(r.fuelCost,48);close(r.costPerDistance,.096);
});
test('switching US and metric preserves the physical estimate and is reversible',()=>{
 const us=quickFuelExample;
 const metric={...us,units:'metric'};
 for(const field of ['distance','efficiency','price']){
  metric[field]=convertQuickFuelValue(us[field],field,'us','metric');
  close(convertQuickFuelValue(metric[field],field,'metric','us'),us[field]);
 }
 const r=calculateQuickFuel(metric).result;
 close(r.fuelVolume,12*3.785411784);close(r.fuelCost,42);
 close(r.totalDistance,300*1.609344);
});
test('zero distance and zero price produce valid consumption and no invalid ratio',()=>{
 const r=calculateQuickFuel({...quickFuelExample,distance:0}).result;
 close(r.fuelVolume,0);close(r.fuelCost,0);assert.equal(r.costPerDistance,null);
 const free=calculateQuickFuel({...quickFuelExample,price:0}).result;
 close(free.fuelVolume,12);close(free.fuelCost,0);close(free.costPerDistance,0);
});
test('invalid, blank, negative, non-finite or zero efficiency is rejected',()=>{
 for(const patch of [{distance:NaN},{distance:-1},{efficiency:0},{efficiency:Infinity},{price:NaN},{price:-1},{units:'wrong'}]){
  assert.equal(calculateQuickFuel({...quickFuelExample,...patch}).result,null);
 }
});
