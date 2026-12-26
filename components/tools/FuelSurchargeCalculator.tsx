"use client";

import { useState } from "react";
import { ArrowUpRight, Calculator, Check, Clipboard, Fuel, Gauge, RotateCcw, Route, SlidersHorizontal, Wallet } from "lucide-react";
import { actualExample, benchmarkScenarios, calculateSurcharge, compareActualFuel, contractExample, settlementDifference, type ActualInputs, type BelowBase, type ContractInputs, type Rounding } from "@/lib/fuel-surcharge-calculator";

type ContractFields = Record<"benchmark" | "basePrice" | "contractMpg" | "contractMiles", string>;
type ActualFields = Record<keyof ActualInputs, string>;
const contractDefaults: ContractFields = { benchmark: String(contractExample.benchmark), basePrice: String(contractExample.basePrice), contractMpg: String(contractExample.contractMpg), contractMiles: String(contractExample.contractMiles) };
const actualDefaults: ActualFields = { netDiesel: String(actualExample.netDiesel), actualMpg: String(actualExample.actualMpg), allMiles: String(actualExample.allMiles) };
const parse = (value: string) => value.trim() === "" ? NaN : Number(value);
const currency = (value: number, digits = 2) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value);
const number = (value: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
const signed = (value: number) => (value >= 0.005 ? "+" : "") + currency(value);
const roundingLabels: Record<Rounding,string> = { total: "Round final total only", cent: "Nearest cent per mile", "tenth-cent": "Nearest tenth of a cent per mile" };
const inputClass = "min-h-12 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-base font-bold tabular-nums text-slate-950 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200";
function Field({ label, id, value, onChange, unit, step = "0.01", hint, min = "0", optional = false }: {label: string; id:string; value:string; onChange:(v:string)=>void; unit:string; step?:string; hint?:string; min?:string; optional?:boolean}) {
  return <div className="min-w-0"><label htmlFor={id} className="block text-sm font-bold text-slate-800">{label}{optional && <span className="ml-1 text-xs font-normal text-slate-500">(optional)</span>}</label>
    <div className="relative mt-2"><input id={id} type="number" inputMode="decimal" step={step} min={min} value={value} onChange={e=>onChange(e.target.value)} className={inputClass + " pr-20"} aria-describedby={hint? id+"-hint":undefined} placeholder={optional?"Not entered":undefined}/><span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs font-semibold text-slate-500">{unit}</span></div>
    {hint && <p id={id+"-hint"} className="mt-1.5 text-xs leading-5 text-slate-500">{hint}</p>}
  </div>;
}
function Metric({label,value,detail}: {label:string;value:string;detail?:string}) {
  return <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:p-4"><p className="text-xs font-medium leading-5 text-slate-300">{label}</p><p className="mt-1 break-words text-xl font-black tabular-nums text-white sm:text-2xl">{value}</p>{detail&&<p className="mt-1 text-xs leading-5 text-slate-400">{detail}</p>}</div>;
}
function Detail({label,value}:{label:string;value:string}) {
  return <div className="flex items-start justify-between gap-3 border-b border-slate-200 py-2.5 last:border-0"><dt className="min-w-0 flex-1 text-sm leading-5 text-slate-600">{label}</dt><dd className="max-w-[52%] shrink-0 break-words text-right text-sm font-bold tabular-nums text-slate-950">{value}</dd></div>;
}
const cardClass = "min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6";

export default function FuelSurchargeCalculator() {
  const [contract,setContract] = useState(contractDefaults);
  const [actual,setActual] = useState(actualDefaults);
  const [rounding,setRounding] = useState<Rounding>(contractExample.rounding);
  const [belowBase,setBelowBase] = useState<BelowBase>(contractExample.belowBase);
  const [paid,setPaid] = useState("");
  const [compare,setCompare] = useState(true);
  const [copyStatus,setCopyStatus] = useState("");
  const input: ContractInputs = { benchmark:parse(contract.benchmark),basePrice:parse(contract.basePrice),contractMpg:parse(contract.contractMpg),contractMiles:parse(contract.contractMiles),rounding,belowBase };
  const {result,error} = calculateSurcharge(input);
  const actualInput:ActualInputs={netDiesel:parse(actual.netDiesel),actualMpg:parse(actual.actualMpg),allMiles:parse(actual.allMiles)};
  const actualOutcome = result && compare ? compareActualFuel(actualInput,input.basePrice,result.total) : null;
  const a = actualOutcome?.result;
  const audit = result ? settlementDifference(result.total,paid.trim()===""?null:parse(paid)) : null;
  const scenarios=result?benchmarkScenarios(input):[];
  const maxScenario=Math.max(1,...scenarios.map(s=>Math.abs(s.total)));
  const rateDigits=rounding==="cent"?2:rounding==="tenth-cent"?3:5;
  const rateText=(x:number)=>currency(x,rateDigits);
  const update=(key:keyof ContractFields,value:string)=>{setContract(prev=>({...prev,[key]:value}));setCopyStatus("");};
  const updateActual=(key:keyof ActualFields,value:string)=>{setActual(prev=>({...prev,[key]:value}));setCopyStatus("");};
  function reset(){setContract(contractDefaults);setActual(actualDefaults);setRounding(contractExample.rounding);setBelowBase(contractExample.belowBase);setPaid("");setCompare(true);setCopyStatus("");}
  async function copy(){
    if(!result)return;
    const lines=["ONENESS TRANSPORT LLC — Fuel surcharge estimate",`Reference diesel: ${currency(input.benchmark,3)}/gal; base: ${currency(input.basePrice,3)}/gal`,`Contract: ${number(input.contractMiles)} miles at ${number(input.contractMpg)} MPG`,`Rounding: ${roundingLabels[rounding]}; below base: ${belowBase==="zero"?"zero floor":"signed adjustment"}`,`Applied rate (display): ${rateText(result.applicableRate)}/mi; expected total: ${currency(result.total)}`];
    if(a)lines.push(`Estimated trip fuel cost: ${currency(a.fuelCost)}; surcharge less fuel-price variance: ${signed(a.surchargeLessVariance)}`);
    if(audit?.result!==null && audit?.result!==undefined)lines.push(`Expected minus paid: ${signed(audit.result)}`);
    lines.push("Planning estimate only; use the written contract. https://www.onenesstransport.com/tools/fuel-surcharge-calculator");
    try{await navigator.clipboard.writeText(lines.join("\n"));setCopyStatus("Estimate copied.");}catch{setCopyStatus("Could not copy automatically. You can select and copy the results on this page.");}
  }
  return <section aria-labelledby="fuel-dashboard" className="bg-slate-100 px-4 pb-12 sm:px-6 sm:pb-16">
    <div className="mx-auto max-w-6xl">
      <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 text-white shadow-xl">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_95%_0%,rgba(249,115,22,0.19),transparent_55%)]"/>
        <div className="relative p-4 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-300"><Fuel aria-hidden="true" size={23}/></span><div><h2 id="fuel-dashboard" className="text-lg font-black sm:text-xl">Fuel surcharge dashboard</h2><p className="text-xs leading-5 text-slate-400 sm:text-sm">Updates as you enter your contract terms.</p></div></div>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-600 px-3 text-sm font-bold text-slate-200 hover:border-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400" onClick={reset}><RotateCcw aria-hidden="true" size={16}/> Reset example</button></div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.35fr] lg:items-center">
            <div className="min-w-0 rounded-2xl border border-orange-500/30 bg-orange-500/[0.08] p-4 sm:p-6">
              <p className="text-sm font-bold text-orange-200">Expected fuel surcharge</p>
              <p aria-live="polite" aria-atomic="true" aria-label={result ? "Expected fuel surcharge: "+currency(result.total):"Fuel surcharge unavailable"} className={`mt-2 break-words text-3xl font-black leading-tight tracking-tight tabular-nums sm:text-5xl ${result && result.total < 0 ? "text-rose-300" : "text-orange-300"}`}>{result?currency(result.total):"—"}</p>
              <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm">{result?.floorApplied?"Zero floor applied.":result&&result.total<0?"Signed downward adjustment.":"Contract estimate, not a freight quote."}</p>
            </div>
            <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3">
              <Metric label="Surcharge per mile" value={result?rateText(result.applicableRate):"—"} detail="Per contract mile"/>
              <Metric label="Diesel price difference" value={result?currency(result.difference,3):"—"} detail="Benchmark minus base / gal"/>
              <Metric label="Billable miles" value={result?number(input.contractMiles):"—"} detail="Contract mileage"/>
              <Metric label="Estimated fuel expense" value={a?currency(a.fuelCost):"—"} detail={compare?"All truck miles":"Comparison disabled"}/>
            </div>
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-400">Starting figures are hypothetical, not live diesel prices or recommended pricing terms. Change them to match your agreement.</p>
        </div>
      </div>
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <div className="min-w-0 space-y-5">
          <section className={cardClass} aria-labelledby="contract-heading">
            <div className="flex items-center gap-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700"><Calculator aria-hidden="true" size={21}/></span><div><h3 id="contract-heading" className="text-lg font-black text-slate-950">Contract inputs</h3><p className="text-sm text-slate-600">Use the agreed benchmark and mileage.</p></div></div>
            <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
              <Field id="fsc-benchmark" label="Reference diesel price" value={contract.benchmark} onChange={v=>update("benchmark",v)} unit="$/gal" step="0.001" hint="Enter the published price for the agreed region and week."/>
              <Field id="fsc-basePrice" label="Base diesel price" value={contract.basePrice} onChange={v=>update("basePrice",v)} unit="$/gal" step="0.001" hint="The base price named in your agreement."/>
              <Field id="fsc-contractMpg" label="Contract MPG factor" value={contract.contractMpg} onChange={v=>update("contractMpg",v)} unit="MPG" step="0.1" min="0.1" hint="Agreed fuel economy, not necessarily your truck’s MPG."/>
              <Field id="fsc-contractMiles" label="Surcharge mileage" value={contract.contractMiles} onChange={v=>update("contractMiles",v)} unit="mi" step="1" min="0.01" hint="Use the miles eligible for surcharge under the contract."/>
            </div>
            <a className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-orange-700 underline underline-offset-4 hover:text-orange-900" href="https://www.eia.gov/petroleum/gasdiesel/" target="_blank" rel="noopener noreferrer">Check official EIA diesel prices <ArrowUpRight aria-hidden="true" size={16}/></a>
            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className="flex items-center gap-2 font-bold text-slate-950"><SlidersHorizontal aria-hidden="true" size={18} className="text-orange-700"/> Contract calculation rules</div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="min-w-0"><label htmlFor="fsc-rounding" className="text-sm font-bold text-slate-800">Rounding method</label><select id="fsc-rounding" value={rounding} onChange={e=>{setRounding(e.target.value as Rounding);setCopyStatus("");}} className={inputClass+" mt-2 text-sm"}><option value="total">Final total only</option><option value="cent">Nearest cent / mile</option><option value="tenth-cent">Nearest 0.1¢ / mile</option></select></div>
                <div className="min-w-0"><label htmlFor="fsc-belowBase" className="text-sm font-bold text-slate-800">When diesel is below base</label><select id="fsc-belowBase" value={belowBase} onChange={e=>{setBelowBase(e.target.value as BelowBase);setCopyStatus("");}} className={inputClass+" mt-2 text-sm"}><option value="zero">Floor at $0</option><option value="signed">Allow negative adjustment</option></select></div>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">Select the actual contract rule. Tiered schedules, caps and special minimums are not modeled.</p>
            </div>
            {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-800">{error}</p>}
            {result&&<div className="mt-5 rounded-xl bg-orange-50 p-4 lg:hidden"><p className="text-xs font-bold text-orange-900">Updated expected surcharge</p><p className="mt-1 break-words text-2xl font-black tabular-nums text-slate-950">{currency(result.total)}</p></div>}
          </section>
          <section className={cardClass} aria-labelledby="actual-heading">
            <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700"><Gauge aria-hidden="true" size={21}/></span><div><h3 id="actual-heading" className="text-lg font-black text-slate-950">Compare your fuel costs</h3><p className="text-sm text-slate-600">Optional trip estimate</p></div></div><label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" checked={compare} onChange={e=>{setCompare(e.target.checked);setCopyStatus("");}} className="size-5 accent-orange-600"/> Include</label></div>
            {compare&&<><div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
              <Field id="fsc-netDiesel" label="Net diesel price" value={actual.netDiesel} onChange={v=>updateActual("netDiesel",v)} unit="$/gal" step="0.001" hint="Estimated net price after discounts and applicable fees."/>
              <Field id="fsc-actualMpg" label="Estimated actual MPG" value={actual.actualMpg} onChange={v=>updateActual("actualMpg",v)} unit="MPG" step="0.1" min="0.1"/>
              <Field id="fsc-allMiles" label="All trip miles" value={actual.allMiles} onChange={v=>updateActual("allMiles",v)} unit="mi" step="1" min="0.01" hint="Include loaded and empty miles."/>
            </div>{actualOutcome?.error&&<p role="alert" className="mt-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-800">{actualOutcome.error}</p>}</>}
          </section>
          <section className={cardClass} aria-labelledby="settlement-heading">
            <div className="flex items-center gap-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700"><Wallet aria-hidden="true" size={21}/></span><div><h3 id="settlement-heading" className="text-lg font-black text-slate-950">Settlement check</h3><p className="text-sm text-slate-600">Compare the expected and paid amounts.</p></div></div>
            <div className="mt-4"><Field id="fsc-paid" label="Surcharge actually paid" optional value={paid} onChange={v=>{setPaid(v);setCopyStatus("");}} unit="$" min="-10000000000" hint="Use the separate surcharge line, before factoring or unrelated deductions."/></div>
            {audit?.error&&<p role="alert" className="mt-3 text-sm font-semibold text-rose-700">{audit.error}</p>}
            {audit?.result!==null&&audit?.result!==undefined&&<div className="mt-4 rounded-xl bg-slate-100 p-4"><p className="text-sm font-semibold text-slate-600">Expected minus paid</p><p aria-live="polite" aria-label={"Settlement difference: "+signed(audit.result)} className={`mt-1 break-words text-2xl font-black tabular-nums ${audit.result===0?"text-emerald-700":"text-slate-950"}`}>{signed(audit.result)}</p><p className="mt-1 text-xs leading-5 text-slate-600">{audit.result===0?"Amounts match.":audit.result>0?"Paid is below the modeled amount; check the written terms.":"Paid is above the modeled amount; check the settlement."}</p></div>}
          </section>
        </div>
        <div className="min-w-0 space-y-5">
          <section className={cardClass} aria-labelledby="breakdown-heading">
            <h3 id="breakdown-heading" className="text-lg font-black text-slate-950">How the surcharge adds up</h3>
            {result?<><div className="mt-4 rounded-xl border border-orange-200 bg-orange-50 p-4"><p className="text-xs font-semibold text-orange-900">Price difference ÷ contract MPG</p><p className="mt-2 break-words text-xl font-black tabular-nums text-slate-950">{currency(result.difference,3)} ÷ {number(input.contractMpg)} = {currency(result.rawRate,5)}</p><p className="mt-1 text-xs leading-5 text-slate-600">Raw per-mile rate (displayed to 5 decimal places)</p></div><dl className="mt-3"><Detail label="Applicable rate per mile" value={rateText(result.applicableRate)}/><Detail label="Contract miles" value={number(input.contractMiles)}/><Detail label="Rounding" value={roundingLabels[rounding]}/><Detail label="Expected surcharge" value={currency(result.total)}/></dl><p className="mt-3 text-xs leading-5 text-slate-500">{rounding==="total"?"The calculation retains full rate precision until the final total is rounded to cents.":"The selected rate is rounded first, then multiplied by mileage; the total is rounded to cents."}</p></>:<p className="mt-4 text-sm text-slate-600">Complete the contract fields to see the breakdown.</p>}
          </section>
          {compare&&<section className={cardClass} aria-labelledby="comparison-heading"><div className="flex items-center gap-2"><Route aria-hidden="true" className="text-orange-700" size={21}/><h3 id="comparison-heading" className="text-lg font-black text-slate-950">Fuel-price variance check</h3></div>
            {a&&result?<><dl className="mt-3"><Detail label="Estimated gallons" value={number(a.gallons)+" gal"}/><Detail label="Estimated fuel expense" value={currency(a.fuelCost)}/><Detail label="Fuel cost / all miles" value={currency(a.fuelCostPerMile,3)}/><Detail label="Estimated fuel expense at base price" value={currency(a.baseFuelCost)}/><Detail label="Fuel-price variance vs. base" value={signed(a.fuelVariance)}/></dl>
            <div className={`mt-4 rounded-xl p-4 ${a.surchargeLessVariance>=-0.005?"bg-emerald-50":"bg-rose-50"}`}><p className="text-sm font-semibold text-slate-700">Expected surcharge minus fuel-price variance</p><p aria-live="polite" aria-label={"Fuel variance difference: "+signed(a.surchargeLessVariance)} className={`mt-1 break-words text-2xl font-black tabular-nums ${a.surchargeLessVariance>=-0.005?"text-emerald-800":"text-rose-800"}`}>{signed(a.surchargeLessVariance)}</p><p className="mt-1 text-xs leading-5 text-slate-600">Positive indicates above the modeled price variance; negative indicates below it. This is not net trip profit.</p></div>
            <p className="mt-3 text-xs leading-5 text-slate-500">Both fuel estimates use all trip miles and estimated actual MPG. The base-price comparison does not establish what linehaul actually covers.</p></>:<p className="mt-4 text-sm text-slate-600">Enter valid contract and estimated trip data to compare.</p>}
          </section>}
          <section className={cardClass} aria-labelledby="sensitivity-heading"><h3 id="sensitivity-heading" className="text-lg font-black text-slate-950">What if diesel prices change?</h3><p className="mt-1 text-sm leading-6 text-slate-600">Hypothetical benchmark changes; all other contract terms stay fixed.</p>
            {scenarios.length>0?<div className="mt-5 space-y-4">{scenarios.map(s=><div key={s.delta} className="min-w-0"><div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-sm"><div className="flex items-baseline gap-2"><span className="font-bold tabular-nums text-slate-950">{currency(s.benchmark,3)}/gal</span><span className={`text-xs ${s.delta===0?"font-bold text-orange-700":"text-slate-500"}`}>{s.delta===0?"Entered":signed(s.delta)}</span></div><span className="break-words font-bold tabular-nums text-slate-950">{currency(s.total)}</span></div><div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true"><div className={`h-full rounded-full ${s.total<0?"bg-rose-500":s.delta===0?"bg-orange-500":"bg-slate-400"}`} style={{width:(Math.abs(s.total)/maxScenario*100)+"%"}}/></div><p className="mt-1 text-xs tabular-nums text-slate-500">{rateText(s.rate)}/mi</p></div>)}</div>:<p className="mt-4 text-sm text-slate-600">Enter valid contract inputs to see scenarios.</p>}
            <p className="mt-4 text-xs leading-5 text-slate-500">Bars show absolute surcharge magnitude; negative adjustments display in red. Scenarios are not fuel-price forecasts.</p>
          </section>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"><button type="button" onClick={()=>void copy()} disabled={!result} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">{copyStatus==="Estimate copied."?<Check aria-hidden="true" size={18}/>:<Clipboard aria-hidden="true" size={18}/>} Copy estimate</button><p role="status" className="mt-2 text-sm text-slate-600">{copyStatus}</p><p className="mt-2 text-xs leading-5 text-slate-500">Calculations run in your browser. This calculator does not submit or store your inputs.</p></div>
        </div>
      </div>
    </div>
  </section>;
}
