"use client";

import { useState } from "react";
import { Fuel, RotateCcw, Route, Gauge, ArrowDownRight } from "lucide-react";
import { calculateQuickFuel, convertQuickFuelValue, quickFuelExample, type QuickFuelField, type QuickFuelUnits } from "@/lib/trucking-fuel-cost-calculator";

const fields = ["distance", "efficiency", "price"] as const;
const defaults = { distance: String(quickFuelExample.distance), efficiency: String(quickFuelExample.efficiency), price: String(quickFuelExample.price) };
const parse = (value: string) => value.trim() === "" ? NaN : Number(value);
const number = (value: number, digits = 2) => new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(value);
const money = (value: number, digits = 2) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500";

export default function QuickFuelCostCalculator() {
  const [values, setValues] = useState(defaults);
  const [units, setUnits] = useState<QuickFuelUnits>("us");
  const [roundTrip, setRoundTrip] = useState(false);
  const metric = units === "metric";
  const distanceUnit = metric ? "km" : "mi";
  const volumeUnit = metric ? "L" : "gal";
  const unitLabels = { distance: distanceUnit, efficiency: metric ? "L/100 km" : "MPG", price: metric ? "$/L" : "$/gal" };
  const result = calculateQuickFuel({ distance: parse(values.distance), efficiency: parse(values.efficiency), price: parse(values.price), units, roundTrip });
  const r = result.result;
  const labels = { distance: "Trip distance", efficiency: "Fuel economy", price: "Fuel price" };
  const icons = { distance: Route, efficiency: Gauge, price: Fuel };
  function changeUnits(next: QuickFuelUnits) {
    if (next === units) return;
    setValues(previous => {
      const converted = { ...previous };
      for (const field of fields) {
        const n = parse(previous[field]);
        if (!Number.isFinite(n) || n < 0) continue;
        const value = convertQuickFuelValue(n, field, units, next);
        // Keep enough significant digits for realistic trip budgets.
        converted[field] = String(Number(value.toPrecision(10)));
      }
      return converted;
    });
    setUnits(next);
  }
  function reset() { setValues(defaults); setUnits("us"); setRoundTrip(false); }
  function changeValue(field: QuickFuelField, value: string) { setValues(previous => ({ ...previous, [field]: value })); }

  return <section aria-labelledby="quick-fuel-heading" className="relative mx-auto max-w-6xl px-4 sm:px-6">
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid lg:grid-cols-[1fr_0.8fr]">
      <div className="min-w-0 p-4 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="quick-fuel-heading" className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">Calculate your fuel cost</h2>
          <button type="button" onClick={reset} className={"inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 "+focus}><RotateCcw size={16} aria-hidden="true"/> Reset</button>
        </div>
        <fieldset className="mt-4">
          <legend className="sr-only">Measurement units</legend>
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            {(["us","metric"] as const).map(option => <label key={option} className={"flex min-h-10 cursor-pointer items-center justify-center rounded-lg px-2 text-sm font-bold focus-within:outline-2 focus-within:outline-orange-500 focus-within:outline-offset-2 "+(units===option?"bg-slate-950 text-white shadow-sm":"text-slate-600 hover:bg-slate-200")}>
              <input type="radio" name="quick-fuel-units" className="sr-only" checked={units===option} onChange={()=>changeUnits(option)}/>
              <span>{option==="us"?"US (mi / gal)":"Metric (km / L)"}</span>
            </label>)}
          </div>
        </fieldset>
        <div className="mt-5 grid gap-3 sm:gap-4">
          {fields.map(field=>{
            const Icon = icons[field];
            return <div key={field} className="min-w-0">
              <label htmlFor={"quick-fuel-"+field} className="flex items-center gap-2 text-sm font-bold text-slate-800"><Icon size={17} className="shrink-0 text-orange-700" aria-hidden="true"/>{labels[field]}<span className="sr-only"> ({field==="price"?"USD per "+(metric?"liter":"US gallon"):unitLabels[field]})</span></label>
              <div className="relative mt-1.5">
                <input id={"quick-fuel-"+field} type="number" inputMode="decimal" min={field==="efficiency"?"0.001":"0"} step="any" value={values[field]} onChange={e=>changeValue(field,e.target.value)} className="min-h-12 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 pr-24 text-lg font-bold tabular-nums text-slate-950 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-200" aria-describedby={field==="efficiency"?"quick-fuel-efficiency-hint":undefined}/>
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs font-bold text-slate-500">{unitLabels[field]}</span>
              </div>
              {field==="efficiency" && <p id="quick-fuel-efficiency-hint" className="mt-1 text-xs text-slate-500">{metric?"Liters consumed per 100 kilometers.":"Your vehicle’s miles per US gallon."}</p>}
            </div>;
          })}
        </div>
        <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800">
          <input type="checkbox" checked={roundTrip} onChange={e=>setRoundTrip(e.target.checked)} className="size-5 shrink-0 accent-orange-600"/>
          <span>Round trip <span className="font-normal text-slate-500">(double the distance)</span></span>
        </label>
        <p className="mt-3 text-xs leading-5 text-slate-500">Example values only; enter your own distance, fuel economy and price. Currency is USD in both unit modes.</p>
      </div>
      <div className="relative min-w-0 bg-slate-950 p-5 text-white sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.24),transparent_65%)]" aria-hidden="true"/>
        <div className="relative flex h-full flex-col justify-center">
          <p className="flex items-center gap-2 text-sm font-bold text-orange-200"><Fuel aria-hidden="true" size={19}/> Estimated trip fuel cost</p>
          <p aria-live="polite" aria-atomic="true" aria-label={r?"Estimated trip fuel cost: "+money(r.fuelCost):"Quick fuel cost unavailable"} className="mt-3 break-words text-4xl font-black tracking-tight text-orange-300 tabular-nums sm:text-6xl">{r?money(r.fuelCost):"—"}</p>
          {result.error && <p role="alert" className="mt-3 rounded-xl border border-orange-300/30 bg-orange-500/10 p-3 text-sm text-orange-100">{result.error}</p>}
          <dl className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
            {[
              ["Fuel needed",r?number(r.fuelVolume)+" "+volumeUnit:"—"],
              ["Cost per "+(metric?"km":"mile"),r&&r.costPerDistance!==null?money(r.costPerDistance,3):"—"],
              ["Total distance",r?number(r.totalDistance)+" "+distanceUnit:"—"],
              ["Trip type",roundTrip?"Round trip":"One way"],
            ].map(([label,value])=><div key={label} className="min-w-0 rounded-xl border border-white/10 bg-white/[0.07] p-3"><dt className="text-xs font-medium text-slate-300">{label}</dt><dd className="mt-1 break-words text-lg font-bold tabular-nums text-white">{value}</dd></div>)}
          </dl>
          <p className="mt-5 text-xs leading-5 text-slate-300">Fuel consumption estimate only. No tolls, parking, DEF, truck idling, fuel-card fees or other trip expenses are included.</p>
          <a href="#advanced-truck-fuel" onClick={()=>{const panel=document.getElementById("advanced-truck-fuel");if(panel instanceof HTMLDetailsElement) panel.open=true;}} className={"mt-5 flex items-center gap-2 self-start text-sm font-bold text-orange-200 underline decoration-orange-400 underline-offset-4 "+focus}>Need a detailed trucking estimate? <ArrowDownRight size={17} aria-hidden="true"/></a>
        </div>
      </div>
    </div>
    <p className="mt-3 text-center text-xs text-slate-600">Free to use · Instant calculations · No account required</p>
  </section>;
}
