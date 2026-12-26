"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, Calculator, ChartNoAxesCombined, Clipboard, Fuel, RotateCcw, Route, Truck, Wallet } from "lucide-react";
import { calculateTripProfit, roundMinimum, tripExample, type TripInputs, type TripResult } from "@/lib/trucking-trip-profit-calculator";

type FieldKey = keyof TripInputs;
type Fields = Record<FieldKey, string>;
type Field = { key: FieldKey; label: string; unit: string; step: string; hint?: string };
const groups = [
  {
    title: "Route & time", icon: Route, description: "Count the miles and time for this load, including empty travel and waiting.",
    fields: [
      { key: "loadedMiles", label: "Loaded miles", unit: "mi", step: "1" },
      { key: "emptyMiles", label: "Deadhead / empty miles", unit: "mi", step: "1" },
      { key: "tripDays", label: "Total trip time", unit: "days", step: "0.1", hint: "Include pickup, delivery, waiting and repositioning time." },
    ],
  },
  {
    title: "Freight revenue", icon: Wallet, description: "Use confirmed or expected amounts only. An all-in quote can go under linehaul.",
    fields: [
      { key: "linehaul", label: "Linehaul / all-in quote", unit: "$", step: "0.01" },
      { key: "fuelSurcharge", label: "Separate fuel surcharge", unit: "$", step: "0.01", hint: "Enter zero if included in the quote." },
      { key: "accessorials", label: "Other freight revenue", unit: "$", step: "0.01", hint: "Only expected separate detention, stop pay etc." },
    ],
  },
  {
    title: "Fuel & trip expenses", icon: Fuel, description: "Fuel, wear and other costs apply to all miles, including deadhead.",
    fields: [
      { key: "dieselPrice", label: "Diesel price", unit: "$/gal", step: "0.01" },
      { key: "mpg", label: "Fuel economy", unit: "MPG", step: "0.1" },
      { key: "maintenancePerMile", label: "Maintenance & tires", unit: "$/mi", step: "0.01" },
      { key: "otherPerMile", label: "Other mileage costs", unit: "$/mi", step: "0.01", hint: "DEF or other reserves, excluding tolls entered below." },
      { key: "tolls", label: "Tolls", unit: "$", step: "0.01" },
      { key: "otherTripCosts", label: "Other direct expenses", unit: "$", step: "0.01", hint: "Unreimbursed parking, meal or other trip costs." },
    ],
  },
  {
    title: "Overhead & profit goal", icon: Truck, description: "Allocate fixed costs and compensation to this trip without counting the same cost twice.",
    fields: [
      { key: "overheadPerDay", label: "Allocated fixed costs", unit: "$/day", step: "0.01", hint: "Truck, trailer, insurance and other fixed costs per planning day." },
      { key: "driverPayPerDay", label: "Owner / driver pay", unit: "$/day", step: "0.01", hint: "Your compensation budget, separate from profit." },
      { key: "feePercent", label: "Revenue-based fees", unit: "%", step: "0.1", hint: "Factoring or similar fees as a share of total revenue." },
      { key: "marginPercent", label: "Target profit margin", unit: "%", step: "0.1", hint: "Desired surplus as a percentage of gross revenue." },
    ],
  },
] satisfies { title: string; icon: typeof Route; description: string; fields: Field[] }[];

const toFields = (values: TripInputs): Fields => Object.fromEntries(Object.entries(values).map(([k, v]) => [k, String(v)])) as Fields;
const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 2 }).format(value === 0 ? 0 : value);
const number = (value: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
const pct = (value: number | null) => value === null ? "—" : number(value) + "%";
const minimum = (value: number) => money(roundMinimum(value));

function Metric({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/10 bg-white/[0.06] p-3 sm:p-4">
      <p className="text-xs font-semibold leading-5 text-slate-300 sm:text-sm">{label}</p>
      <p className="mt-1 break-words text-lg font-black tabular-nums text-white sm:text-2xl">{value}</p>
      {detail && <p className="mt-1 text-xs leading-5 text-slate-400">{detail}</p>}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="flex items-start justify-between gap-4 border-b border-slate-200 py-3 last:border-0"><dt className="min-w-0 flex-1 text-sm leading-5 text-slate-600">{label}</dt><dd className="max-w-[48%] shrink-0 break-words text-right font-bold tabular-nums text-slate-950">{value}</dd></div>;
}

function ExpenseBreakdown({ result: r }: { result: TripResult }) {
  const items = [
    { label: "Diesel", value: r.fuel, color: "bg-orange-500" },
    { label: "Maintenance & tires", value: r.maintenance, color: "bg-amber-400" },
    { label: "Other mileage costs", value: r.otherMileage, color: "bg-sky-500" },
    { label: "Tolls & direct expenses", value: r.directCosts, color: "bg-violet-500" },
    { label: "Fixed overhead", value: r.overhead, color: "bg-blue-700" },
    { label: "Owner / driver pay", value: r.driverPay, color: "bg-teal-500" },
    { label: "Revenue-based fees", value: r.fees, color: "bg-slate-500" },
  ];
  return (
    <section aria-labelledby="expense-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-orange-100 p-2.5 text-orange-700"><ChartNoAxesCombined className="h-5 w-5" aria-hidden="true" /></div>
        <div><h3 id="expense-title" className="text-lg font-black text-slate-950">Expense breakdown</h3><p className="text-sm text-slate-500">Share of total estimated expenses</p></div>
      </div>
      <p className="mt-5 text-3xl font-black tabular-nums text-slate-950 break-words">{money(r.totalExpenses)}</p>
      <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
        {items.map(item => <div key={item.label} className={item.color} style={{ width: r.totalExpenses > 0 ? item.value / r.totalExpenses * 100 + "%" : "0%" }} />)}
      </div>
      <dl className="mt-4 space-y-3">
        {items.map(item => <div key={item.label} className="flex items-start justify-between gap-3">
          <dt className="flex min-w-0 items-start gap-2 text-sm leading-5 text-slate-600"><span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-sm ${item.color}`} />{item.label}</dt>
          <dd className="min-w-0 break-words text-right text-sm font-bold tabular-nums text-slate-950">{money(item.value)}</dd>
        </div>)}
      </dl>
    </section>
  );
}

export default function TruckingTripProfitCalculator() {
  const [fields, setFields] = useState<Fields>(() => toFields(tripExample));
  const [copyStatus, setCopyStatus] = useState("");
  const input = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.trim() === "" ? NaN : Number(value)])) as TripInputs;
  const { result: r, error } = calculateTripProfit(input);
  const profitColor = r && r.profit < 0 ? "text-rose-300" : "text-emerald-300";
  const isExample = Object.keys(tripExample).every(key => Number(fields[key as FieldKey]) === tripExample[key as FieldKey]);

  function reset() { setFields(toFields(tripExample)); setCopyStatus(""); }
  async function copyResults() {
    if (!r) return;
    try {
      await navigator.clipboard.writeText([
        "Oneness Transport | Trip profit estimate",
        "Total miles: " + number(r.totalMiles) + " (" + pct(r.deadheadPercent) + " deadhead)",
        "Gross revenue: " + money(r.revenue),
        "Total expenses: " + money(r.totalExpenses),
        "Estimated operating surplus before tax: " + money(r.profit),
        "Estimated profit margin: " + pct(r.profitMargin),
        "Profit per day: " + money(r.profitPerDay),
        "Break-even total revenue: " + minimum(r.breakEvenRevenue),
        "Target total revenue: " + minimum(r.targetRevenue),
        "https://www.onenesstransport.com/tools/trucking-trip-profit-calculator",
        "Planning estimate based on entered assumptions; not a quote.",
      ].join("\n"));
      setCopyStatus("Results copied.");
    } catch { setCopyStatus("Copy unavailable in this browser."); }
  }

  return (
    <section id="calculator" className="scroll-mt-36 bg-slate-100 px-4 py-6 sm:px-6 sm:py-12" aria-labelledby="calculator-title">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="calculator-title" className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Trip profit dashboard</h2>
            <p className="mt-1 text-sm text-slate-600">Change any value to update the estimate instantly.</p>
          </div>
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-orange-700"><RotateCcw aria-hidden="true" className="size-4" />Reset example</button>
        </div>
        <div className="mt-5 overflow-hidden rounded-3xl bg-slate-950 p-5 text-white shadow-xl sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-sm font-semibold text-slate-300"><span className="size-2 rounded-full bg-orange-400" aria-hidden="true" />Estimated trip operating surplus</p>
              <p aria-live="polite" aria-label={r ? `Estimated trip operating surplus: ${money(r.profit)}` : "Estimate unavailable"} className={`mt-3 break-words text-4xl font-black tracking-tight tabular-nums sm:text-6xl ${profitColor}`}>{r ? money(r.profit) : "—"}</p>
              <p className="mt-2 text-sm text-slate-400">{r ? (r.profit < 0 ? "Estimated loss before tax" : r.profit === 0 ? "Estimated break-even before tax" : "After entered expenses and owner / driver pay, before tax") : "Complete the required fields."}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-orange-500/15 px-3 py-1.5 text-xs font-bold text-orange-300">{isExample ? "Illustrative example" : "Your estimate"}</span>
              <ChartNoAxesCombined aria-hidden="true" className="hidden size-10 text-orange-400 sm:block" />
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            <Metric label="Gross revenue" value={r ? money(r.revenue) : "—"} />
            <Metric label="Total expenses" value={r ? money(r.totalExpenses) : "—"} />
            <Metric label="Profit margin" value={r ? pct(r.profitMargin) : "—"} detail="Share of gross revenue" />
            <Metric label="Profit per day" value={r ? money(r.profitPerDay) : "—"} />
          </div>
          {r && <div className="mt-5 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 sm:text-sm"><span>Loaded miles: <strong className="text-white">{number(input.loadedMiles)}</strong></span><span>Deadhead: <strong className="text-white">{number(input.emptyMiles)} mi · {pct(r.deadheadPercent)}</strong></span></div>
            <div className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-slate-600" aria-hidden="true"><div className="bg-orange-500" style={{ width: (100 - r.deadheadPercent) + "%" }} /><div className="bg-slate-500" style={{ width: r.deadheadPercent + "%" }} /></div>
          </div>}
        </div>
        {error && <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">{error}</p>}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="min-w-0 space-y-4">
            {groups.map(group => {
              const Icon = group.icon;
              return (
                <fieldset key={group.title} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                  <legend className="sr-only">{group.title}</legend>
                  <div className="flex items-start gap-3"><div className="shrink-0 rounded-xl bg-orange-100 p-2.5 text-orange-700"><Icon aria-hidden="true" className="size-5" /></div><div><h3 className="text-lg font-black text-slate-950">{group.title}</h3><p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">{group.description}</p></div></div>
                  <div className="mt-5 grid grid-cols-2 items-start gap-x-3 gap-y-4 sm:gap-x-5">
                    {group.fields.map(field => {
                      const id = "trip-" + field.key;
                      return <div className="min-w-0" key={field.key}>
                        <label htmlFor={id} className="block text-xs font-bold leading-5 text-slate-800 sm:text-sm">{field.label}</label>
                        <div className="mt-1.5 flex min-w-0 items-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-2 focus-within:border-orange-600 focus-within:ring-2 focus-within:ring-orange-200 sm:px-3">
                          <input id={id} type="number" inputMode="decimal" min="0" max="1000000000" step={field.step} value={fields[field.key]} aria-describedby={field.hint ? id + "-hint" : undefined} onChange={e => { setFields(old => ({ ...old, [field.key]: e.target.value })); setCopyStatus(""); }} className="w-full min-w-0 bg-transparent py-3 text-base font-bold tabular-nums text-slate-950 outline-none" />
                          <span aria-hidden="true" className="shrink-0 text-[11px] font-semibold text-slate-500 sm:text-xs">{field.unit}</span>
                        </div>
                        {field.hint && <p id={id + "-hint"} className="mt-1.5 text-[11px] leading-4 text-slate-500 sm:text-xs sm:leading-5">{field.hint}</p>}
                      </div>;
                    })}
                  </div>
                </fieldset>
              );
            })}
            <a href="#trip-details" className="flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800 lg:hidden">View detailed results <ArrowDown aria-hidden="true" className="size-4" /></a>
          </div>
          <div id="trip-details" className="min-w-0 scroll-mt-36 space-y-4">
            {r ? <>
              <div className="rounded-2xl bg-slate-950 p-5 text-white lg:hidden">
                <p className="text-sm font-semibold text-slate-300">Estimated trip operating surplus</p>
                <p className={`mt-2 break-words text-3xl font-black tabular-nums ${profitColor}`}>{money(r.profit)}</p>
                <p className="mt-1 text-xs text-slate-400">Before tax · {pct(r.profitMargin)} profit margin</p>
              </div>
              <section aria-labelledby="rates-title" className="relative overflow-hidden rounded-2xl border border-orange-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3"><div className="rounded-xl bg-orange-100 p-2.5 text-orange-700"><Calculator aria-hidden="true" className="size-5" /></div><div><h3 id="rates-title" className="text-lg font-black text-slate-950">Rate analysis</h3><p className="text-sm text-slate-500">Compare your offer to your costs</p></div></div>
                <div className="mt-5 rounded-2xl bg-orange-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-orange-800">Target all-in freight revenue</p>
                  <p className="mt-2 break-words text-3xl font-black tabular-nums text-slate-950">{minimum(r.targetRevenue)}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-orange-800"><ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />{minimum(r.targetRate)} / loaded mile at {number(input.marginPercent)}% target margin</p>
                </div>
                <dl className="mt-3">
                  <Detail label="Break-even total revenue" value={minimum(r.breakEvenRevenue)} />
                  <Detail label="Break-even per loaded mile" value={minimum(r.breakEvenRate)} />
                  <Detail label="Target linehaul after separate revenue" value={minimum(r.targetLinehaul)} />
                  <Detail label="Gross revenue / loaded mile" value={money(r.revenuePerLoadedMile)} />
                  <Detail label="Gross revenue / all miles" value={money(r.revenuePerTotalMile)} />
                  <Detail label="Profit / all miles" value={money(r.profitPerTotalMile)} />
                </dl>
                <p className="mt-3 text-xs leading-5 text-slate-500">Minimum required rates and revenue are rounded up. Target calculations assume the same route and costs.</p>
              </section>
              <ExpenseBreakdown result={r} />
              <section aria-labelledby="route-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 id="route-title" className="text-lg font-black text-slate-950">Trip snapshot</h3>
                <dl className="mt-2"><Detail label="Total miles" value={number(r.totalMiles) + " mi"} /><Detail label="Trip time" value={number(input.tripDays) + " days"} /><Detail label="Estimated diesel gallons" value={number(r.gallons) + " gal"} /><Detail label="Costs before revenue fees" value={money(r.operatingCosts)} /></dl>
                <button type="button" onClick={copyResults} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 font-bold text-slate-950 hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-orange-700"><Clipboard aria-hidden="true" className="size-4" /> Copy estimate</button>
                <p aria-live="polite" className="mt-2 text-center text-xs font-medium text-slate-600">{copyStatus}</p>
              </section>
            </> : <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">Enter valid trip details to see the rate analysis and expense breakdown.</div>}
          </div>
        </div>
        <p className="mt-5 text-xs leading-5 text-slate-500 sm:text-sm">Illustrative starting values, not real carrier records or market quotes. Calculations happen in your browser; the calculator does not submit or store your entries. Estimates exclude taxes and costs you do not enter.</p>
      </div>
    </section>
  );
}
