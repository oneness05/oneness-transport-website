"use client";

import { useState } from "react";
import { calculateTruckingCost, exampleInputs, roundRateUp, type CostInputs } from "../../lib/trucking-cost-calculator";

type FieldKey = keyof CostInputs;
type Fields = Record<FieldKey, string>;
type Field = { key: FieldKey; label: string; unit: string; step?: string; hint?: string; optional?: boolean };

const groups: { title: string; introduction: string; fields: Field[] }[] = [
  {
    title: "Mileage & fuel",
    introduction: "Use all business miles, including repositioning and deadhead.",
    fields: [
      { key: "loadedMiles", label: "Loaded miles", unit: "mi/month", step: "1" },
      { key: "emptyMiles", label: "Empty / deadhead miles", unit: "mi/month", step: "1" },
      { key: "dieselPrice", label: "Diesel price", unit: "$/gal", step: "0.01" },
      { key: "mpg", label: "Fuel economy", unit: "MPG", step: "0.1" },
    ],
  },
  {
    title: "Monthly fixed costs",
    introduction: "Enter amounts from your own budget or statements. Use zero when a category does not apply.",
    fields: [
      { key: "truckPayment", label: "Truck payment / lease", unit: "$/month" },
      { key: "trailerPayment", label: "Trailer payment / lease", unit: "$/month" },
      { key: "insurance", label: "Insurance", unit: "$/month" },
      { key: "otherFixed", label: "Other fixed costs", unit: "$/month", hint: "Permits, parking, subscriptions and other overhead" },
      { key: "driverPay", label: "Owner / driver compensation", unit: "$/month", hint: "Include your planned compensation once" },
    ],
  },
  {
    title: "Mileage costs & pricing",
    introduction: "Enter maintenance reserves and other mileage-based expenses without double counting.",
    fields: [
      { key: "maintenancePerMile", label: "Maintenance & tires", unit: "$/mi", step: "0.01" },
      { key: "otherPerMile", label: "Other variable costs", unit: "$/mi", step: "0.01", hint: "DEF, tolls and similar costs averaged per mile" },
      { key: "feePercent", label: "Revenue-based fees", unit: "%", step: "0.1", hint: "Factoring or other fees applied to gross revenue" },
      { key: "marginPercent", label: "Desired profit margin", unit: "%", step: "0.1", hint: "Operating surplus as a share of gross revenue" },
      { key: "plannedRate", label: "Planned all-in loaded rate", unit: "$/mi", step: "0.01", optional: true, hint: "Optional: estimate monthly revenue and surplus" },
    ],
  },
];

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 2 });
const wholeCurrency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const integer = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const fmt = (value: number) => currency.format(value);
const roundedRate = (value: number) => fmt(roundRateUp(value));

function exampleFields(): Fields {
  return Object.fromEntries(Object.entries(exampleInputs).map(([key, value]) => [key, value === null ? "" : String(value)])) as Fields;
}

function emptyFields(): Fields {
  return Object.fromEntries(Object.keys(exampleInputs).map((key) => [key, ""])) as Fields;
}

function parseFields(fields: Fields): CostInputs {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [
    key,
    value.trim() === "" ? (key === "plannedRate" ? null : NaN) : Number(value),
  ])) as CostInputs;
}

export default function TruckingCostCalculator() {
  const [fields, setFields] = useState<Fields>(exampleFields);
  const [isExample, setIsExample] = useState(true);
  const [copyStatus, setCopyStatus] = useState("");
  const { result, error } = calculateTruckingCost(parseFields(fields));

  function change(key: FieldKey, value: string) {
    setFields((old) => ({ ...old, [key]: value }));
    setIsExample(false);
    setCopyStatus("");
  }

  async function copyResults() {
    if (!result) return;
    const lines = [
      "ONENESS TRANSPORT — Trucking cost estimate",
      "https://www.onenesstransport.com/tools/trucking-cost-per-mile-calculator",
      "Total business miles: " + integer.format(result.totalMiles),
      "Monthly modeled costs before revenue-based fees: " + fmt(result.totalCost),
      "Operating cost per all mile before revenue-based fees: " + fmt(result.costPerMile),
      "Break-even rate per loaded mile: " + roundedRate(result.breakEvenRate),
      "Target rate per loaded mile: " + roundedRate(result.targetRate),
      "Target gross monthly revenue: " + fmt(result.targetRevenue),
      ...(result.projection ? ["Projected monthly operating surplus: " + fmt(result.projection.surplus)] : []),
      "Illustrative estimate using entered assumptions; not a freight quote.",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopyStatus("Results copied.");
    } catch {
      setCopyStatus("Copy unavailable in this browser. You can select and copy the displayed results.");
    }
  }

  const breakdown = result && [
    { label: "Fixed costs", value: result.fixedCost, color: "bg-slate-800" },
    { label: "Fuel", value: result.fuelCost, color: "bg-orange-500" },
    { label: "Maintenance & tires", value: result.maintenanceCost, color: "bg-sky-600" },
    { label: "Other mileage costs", value: result.otherMileageCost, color: "bg-emerald-600" },
  ];

  return (
    <section id="calculator" className="scroll-mt-44 bg-slate-100 px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-slate-950">Your monthly trucking budget</h2>
            <p className="mt-1 text-sm text-slate-600">{isExample ? "Illustrative sample numbers — replace them with your own." : "Results update as you change the inputs."}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { setFields(exampleFields()); setIsExample(true); setCopyStatus(""); }} className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Reset example</button>
            <button type="button" onClick={() => { setFields(emptyFields()); setIsExample(false); setCopyStatus(""); }} className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Clear inputs</button>
            <a href="#calculator-results" className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white lg:hidden">View results</a>
          </div>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.78fr)] xl:gap-8">
          <div className="space-y-5">
            {groups.map((group) => (
              <fieldset key={group.title} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <legend className="sr-only">{group.title}</legend>
                <h3 className="text-lg font-black text-slate-950">{group.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{group.introduction}</p>
                <div className="mt-5 grid gap-x-5 gap-y-5 sm:grid-cols-2">
                  {group.fields.map(({ key, label, unit, step = "0.01", hint, optional }) => (
                    <div key={key} className="min-w-0">
                      <label htmlFor={key} className="mb-2 block text-sm font-bold text-slate-800">{label}{optional && <span className="ml-1 font-normal text-slate-500">(optional)</span>}</label>
                      <div className="flex items-center overflow-hidden rounded-xl border border-slate-300 bg-white focus-within:border-orange-600 focus-within:ring-2 focus-within:ring-orange-200">
                        <input id={key} type="number" inputMode="decimal" min="0" step={step} value={fields[key]} onChange={(event) => change(key, event.target.value)} aria-describedby={hint ? key + "-unit " + key + "-hint" : key + "-unit"} className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-base font-semibold tabular-nums text-slate-950 outline-none" placeholder="0" />
                        <span id={key + "-unit"} className="shrink-0 whitespace-nowrap bg-slate-50 px-3 py-3 text-xs font-semibold text-slate-600">{unit}</span>
                      </div>
                      {hint && <p id={key + "-hint"} className="mt-1.5 text-xs leading-5 text-slate-600">{hint}</p>}
                    </div>
                  ))}
                </div>
              </fieldset>
            ))}
            <p className="text-sm leading-6 text-slate-600">The calculator processes values in your browser. It does not upload or save your entered costs. No account is required.</p>
          </div>

          <div id="calculator-results" className="min-w-0 scroll-mt-44 space-y-5 lg:sticky lg:top-32">
            <div className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-xl">
              <div className="border-b border-slate-800 p-6 sm:p-8">
                <p className="text-sm font-bold uppercase tracking-wider text-orange-400">Your calculated rates</p>
                <h3 className="mt-2 text-xl font-black">Know what you need to earn</h3>
                {result ? (
                  <>
                    <div className="mt-7 rounded-2xl border border-orange-400/40 bg-orange-400/10 p-5">
                      <p className="text-sm font-semibold text-orange-300">Target rate per loaded mile</p>
                      <p className="mt-2 break-words text-4xl font-black tracking-tight tabular-nums text-white sm:text-5xl">{roundedRate(result.targetRate)}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">Includes modeled costs, fees and your desired profit margin.</p>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="min-w-0 rounded-xl border border-slate-700 p-3.5">
                        <p className="text-xs font-medium text-slate-300">Loaded-mile break-even</p>
                        <p className="mt-2 break-words text-2xl font-black tabular-nums">{roundedRate(result.breakEvenRate)}</p>
                      </div>
                      <div className="min-w-0 rounded-xl border border-slate-700 p-3.5">
                        <p className="text-xs font-medium text-slate-300">Cost per all mile*</p>
                        <p className="mt-2 break-words text-2xl font-black tabular-nums">{fmt(result.costPerMile)}</p>
                      </div>
                    </div>
                    <dl className="mt-6 space-y-3 text-sm">
                      <ResultLine label="Total business miles" value={integer.format(result.totalMiles)} />
                      <ResultLine label="Deadhead share" value={result.deadheadPercent.toFixed(1) + "%"} />
                      <ResultLine label="Monthly costs*" value={wholeCurrency.format(result.totalCost)} />
                      <ResultLine label="Break-even gross revenue" value={wholeCurrency.format(result.breakEvenRevenue)} />
                      <ResultLine label="Target gross revenue" value={wholeCurrency.format(result.targetRevenue)} />
                    </dl>
                    <p className="mt-4 text-xs leading-5 text-slate-400">*Before revenue-based fees. Loaded-mile minimums are rounded upward to cents; monthly totals use unrounded calculations.</p>
                  </>
                ) : (
                  <div role="status" className="mt-6 rounded-xl bg-slate-900 p-5 text-sm leading-6 text-slate-200">{error}</div>
                )}
              </div>
              {result && <div className="px-6 py-5 sm:px-8">
                <button type="button" onClick={copyResults} className="w-full rounded-xl bg-orange-500 px-4 py-3 text-sm font-black text-slate-950 hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300">Copy my results</button>
                <p aria-live="polite" className="mt-2 text-center text-xs leading-5 text-slate-300">{copyStatus}</p>
              </div>}
            </div>
            {result && breakdown && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="font-black text-slate-950">Monthly cost breakdown</h3>
                {result.totalCost > 0 && <div aria-hidden="true" className="mt-4 flex h-3 overflow-hidden rounded-full bg-slate-200">
                  {breakdown.map((item) => <div key={item.label} className={item.color} style={{ width: (item.value / result.totalCost * 100) + "%" }} />)}
                </div>}
                <dl className="mt-4 space-y-3 text-sm">
                  {breakdown.map((item) => <div key={item.label} className="flex items-baseline justify-between gap-3">
                    <dt className="flex min-w-0 items-center gap-2 text-slate-600"><span aria-hidden="true" className={"inline-block h-2.5 w-2.5 shrink-0 rounded-full " + item.color} />{item.label}</dt>
                    <dd className="shrink-0 font-semibold tabular-nums text-slate-950">{wholeCurrency.format(item.value)}</dd>
                  </div>)}
                </dl>
              </div>
            )}
            {result?.projection && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="font-black text-slate-950">At your planned freight rate</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-3"><dt className="text-slate-600">Gross monthly revenue</dt><dd className="font-bold tabular-nums text-slate-950">{wholeCurrency.format(result.projection.revenue)}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-slate-600">Revenue-based fees</dt><dd className="font-bold tabular-nums text-slate-950">{wholeCurrency.format(result.projection.revenueFees)}</dd></div>
                </dl>
                <div className={"mt-5 rounded-xl p-4 " + (result.projection.surplus >= 0 ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-900")}>
                  <p className="text-sm font-semibold">Monthly operating {result.projection.surplus >= 0 ? "surplus" : "loss"}</p>
                  <p className="mt-1 break-words text-3xl font-black tabular-nums">{wholeCurrency.format(result.projection.surplus)}</p>
                  <p className="mt-1 text-xs">Before tax; {result.projection.margin === null ? "margin not defined at zero revenue" : result.projection.margin.toFixed(1) + "% of gross revenue"}.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ResultLine({ label, value }: { label: string; value: string }) {
  return <div className="flex items-baseline justify-between gap-3"><dt className="text-slate-300">{label}</dt><dd className="text-right font-bold tabular-nums text-white">{value}</dd></div>;
}
