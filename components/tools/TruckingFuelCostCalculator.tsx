"use client";

import { useState } from "react";
import { Fuel, Gauge, RotateCcw, Route, Droplets, Receipt, TrendingDown, Clipboard, Check, ChartNoAxesCombined } from "lucide-react";
import { calculateFuel, compareFuel, fuelExample, fuelComparisonExample, fuelPriceScenarios, type FuelInputs } from "@/lib/trucking-fuel-cost-calculator";

type Fields = Record<keyof FuelInputs, string>;
type Alternative = Record<keyof typeof fuelComparisonExample, string>;
const stringify = <T extends Record<string, number>>(entry: T) => Object.fromEntries(Object.entries(entry).map(([k,v]) => [k,String(v)])) as Record<keyof T,string>;
const defaults = stringify(fuelExample);
const altDefaults = stringify(fuelComparisonExample);
const parse = (v: string) => v.trim() === "" ? NaN : Number(v);
const money = (v: number, digits = 2) => new Intl.NumberFormat("en-US", { style:"currency", currency:"USD", minimumFractionDigits:digits, maximumFractionDigits:digits }).format(Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v);
const num = (v: number, digits = 2) => new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(v);
const fmt = (v: number | null, digits = 2) => v === null ? "—" : num(v,digits);
const rate = (v: number | null) => v === null ? "—" : money(v,3) + "/mi";
const signed = (v: number) => (v >= .005 ? "+" : "") + money(v);
const card = "min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500";
const positive = (v: number) => v < -0.005 ? "text-rose-700" : v > 0.005 ? "text-emerald-700" : "text-slate-950";

function Field({ id, label, value, unit, onChange, min="0", max, step="0.01", hint }: {
  id: string; label: string; value: string; unit: string; onChange: (v:string)=>void; min?:string; max?:string; step?:string; hint?:string;
}) {
  return <div className="min-w-0">
    <label htmlFor={id} className="block text-sm font-bold leading-5 text-slate-800">{label}</label>
    <div className="relative mt-2">
      <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} value={value} onChange={e=>onChange(e.target.value)}
        className="min-h-12 w-full min-w-0 rounded-xl border border-slate-300 bg-white py-3 pl-3 pr-16 text-base font-bold tabular-nums text-slate-950 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-200" aria-describedby={hint ? id+"-hint" : undefined} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-slate-500">{unit}</span>
    </div>
    {hint && <p id={id+"-hint"} className="mt-1.5 text-xs leading-5 text-slate-600">{hint}</p>}
  </div>;
}
function Metric({label,value,detail}:{label:string;value:string;detail:string}) {
  return <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:p-4">
    <p className="text-xs font-semibold leading-5 text-slate-300">{label}</p>
    <p className="mt-1 break-words text-xl font-black tabular-nums text-white sm:text-2xl">{value}</p>
    <p className="mt-1 text-xs leading-5 text-slate-400">{detail}</p>
  </div>;
}
function Detail({label,value}:{label:string;value:string}){
  return <div className="flex items-start justify-between gap-3 border-b border-slate-200 py-2.5 last:border-0"><dt className="min-w-0 flex-1 text-sm leading-5 text-slate-600">{label}</dt><dd className="max-w-[52%] shrink-0 break-words text-right text-sm font-bold tabular-nums text-slate-950">{value}</dd></div>;
}
export default function TruckingFuelCostCalculator(){
  const [fields,setFields]=useState<Fields>(defaults);
  const [alt,setAlt]=useState<Alternative>(altDefaults);
  const [copyStatus,setCopyStatus]=useState("");
  const i=Object.fromEntries(Object.entries(fields).map(([key,v])=>[key,parse(v)])) as FuelInputs;
  const a=Object.fromEntries(Object.entries(alt).map(([key,v])=>[key,parse(v)])) as typeof fuelComparisonExample;
  const {result:r,error}=calculateFuel(i);
  const comparison=r ? compareFuel(i,a.netPrice,a.loadedMpg,a.emptyMpg,a.tripsPerMonth) : null;
  const c=comparison?.result;
  const scenarios=r ? fuelPriceScenarios(i) : [];
  const scenarioMax=Math.max(1,...scenarios.map(x=>x.totalCost));
  const field=(key:keyof Fields,label:string,unit:string,options:{min?:string;max?:string;step?:string;hint?:string}={})=>
    <Field id={"fuel-cost-"+key} label={label} unit={unit} value={fields[key]} onChange={v=>{setFields(p=>({...p,[key]:v}));setCopyStatus("");}} {...options}/>;
  const alternativeField=(key:keyof Alternative,label:string,unit:string,options:{min?:string;max?:string;step?:string;hint?:string}={})=>
    <Field id={"fuel-compare-"+key} label={label} unit={unit} value={alt[key]} onChange={v=>{setAlt(p=>({...p,[key]:v}));setCopyStatus("");}} {...options}/>;
  function reset(){setFields(defaults);setAlt(altDefaults);setCopyStatus("");}
  async function copyEstimate(){
    if(!r)return;
    const lines=[
      "ONENESS TRANSPORT LLC — Trip fuel budget",
      `Loaded: ${num(i.loadedMiles)} mi at ${num(i.loadedMpg)} MPG; empty: ${num(i.emptyMiles)} mi at ${num(i.emptyMpg)} MPG; idle: ${num(i.idleHours)} hr at ${num(i.idleGallonsPerHour)} gal/hr`,
      `Diesel pump: ${money(i.pumpPrice,3)}/gal; discount: ${money(i.discount,3)}/gal; net: ${money(r.netPrice,3)}/gal`,
      `Diesel: ${num(r.totalGallons)} gal, ${money(r.dieselCost)}; DEF: ${num(r.defGallons)} gal, ${money(r.defCost)} (${num(i.defPercent)}% of diesel at ${money(i.defPrice)}/gal); fuel fees: ${money(i.fuelFees)}`,
      `Estimated total fuel-related cost: ${money(r.totalCost)}; fuel-related cost per all mile: ${rate(r.totalCostPerMile)}`,
      `Gross diesel discount savings before fees: ${money(r.discountSavings)}`,
      ...(c ? [`Alternative: ${money(a.netPrice,3)}/gal; loaded ${num(a.loadedMpg)} MPG, empty ${num(a.emptyMpg)} MPG; cost ${money(c.alternative.totalCost)}; savings ${signed(c.savings)} per trip; ${signed(c.monthlySavings)} for ${num(a.tripsPerMonth)} equivalent trips`] : []),
      "Planning estimates only; not live prices, fuel purchase quantities or total business costs. https://www.onenesstransport.com/tools/trucking-fuel-cost-calculator",
    ];
    try{await navigator.clipboard.writeText(lines.join("\n"));setCopyStatus("Estimate copied.");}
    catch{setCopyStatus("Could not copy automatically. You can select and copy the results.");}
  }
  const fuelParts=r ? [["Loaded driving",r.loadedGallons,"bg-orange-400"],["Empty driving",r.emptyGallons,"bg-sky-400"],["Idling",r.idleGallons,"bg-amber-200"]] as const : [];
  return <section aria-labelledby="fuel-dashboard" className="bg-slate-100 px-4 pb-12 sm:px-6 sm:pb-16">
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 text-white shadow-xl">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.22),transparent_65%)]"/>
        <div className="relative p-4 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-300"><Fuel aria-hidden="true" size={24}/></span><div><h2 id="fuel-dashboard" className="text-lg font-black sm:text-xl">Trip fuel budget</h2><p className="text-xs leading-5 text-slate-400 sm:text-sm">Live calculation from your own numbers.</p></div></div>
            <button type="button" onClick={reset} className={"inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-600 px-3 text-sm font-bold text-slate-200 hover:border-orange-400 "+focus}><RotateCcw aria-hidden="true" size={16}/> Reset example</button>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.35fr]">
            <div className="min-w-0 rounded-2xl border border-orange-500/30 bg-orange-500/[0.08] p-4 sm:p-6">
              <p className="text-sm font-bold text-orange-200">Estimated total fuel-related cost</p>
              <p aria-live="polite" aria-atomic="true" aria-label={r?"Estimated total fuel-related cost: "+money(r.totalCost):"Fuel cost unavailable"} className="mt-2 break-words text-3xl font-black leading-tight tracking-tight text-orange-300 tabular-nums sm:text-5xl">{r?money(r.totalCost):"—"}</p>
              <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm">Diesel, modeled DEF and entered fuel-related fees.</p>
              <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-white/10 pt-3"><span className="text-xs font-semibold text-slate-300">Fuel-related cost / all miles</span><span className="break-words text-lg font-bold tabular-nums text-white">{r?rate(r.totalCostPerMile):"—"}</span></div>
            </div>
            <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3">
              <Metric label="Diesel needed" value={r?num(r.totalGallons)+" gal":"—"} detail={r?num(r.totalMiles)+" total miles":"Driving + idling"}/>
              <Metric label="Diesel cost" value={r?money(r.dieselCost):"—"} detail="After entered discount"/>
              <Metric label="Net diesel price" value={r?money(r.netPrice,3):"—"} detail="Before separate fees"/>
              <Metric label="DEF cost" value={r?money(r.defCost):"—"} detail={r?num(r.defGallons)+" modeled gallons":"Based on your DEF ratio"}/>
            </div>
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2"><p className="inline-flex items-center gap-2 text-sm font-bold"><Gauge aria-hidden="true" size={18} className="text-orange-300"/> Diesel consumption by activity</p><p className="text-xs font-semibold text-slate-300 sm:text-sm">{r?num(r.totalGallons)+" gallons total":"—"}</p></div>
            <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-slate-700" aria-hidden="true">
              {r && r.totalGallons>0 && fuelParts.map(([name,gallons,color])=><div key={name} className={color} style={{width:gallons/r.totalGallons*100+"%"}}/>)}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs sm:text-sm">
              {(r?fuelParts:[["Loaded driving",null,"bg-orange-400"],["Empty driving",null,"bg-sky-400"],["Idling",null,"bg-amber-200"]] as const).map(([name,gallons,color])=><div key={name} className="min-w-0"><p className="flex items-start gap-1.5 text-slate-300"><span aria-hidden="true" className={"mt-1 size-2 shrink-0 rounded-full "+color}/>{name}</p><p className="mt-1 break-words font-bold tabular-nums">{gallons===null?"—":num(gallons)+" gal"}</p></div>)}
            </div>
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-400">Starting values are hypothetical examples, not live prices or recommended MPG, idling or DEF rates.</p>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <div className="min-w-0 space-y-5">
          <section aria-labelledby="trip-fuel-heading" className={card}>
            <h3 id="trip-fuel-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Route className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Trip distance &amp; fuel economy</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Enter all trip miles and driving-only MPG for each leg.</p>
            <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-5">
              {field("loadedMiles","Loaded miles","mi",{max:"1000000"})}
              {field("emptyMiles","Empty miles","mi",{max:"1000000"})}
              {field("loadedMpg","Loaded fuel economy","MPG",{min:"0.1",max:"1000"})}
              {field("emptyMpg","Empty fuel economy","MPG",{min:"0.1",max:"1000"})}
              {field("idleHours","Extra idling hours","hr",{max:"10000"})}
              {field("idleGallonsPerHour","Idle fuel burn","gal/hr",{max:"100"})}
            </div>
            <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-5 text-slate-700">If your MPG figure already includes idling, enter zero extra idling hours to avoid counting the same diesel twice. Use your own engine data for idle burn.</p>
          </section>
          <section aria-labelledby="prices-heading" className={card}>
            <h3 id="prices-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Droplets className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Fuel pricing, DEF &amp; fees</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Use your actual pump price and discount, or enter your net price with a zero discount.</p>
            <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-5">
              {field("pumpPrice","Diesel pump price","$/gal",{max:"1000",step:"0.001"})}
              {field("discount","Diesel discount","$/gal",{max:"1000",step:"0.001",hint:"For 30¢/gal, enter 0.30."})}
              {field("defPercent","DEF usage ratio","%",{max:"100",hint:"Gallons of DEF per 100 gallons of diesel; 0 if excluded."})}
              {field("defPrice","DEF price","$/gal",{max:"1000",step:"0.001"})}
              {field("fuelFees","Total fuel-related fees","USD",{max:"1000000",hint:"Enter trip-level card/transaction fees only if not already in the price."})}
            </div>
            <a href="https://www.eia.gov/petroleum/gasdiesel/" className="mt-4 inline-flex text-sm font-bold text-orange-800 underline underline-offset-4 hover:text-orange-900">Check official EIA diesel prices</a>
          </section>
          {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-800">{error}</p>}
        </div>

        <div className="min-w-0 space-y-5">
          <section aria-labelledby="breakdown-heading" className={card}>
            <h3 id="breakdown-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Receipt className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Fuel expense breakdown</h3>
            {r ? <>
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-bold text-emerald-800">Gross diesel discount savings</p>
                <p className="mt-1 break-words text-3xl font-black tabular-nums text-emerald-800">{money(r.discountSavings)}</p>
                <p className="mt-1 text-xs leading-5 text-emerald-800">Compared with the entered pump price, before card or transaction fees.</p>
              </div>
              <dl className="mt-3">
                <Detail label="Loaded driving diesel" value={money(r.loadedFuelCost)}/>
                <Detail label="Empty driving diesel" value={money(r.emptyFuelCost)}/>
                <Detail label="Extra idling diesel" value={money(r.idleFuelCost)}/>
                <Detail label="Diesel before discount" value={money(r.retailDieselCost)}/>
                <Detail label="Estimated diesel after discount" value={money(r.dieselCost)}/>
                <Detail label="Modeled DEF" value={money(r.defCost)}/>
                <Detail label="Entered fuel fees" value={money(r.fees)}/>
                <Detail label="Total fuel-related cost" value={money(r.totalCost)}/>
              </dl>
              <p className="mt-3 text-xs leading-5 text-slate-600">Consumption is not the amount you necessarily need to purchase during this trip. Starting tank levels and ending inventory are not modeled.</p>
            </>:<p className="mt-4 text-sm text-slate-600">Complete the inputs to see the expense breakdown.</p>}
          </section>
          <section aria-labelledby="efficiency-heading" className={card}>
            <h3 id="efficiency-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Gauge className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Cost per mile &amp; efficiency</h3>
            {r ? <>
              <dl className="mt-3">
                <Detail label="Total trip miles" value={num(r.totalMiles)+" mi"}/>
                <Detail label="Combined driving MPG" value={fmt(r.drivingMpg)+" MPG"}/>
                <Detail label="Combined MPG including modeled idle" value={fmt(r.overallMpg)+" MPG"}/>
                <Detail label="Diesel-only cost / all miles" value={rate(r.fuelCostPerMile)}/>
                <Detail label="Fuel-related cost / all miles" value={rate(r.totalCostPerMile)}/>
                <Detail label="Fuel-related cost / loaded miles" value={rate(r.totalCostPerLoadedMile)}/>
                <Detail label="Extra diesel cost if price rises 10¢/gal" value={money(r.extraCostPerTenCents)}/>
              </dl>
              <p className="mt-3 text-xs leading-5 text-slate-600">Mileage ratios are unavailable without the relevant miles. For full operating costs, include insurance, maintenance, truck payments and other expenses separately.</p>
            </>:<p className="mt-4 text-sm text-slate-600">Complete the inputs to see efficiency metrics.</p>}
          </section>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section aria-labelledby="fuel-compare-heading" className={card}>
          <h3 id="fuel-compare-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><TrendingDown className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Compare fuel savings</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Test a different net diesel price or driving MPG. All mileage, idle, DEF ratio/price and fuel fees remain the same.</p>
          <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-5">
            {alternativeField("netPrice","Alternative net diesel price","$/gal",{max:"1000",step:"0.001"})}
            {alternativeField("tripsPerMonth","Equivalent trips per month","trips",{max:"10000",hint:"For the monthly projection."})}
            {alternativeField("loadedMpg","Alternative loaded MPG","MPG",{min:"0.1",max:"1000"})}
            {alternativeField("emptyMpg","Alternative empty MPG","MPG",{min:"0.1",max:"1000"})}
          </div>
          {r && comparison?.error && <p role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-sm font-semibold text-rose-800">{comparison.error}</p>}
          {r && c && <>
            <div className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              {[["Current trip",r.totalCost,"bg-slate-700"],["Alternative trip",c.alternative.totalCost,"bg-orange-500"]].map(([label,value,color])=><div key={label}><div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-slate-800"><span>{label}</span><span>{money(Number(value))}</span></div><div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200" aria-hidden="true"><div className={"h-full rounded-full "+color} style={{width:Number(value)/Math.max(1,r.totalCost,c.alternative.totalCost)*100+"%"}}/></div></div>)}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="min-w-0 rounded-xl border border-slate-200 p-3"><p className="text-xs font-semibold text-slate-600">Savings per trip</p><p aria-live="polite" aria-atomic="true" aria-label={"Savings per trip: "+signed(c.savings)} className={"mt-1 break-words text-xl font-black tabular-nums "+positive(c.savings)}>{signed(c.savings)}</p></div>
              <div className="min-w-0 rounded-xl border border-slate-200 p-3"><p className="text-xs font-semibold text-slate-600">Monthly savings</p><p className={"mt-1 break-words text-xl font-black tabular-nums "+positive(c.monthlySavings)}>{signed(c.monthlySavings)}</p></div>
            </div>
            <dl className="mt-3"><Detail label="Diesel gallons saved per trip" value={num(c.gallonsSaved)+" gal"}/><Detail label="Projected current monthly fuel cost" value={money(c.monthlyCurrent)}/><Detail label="Projected alternative monthly fuel cost" value={money(c.monthlyAlternative)}/></dl>
            <p className="mt-3 text-xs leading-5 text-slate-600">Positive numbers indicate savings; negative numbers indicate higher cost. Monthly amounts assume repeated identical trips; they are not forecasts or promised savings. Recalculate separately if card fees, distances or other conditions differ.</p>
          </>}
        </section>
        <section aria-labelledby="fuel-price-heading" className={card}>
          <h3 id="fuel-price-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><ChartNoAxesCombined className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> What if diesel prices change?</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Compare total fuel-related expenses at different net diesel prices, holding gallons, DEF and fees fixed.</p>
          {r ? <div className="mt-4 space-y-3">
            {scenarios.map(s=><div key={s.price} className={"rounded-xl border p-3 "+(s.current?"border-orange-400 bg-orange-50":"border-slate-200 bg-slate-50")}>
              <div className="flex flex-wrap items-baseline justify-between gap-1.5"><p className="text-sm font-bold text-slate-900">{money(s.price,3)}/gal {s.current && <span className="text-xs font-semibold text-orange-800">· Current</span>}</p><p className="break-words text-sm font-bold tabular-nums text-slate-950">{money(s.totalCost)}</p></div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true"><div className="h-full rounded-full bg-orange-500" style={{width:s.totalCost/scenarioMax*100+"%"}}/></div>
              <p className="mt-1.5 text-xs font-semibold text-slate-600">Change from current: {signed(s.totalCost-r.totalCost)}</p>
            </div>)}
          </div>:<p className="mt-4 text-sm text-slate-600">Complete the inputs to compare prices.</p>}
        </section>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={copyEstimate} disabled={!r} className={"inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 font-bold text-slate-950 hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50 "+focus}>{copyStatus==="Estimate copied."?<Check size={18} aria-hidden="true"/>:<Clipboard size={18} aria-hidden="true"/>} Copy estimate</button>
        <p role="status" aria-live="polite" className="text-sm font-medium text-slate-700">{copyStatus}</p>
      </div>
      <p className="text-xs leading-5 text-slate-600">Calculations stay in your browser. The calculator does not submit or store your entered values.</p>
    </div>
  </section>;
}
