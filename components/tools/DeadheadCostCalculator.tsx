"use client";

import { useState } from "react";
import { ArrowRight, Calculator, Check, Clipboard, Fuel, Gauge, MapPin, Route, RotateCcw, Truck, Wallet } from "lucide-react";
import { alternateExample, calculateDeadhead, compareDeadhead, deadheadExample, deadheadScenarios, roundRequiredRevenue, type DeadheadInputs } from "@/lib/deadhead-cost-calculator";

type Fields = Record<keyof DeadheadInputs, string>;
const defaults = Object.fromEntries(Object.entries(deadheadExample).map(([key, value]) => [key, String(value)])) as Fields;
const parse = (value: string) => value.trim() === "" ? NaN : Number(value);
const money = (value: number, digits = 2) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value);
const number = (value: number, digits = 2) => new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(value);
const signed = (value: number) => (value >= 0.005 ? "+" : "") + money(value);
const pct = (value: number | null) => value === null ? "—" : number(value, 1) + "%";
const rate = (value: number | null) => value === null ? "—" : money(value) + "/mi";
const card = "min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6";
const fieldClass = "min-h-12 w-full min-w-0 rounded-xl border border-slate-300 bg-white py-3 pl-3 pr-14 text-base font-bold tabular-nums text-slate-950 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-200";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500";

function Field({ id, label, unit, value, onChange, hint, min = "0", max, step = "0.01" }: {
  id: string; label: string; unit: string; value: string; onChange: (value: string) => void; hint?: string; min?: string; max?: string; step?: string;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm font-bold leading-5 text-slate-800">{label}</label>
      <div className="relative mt-2">
        <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} value={value} onChange={e => onChange(e.target.value)} className={fieldClass} aria-describedby={hint ? id + "-hint" : undefined} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-slate-500">{unit}</span>
      </div>
      {hint && <p id={id + "-hint"} className="mt-1.5 text-xs leading-5 text-slate-600">{hint}</p>}
    </div>
  );
}
function Metric({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:p-4"><p className="text-xs font-semibold leading-5 text-slate-300">{label}</p><p className="mt-1 break-words text-xl font-black tabular-nums text-white sm:text-2xl">{value}</p>{detail && <p className="mt-1 text-xs leading-5 text-slate-400">{detail}</p>}</div>;
}
function Detail({ label, value }: { label: string; value: string }) {
  return <div className="flex items-start justify-between gap-3 border-b border-slate-200 py-2.5 last:border-0"><dt className="min-w-0 flex-1 text-sm leading-5 text-slate-600">{label}</dt><dd className="max-w-[52%] shrink-0 break-words text-right text-sm font-bold tabular-nums text-slate-950">{value}</dd></div>;
}
function profitColor(value: number) {
  return value < -0.005 ? "text-rose-700" : value > 0.005 ? "text-emerald-700" : "text-slate-950";
}

export default function DeadheadCostCalculator() {
  const [fields, setFields] = useState(defaults);
  const [altMiles, setAltMiles] = useState(String(alternateExample.emptyMiles));
  const [altRevenue, setAltRevenue] = useState(String(alternateExample.grossRevenue));
  const [copyStatus, setCopyStatus] = useState("");
  const input = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, parse(value)])) as DeadheadInputs;
  const { result: r, error } = calculateDeadhead(input);
  const comparison = r ? compareDeadhead(input, parse(altMiles), parse(altRevenue)) : null;
  const alt = comparison?.result;
  const scenarios = r ? deadheadScenarios(input) : [];
  const scenarioMax = Math.max(1, ...scenarios.map(s => s.cost));
  const update = (key: keyof Fields, value: string) => { setFields(previous => ({ ...previous, [key]: value })); setCopyStatus(""); };
  function reset() {
    setFields(defaults);
    setAltMiles(String(alternateExample.emptyMiles));
    setAltRevenue(String(alternateExample.grossRevenue));
    setCopyStatus("");
  }
  async function copyEstimate() {
    if (!r) return;
    const lines = [
      "ONENESS TRANSPORT LLC — Deadhead cost estimate",
      `Pickup empty: ${number(input.pickupMiles)} mi; loaded: ${number(input.loadedMiles)} mi; after delivery empty: ${number(input.repositionMiles)} mi`,
      `Gross trip revenue: ${money(input.grossRevenue)}; revenue fees: ${number(input.feePercent)}%`,
      `Diesel: ${money(input.dieselPrice, 3)}/gal; empty MPG: ${number(input.emptyMpg)}; loaded MPG: ${number(input.loadedMpg)}`,
      `Non-fuel mileage cost: ${money(input.nonFuelPerMile, 3)}/mi; allocated fixed costs: ${money(input.fixedTripCosts)}; other trip expenses: ${money(input.otherTripCosts)}`,
      `Empty miles: ${number(r.emptyMiles)}; all miles: ${number(r.totalMiles)}; deadhead share: ${pct(r.emptyPercent)}`,
      `Estimated mileage-based deadhead cost: ${money(r.emptyMileageCost)} (${money(r.emptyCostPerMile, 3)}/empty mi)`,
      `Estimated trip profit: ${money(r.profit)}; gross revenue/all mile: ${rate(r.grossRateAll)}; break-even gross revenue: ${money(roundRequiredRevenue(r.breakEvenRevenue))}`,
      ...(alt ? [`Alternative: ${number(parse(altMiles))} empty mi; ${money(parse(altRevenue))} gross; modeled profit: ${money(alt.alternative.profit)}; change: ${signed(alt.profitDifference)}`] : []),
      "Planning estimate only. Fixed and other trip costs are excluded from the mileage-based deadhead cost but included in trip profit. https://www.onenesstransport.com/tools/deadhead-cost-calculator",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopyStatus("Estimate copied.");
    } catch {
      setCopyStatus("Could not copy automatically. You can select and copy the results.");
    }
  }
  const field = (key: keyof Fields, label: string, unit: string, options: { hint?: string; min?: string; max?: string; step?: string } = {}) =>
    <Field id={"deadhead-" + key} label={label} unit={unit} value={fields[key]} onChange={value => update(key, value)} {...options} />;

  return (
    <section aria-labelledby="deadhead-dashboard" className="bg-slate-100 px-4 pb-12 sm:px-6 sm:pb-16">
      <div className="mx-auto max-w-6xl space-y-5">
        <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 text-white shadow-xl">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.2),transparent_65%)]" />
          <div className="relative p-4 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-300"><Truck aria-hidden="true" size={24} /></span><div><h2 id="deadhead-dashboard" className="text-lg font-black sm:text-xl">Deadhead cost dashboard</h2><p className="text-xs leading-5 text-slate-400 sm:text-sm">Instant results from your mileage and costs.</p></div></div>
              <button type="button" onClick={reset} className={"inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-600 px-3 text-sm font-bold text-slate-200 hover:border-orange-400 " + focus}><RotateCcw aria-hidden="true" size={16} /> Reset example</button>
            </div>
            <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.35fr]">
              <div className="min-w-0 rounded-2xl border border-orange-500/30 bg-orange-500/[0.08] p-4 sm:p-6">
                <p className="text-sm font-bold text-orange-200">Estimated deadhead cost</p>
                <p aria-live="polite" aria-atomic="true" aria-label={r ? "Estimated deadhead cost: " + money(r.emptyMileageCost) : "Deadhead cost unavailable"} className="mt-2 break-words text-3xl font-black leading-tight tracking-tight text-orange-300 tabular-nums sm:text-5xl">{r ? money(r.emptyMileageCost) : "—"}</p>
                <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm">Fuel and mileage-based costs on both empty legs.</p>
                <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-white/10 pt-3"><span className="text-xs font-semibold text-slate-300">Cost per empty mile</span><span className="break-all text-lg font-bold tabular-nums text-white">{r ? money(r.emptyCostPerMile, 3) : "—"}</span></div>
              </div>
              <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3">
                <Metric label="Empty miles" value={r ? number(r.emptyMiles) : "—"} detail="Pickup + repositioning" />
                <Metric label="Deadhead percentage" value={r ? pct(r.emptyPercent) : "—"} detail="Share of all miles" />
                <Metric label="Gross rate / all miles" value={r ? rate(r.grossRateAll) : "—"} detail="Before expenses" />
                <Metric label="Estimated trip profit" value={r ? money(r.profit) : "—"} detail="After entered costs and fees" />
              </div>
            </div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 text-sm font-bold"><Route aria-hidden="true" size={17} className="text-orange-300" /> Trip mileage</p>
                <p className="text-xs font-semibold text-slate-300 sm:text-sm">{r ? number(r.totalMiles) + " total miles" : "—"}</p>
              </div>
              <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-slate-700" aria-hidden="true">
                {r && r.totalMiles > 0 && [
                  [input.pickupMiles, "bg-orange-400"],
                  [input.loadedMiles, "bg-emerald-400"],
                  [input.repositionMiles, "bg-amber-200"],
                ].map(([miles, color], index) => <div key={index} className={String(color)} style={{ width: Number(miles) / r.totalMiles * 100 + "%" }} />)}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs sm:text-sm">
                {[["Pickup empty", r ? number(input.pickupMiles) : "—", "bg-orange-400"], ["Loaded", r ? number(input.loadedMiles) : "—", "bg-emerald-400"], ["After delivery empty", r ? number(input.repositionMiles) : "—", "bg-amber-200"]].map(([label, value, color]) => (
                  <div key={label} className="min-w-0"><p className="flex items-start gap-1.5 text-slate-300"><span className={"mt-1 size-2 shrink-0 rounded-full " + color} aria-hidden="true" />{label}</p><p className="mt-1 break-words font-bold tabular-nums text-white">{value} mi</p></div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">Starting numbers are hypothetical, not current diesel prices, market rates or recommended costs.</p>
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="min-w-0 space-y-5">
            <section aria-labelledby="trip-inputs" className={card}>
              <h3 id="trip-inputs" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><MapPin className="shrink-0 text-orange-700" aria-hidden="true" size={21} /> Trip and revenue inputs</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Include trips to pickup and any empty travel after delivery that you assign to this load.</p>
              <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-5">
                {field("pickupMiles", "Empty miles to pickup", "mi", {max:"1000000"})}
                {field("loadedMiles", "Loaded miles", "mi", {max:"1000000"})}
                {field("repositionMiles", "Empty miles after delivery", "mi", {max:"1000000"})}
                {field("grossRevenue", "Gross trip revenue", "USD", {max:"100000000",hint:"All-in pay, before fees."})}
              </div>
            </section>
            <section aria-labelledby="cost-inputs" className={card}>
              <h3 id="cost-inputs" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Fuel className="shrink-0 text-orange-700" aria-hidden="true" size={21} /> Truck operating costs</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Use your expected net fuel price and separate empty and loaded MPG.</p>
              <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-5">
                {field("dieselPrice", "Net diesel price", "$/gal", {max:"1000",step:"0.001"})}
                {field("emptyMpg", "Empty fuel economy", "MPG", {min:"0.1",max:"1000",step:"0.1"})}
                {field("loadedMpg", "Loaded fuel economy", "MPG", {min:"0.1",max:"1000",step:"0.1"})}
                {field("nonFuelPerMile", "Non-fuel mileage cost", "$/mi", {max:"1000",step:"0.001",hint:"Maintenance, tires and mileage-based pay."})}
                {field("fixedTripCosts", "Allocated fixed trip costs", "USD", {max:"100000000",hint:"Insurance, equipment, time-based pay, etc."})}
                {field("otherTripCosts", "Other trip expenses", "USD", {max:"100000000",hint:"Tolls, parking and costs not included above."})}
                {field("feePercent", "Revenue fee", "%", {max:"99.99",hint:"Factoring or other fees as % of gross."})}
              </div>
              <a href="https://www.eia.gov/petroleum/gasdiesel/" target="_blank" rel="noopener noreferrer" className={"mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-800 underline underline-offset-4 " + focus}>Check official EIA diesel prices <ArrowRight aria-hidden="true" size={15} /></a>
              <p className="mt-2 text-xs leading-5 text-slate-600">Do not count fuel, wages or overhead twice. The calculator does not automatically load fuel prices.</p>
            </section>
          </div>
          <div className="min-w-0 space-y-5">
            {error && <div role="alert" className="rounded-2xl border border-rose-300 bg-rose-50 p-4 text-sm font-semibold leading-6 text-rose-800">{error}</div>}
            <section aria-labelledby="deadhead-breakdown" className={card}>
              <h3 id="deadhead-breakdown" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Gauge className="shrink-0 text-orange-700" aria-hidden="true" size={21} /> Where the empty-mile cost goes</h3>
              {r ? <>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="min-w-0 rounded-xl bg-orange-50 p-3"><p className="text-xs font-semibold text-orange-800">Empty fuel</p><p className="mt-1 break-words text-xl font-black text-orange-900 tabular-nums">{money(r.emptyFuel)}</p><p className="mt-1 text-xs text-slate-600">{number(r.emptyGallons)} gallons</p></div>
                  <div className="min-w-0 rounded-xl bg-slate-100 p-3"><p className="text-xs font-semibold text-slate-700">Non-fuel mileage</p><p className="mt-1 break-words text-xl font-black text-slate-950 tabular-nums">{money(r.emptyNonFuel)}</p><p className="mt-1 text-xs text-slate-600">Based on entered cost/mi</p></div>
                </div>
                <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
                  {r.emptyMileageCost > 0 && <><div className="bg-orange-500" style={{width: r.emptyFuel / r.emptyMileageCost * 100 + "%"}} /><div className="bg-slate-500" style={{width: r.emptyNonFuel / r.emptyMileageCost * 100 + "%"}} /></>}
                </div>
                <dl className="mt-4">
                  <Detail label="Empty travel to pickup" value={money(r.pickupCost)} />
                  <Detail label="Empty travel after delivery" value={money(r.repositionCost)} />
                  <Detail label="Total mileage-based deadhead cost" value={money(r.emptyMileageCost)} />
                  <Detail label="Extra gross revenue to offset empty mileage (after fees)" value={money(roundRequiredRevenue(r.extraRevenueForEmptyMiles))} />
                </dl>
                <p className="mt-4 text-xs leading-5 text-slate-600">Fixed and other trip expenses are included in trip profit below, not attributed to empty miles. The extra gross revenue is a calculation, not a suggested fee or entitlement.</p>
              </> : <p className="mt-4 text-sm text-slate-600">Complete the inputs to see the breakdown.</p>}
            </section>
            <section aria-labelledby="profit-heading" className={card}>
              <h3 id="profit-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Wallet className="shrink-0 text-orange-700" aria-hidden="true" size={21} /> How deadhead affects profit</h3>
              {r ? <>
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-600">Estimated profit after all entered costs</p>
                  <p aria-label={"Estimated trip profit: " + money(r.profit)} className={"mt-1 break-words text-3xl font-black tabular-nums " + profitColor(r.profit)}>{money(r.profit)}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">Margin: {pct(r.profitMargin)} · Hypothetical profit with no empty miles: {money(r.profitWithoutEmptyMiles)}</p>
                </div>
                <dl className="mt-3">
                  <Detail label="All-in gross revenue" value={money(input.grossRevenue)} />
                  <Detail label="Loaded mileage cost" value={money(r.loadedMileageCost)} />
                  <Detail label="Empty mileage cost" value={money(r.emptyMileageCost)} />
                  <Detail label="Fixed and other trip costs" value={money(input.fixedTripCosts + input.otherTripCosts)} />
                  <Detail label="Revenue fees" value={money(r.revenueFees)} />
                  <Detail label="Total modeled expenses" value={money(r.totalCosts)} />
                  <Detail label="Gross revenue per loaded mile" value={rate(r.grossRateLoaded)} />
                  <Detail label="Gross revenue per all miles" value={rate(r.grossRateAll)} />
                  <Detail label="Break-even gross revenue (rounded up)" value={money(roundRequiredRevenue(r.breakEvenRevenue))} />
                  <Detail label="Break-even / loaded mile (rounded up)" value={r.breakEvenLoadedRate === null ? "—" : rate(roundRequiredRevenue(r.breakEvenLoadedRate))} />
                </dl>
                <p className="mt-3 text-xs leading-5 text-slate-600">Estimated profit is before taxes and unentered costs. The no-empty-miles scenario holds fixed costs, gross revenue and trip conditions unchanged.</p>
              </> : <p className="mt-4 text-sm text-slate-600">Complete the inputs to see the estimate.</p>}
            </section>
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-2">
          <section aria-labelledby="alternative-heading" className={card}>
            <h3 id="alternative-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Route className="shrink-0 text-orange-700" aria-hidden="true" size={21} /> Compare a different load option</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Compare a different empty-mile total and gross quote for the same loaded distance. Fuel economy and every other expense stay fixed.</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5">
              <Field id="deadhead-alternateMiles" label="Alternative total empty miles" unit="mi" value={altMiles} max="2000000" onChange={value => {setAltMiles(value);setCopyStatus("");}} />
              <Field id="deadhead-alternateRevenue" label="Alternative gross revenue" unit="USD" value={altRevenue} max="100000000" onChange={value => {setAltRevenue(value);setCopyStatus("");}} />
            </div>
            {r && comparison?.error && <p role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-sm font-semibold text-rose-800">{comparison.error}</p>}
            {r && alt && <>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3"><p className="text-xs font-semibold text-slate-600">Current trip profit</p><p className={"mt-1 break-words text-xl font-black tabular-nums " + profitColor(r.profit)}>{money(r.profit)}</p></div>
                <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3"><p className="text-xs font-semibold text-slate-600">Alternative profit</p><p className={"mt-1 break-words text-xl font-black tabular-nums " + profitColor(alt.alternative.profit)}>{money(alt.alternative.profit)}</p></div>
              </div>
              <div className="mt-3 rounded-xl border border-slate-200 p-4"><p className="text-sm font-semibold text-slate-600">Difference in modeled profit</p><p aria-live="polite" aria-atomic="true" aria-label={"Profit difference: " + signed(alt.profitDifference)} className={"mt-1 break-words text-2xl font-black tabular-nums " + profitColor(alt.profitDifference)}>{signed(alt.profitDifference)}</p></div>
              <dl className="mt-3"><Detail label="Change in empty mileage cost (savings if positive)" value={signed(alt.mileageCostSavings)} /><Detail label="Minimum alternative gross to match current profit" value={money(roundRequiredRevenue(alt.minimumMatchingRevenue))} /></dl>
              <p className="mt-3 text-xs leading-5 text-slate-600">A real change in route can change tolls, time, revenue and fuel consumption. Adjust the main inputs if those terms differ.</p>
            </>}
          </section>
          <section aria-labelledby="scenarios-heading" className={card}>
            <h3 id="scenarios-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Calculator className="shrink-0 text-orange-700" aria-hidden="true" size={21} /> What if empty miles change?</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Same revenue, loaded mileage and entered costs; only total empty miles vary.</p>
            {r ? <div className="mt-4 space-y-3">
              {scenarios.map(s => (
                <div key={s.emptyMiles} className={"rounded-xl border p-3 " + (s.current ? "border-orange-400 bg-orange-50" : "border-slate-200 bg-slate-50")}>
                  <div className="flex flex-wrap items-baseline justify-between gap-1.5"><p className="text-sm font-bold text-slate-900">{number(s.emptyMiles)} empty mi {s.current && <span className="text-xs font-semibold text-orange-800">· Current</span>}</p><p className="break-all text-sm font-bold text-slate-950 tabular-nums">{money(s.cost)}</p></div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true"><div className="h-full rounded-full bg-orange-500" style={{ width: s.cost / scenarioMax * 100 + "%" }} /></div>
                  <p className={"mt-1.5 text-xs font-bold " + profitColor(s.profit)}>Modeled profit: {money(s.profit)}</p>
                </div>
              ))}
            </div> : <p className="mt-4 text-sm text-slate-600">Complete the inputs to compare mileage scenarios.</p>}
          </section>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={copyEstimate} disabled={!r} className={"inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 font-bold text-slate-950 hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50 " + focus}>{copyStatus === "Estimate copied." ? <Check aria-hidden="true" size={18} /> : <Clipboard aria-hidden="true" size={18} />} Copy estimate</button>
          <p aria-live="polite" role="status" className="text-sm font-medium text-slate-700">{copyStatus}</p>
        </div>
        <p className="text-xs leading-5 text-slate-600">Calculations stay in your browser. The calculator does not submit or store your entered values.</p>
      </div>
    </section>
  );
}
