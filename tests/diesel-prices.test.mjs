import test from 'node:test';
import assert from 'node:assert/strict';
import {snapshot,states,regionKeys,regionNames,parseDieselFeed,chooseDieselData,priceBand,surcharge,previousWeek} from '../lib/diesel-prices.ts';
const names=['US','East Coast','New England','Central Atlantic','Lower Atlantic','Midwest','Gulf Coast','Rocky Mountains','West Coast','West Coast exc California','California'];
const rows=(date,prices)=>regionKeys.map((key,i)=>({date:date+'T00:00:00.000',region:names[i],diesel_price:String(prices[key])}));
test('verified 52 weekly observations and latest values',()=>{
 assert.equal(snapshot.length,52);
 const last=snapshot.at(-1); assert.equal(last.date,'2026-12-21');assert.equal(last.prices.us,4.786);assert.equal(last.prices.gulf,4.438);assert.equal(last.prices.ca,6.293);
 assert.equal(previousWeek(snapshot,last).prices.us,5.015);
 for(const w of snapshot)assert.ok(regionKeys.every(k=>Number.isFinite(w.prices[k])&&w.prices[k]>0));
});
test('all 50 states plus DC, unique positions, matched official reporting areas',()=>{
 assert.equal(states.length,51);assert.equal(new Set(states.map(s=>s.code)).size,51);assert.equal(new Set(states.map(s=>s.x+','+s.y)).size,51);
 const expected={ne:'CT ME MA NH RI VT',central:'DE DC MD NJ NY PA',lower:'FL GA NC SC VA WV',midwest:'IL IN IA KS KY MI MN MO NE ND OH OK SD TN WI',gulf:'AL AR LA MS NM TX',rocky:'CO ID MT UT WY',westEx:'AZ NV OR WA',ca:'CA'};
 for(const [r,codes] of Object.entries(expected)) assert.deepEqual(states.filter(s=>s.region===r).map(s=>s.code).sort(),codes.split(' ').sort());
 assert.deepEqual(states.filter(s=>s.region===null).map(s=>s.code).sort(),['AK','HI']);
});
test('feed parser does not accept partial, invalid or conflicting weeks',()=>{
 const prices=snapshot.at(-1).prices;const r=rows('2026-12-28',prices);
 assert.equal(parseDieselFeed(r).length,1);assert.deepEqual(parseDieselFeed(r)[0].prices,prices);
 assert.equal(parseDieselFeed(r.slice(1)).length,0);assert.equal(parseDieselFeed([...r,{...r[0],diesel_price:'9.28'}]).length,0);
 assert.equal(parseDieselFeed([{...r[0],date:'bad'},...r.slice(1)]).length,0);
 assert.equal(parseDieselFeed([{...r[0],diesel_price:''},...r.slice(1)]).length,0);
 assert.equal(parseDieselFeed(null).length,0);
});
test('feed newer observation updates rolling 52 week history; stale or future feed cannot override backup',()=>{
 const p={...snapshot.at(-1).prices,us:4.9};const r=rows('2026-12-28',p);
 assert.equal(chooseDieselData(r,'2026-12-27').source,'snapshot');
 const updated=chooseDieselData(r,'2026-12-29');assert.equal(updated.source,'feed');assert.equal(updated.weeks.length,52);assert.equal(updated.weeks.at(-1).prices.us,4.9);
 assert.equal(chooseDieselData(rows('2026-12-14',p),'2026-12-27').source,'snapshot');
 assert.equal(chooseDieselData(null,'2026-12-27').source,'snapshot');
});
test('price bands and unrounded surcharge, no artificial negative surcharge',()=>{
 assert.deepEqual([4.499,4.5,4.999,5,5.999,6,null].map(priceBand),[0,1,1,2,2,3,4]);
 const r=surcharge(4.786,2,6,1000);assert.ok(Math.abs(r.rate-.4643333333333333)<1e-9);assert.ok(Math.abs(r.total-464.3333333333)<1e-8);
 assert.deepEqual(surcharge(2,3,6,1000),{rate:0,total:0});assert.equal(surcharge(4,2,0,1000),null);assert.equal(surcharge(4,2,6,-1),null);
 assert.equal(Object.keys(regionNames).length,11);
});
