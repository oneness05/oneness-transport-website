"use client";

import { useState } from "react";
import { Wallet, Truck, Calculator, ChartNoAxesCombined, CalendarDays, RotateCcw, Clipboard, Check, Download, ArrowDown, TrendingDown } from "lucide-react";
import { calculateTruckLoan, compareTruckLoan, summarizeLoanYears, loanScheduleCsv, truckLoanExample, loanComparisonExample, type TruckLoanInputs } from "@/lib/truck-payment-calculator";

type Fields = Record<keyof TruckLoanInputs,string>;
type Alternative = Record<keyof typeof loanComparisonExample,string>;
const stringify = <T extends Record<string,number>>(value:T) => Object.fromEntries(Object.entries(value).map(([k,v])=>[k,String(v)])) as Record<keyof T,string>;
const defaults=stringify(truckLoanExample), altDefaults=stringify(loanComparisonExample);
const parse=(value:string)=>value.trim()===""?NaN:Number(value);
const money=(value:number,digits=2)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:digits,maximumFractionDigits:digits}).format(Math.abs(value)<0.5*10**-digits?0:value);
const num=(v:number,digits=2)=>new Intl.NumberFormat("en-US",{maximumFractionDigits:digits}).format(v);
const signed=(v:number)=>(v>=.005?"+":"")+money(v);
const card="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6";
const focus="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500";
const diffColor=(v:number)=>v<-.005?"text-emerald-700":v>.005?"text-rose-700":"text-slate-950";

function Field({id,label,unit,value,onChange,hint,min="0",max,step="0.01"}:{id:string;label:string;unit:string;value:string;onChange:(value:string)=>void;hint?:string;min?:string;max?:string;step?:string}){
  return <div className="min-w-0">
    <label htmlFor={id} className="block text-sm font-bold leading-5 text-slate-800">{label}</label>
    <div className="relative mt-2"><input id={id} type="number" inputMode={step==="1"?"numeric":"decimal"} min={min} max={max} step={step} value={value} onChange={e=>onChange(e.target.value)} aria-describedby={hint?id+"-hint":undefined} className="min-h-12 w-full min-w-0 rounded-xl border border-slate-300 bg-white py-3 pl-3 pr-14 text-base font-bold tabular-nums text-slate-950 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-200"/>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-slate-500">{unit}</span></div>
    {hint&&<p id={id+"-hint"} className="mt-1.5 text-xs leading-5 text-slate-600">{hint}</p>}
  </div>;
}
function Metric({label,value,detail}:{label:string;value:string;detail:string}){
  return <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:p-4"><p className="text-xs font-semibold leading-5 text-slate-300">{label}</p><p className="mt-1 break-words text-xl font-black tabular-nums text-white sm:text-2xl">{value}</p><p className="mt-1 text-xs leading-5 text-slate-400">{detail}</p></div>;
}
function Detail({label,value}:{label:string;value:string}){
  return <div className="flex items-start justify-between gap-3 border-b border-slate-200 py-2.5 last:border-0"><dt className="min-w-0 flex-1 text-sm leading-5 text-slate-600">{label}</dt><dd className="max-w-[55%] shrink-0 break-words text-right text-sm font-bold tabular-nums text-slate-950">{value}</dd></div>;
}
export default function TruckPaymentCalculator(){
  const [fields,setFields]=useState<Fields>(defaults);
  const [alt,setAlt]=useState<Alternative>(altDefaults);
  const [scheduleMode,setScheduleMode]=useState<"standard"|"accelerated">("standard");
  const [showMonths,setShowMonths]=useState(false);
  const [copyStatus,setCopyStatus]=useState("");
  const i=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,parse(v)])) as TruckLoanInputs;
  const a=Object.fromEntries(Object.entries(alt).map(([k,v])=>[k,parse(v)])) as typeof loanComparisonExample;
  const {result:r,error}=calculateTruckLoan(i);
  const comparison=r?compareTruckLoan(i,a.annualRate,a.termMonths):null;
  const c=comparison?.result;
  const schedule=r?r[scheduleMode]:null;
  const years=schedule?summarizeLoanYears(schedule.rows):[];
  const field=(key:keyof Fields,label:string,unit:string,options:{hint?:string;min?:string;max?:string;step?:string}={})=><Field id={"truck-loan-"+key} label={label} unit={unit} value={fields[key]} onChange={v=>{setFields(p=>({...p,[key]:v}));setCopyStatus("");}} {...options}/>;
  const alternativeField=(key:keyof Alternative,label:string,unit:string,options:{hint?:string;min?:string;max?:string;step?:string}={})=><Field id={"loan-compare-"+key} label={label} unit={unit} value={alt[key]} onChange={v=>{setAlt(p=>({...p,[key]:v}));setCopyStatus("");}} {...options}/>;
  function reset(){setFields(defaults);setAlt(altDefaults);setScheduleMode("standard");setShowMonths(false);setCopyStatus("");}
  async function copyEstimate(){
    if(!r)return;
    const lines=[
      "ONENESS TRANSPORT LLC — Equipment payment estimate",
      `Truck ${money(i.truckPrice)}, trailer ${money(i.trailerPrice)}, financed costs ${money(i.financedCosts)}, down payment ${money(i.downPayment)}, cash-only costs ${money(i.cashCosts)}`,
      `Amount financed: ${money(r.loanAmount)}; cash at closing: ${money(r.cashAtClosing)}; fixed annual interest rate: ${num(i.annualRate,4)}%; term: ${num(i.termMonths)} months`,
      `Estimated regular monthly payment: ${money(r.standard.monthlyPayment)}; total modeled interest: ${money(r.standard.totalInterest)}; total purchase cash outlay: ${money(r.totalCashPaid)}`,
      `Extra monthly principal: ${money(i.extraMonthly)}; modeled monthly payment with extra: ${money(r.accelerated.monthlyPayment)}; payoff: ${num(r.accelerated.months)} months; interest saved: ${money(r.interestSaved)}`,
      ...(c?[`Alternative ${num(a.annualRate,4)}% for ${num(a.termMonths)} months: ${money(c.alternative.monthlyPayment)} monthly; interest difference: ${signed(c.interestDifference)}`]:[]),
      "Illustrative fixed-rate monthly amortization. Not a quote, approval, APR calculation or recommendation. Check lender terms, fees and prepayment rules. https://www.onenesstransport.com/tools/truck-payment-calculator",
    ];
    try{await navigator.clipboard.writeText(lines.join("\n"));setCopyStatus("Estimate copied.");}catch{setCopyStatus("Could not copy automatically. You can select and copy the results.");}
  }
  function downloadSchedule(){
    if(!schedule||schedule.rows.length===0)return;
    const href=URL.createObjectURL(new Blob([loanScheduleCsv(schedule.rows)],{type:"text/csv;charset=utf-8"}));
    const link=document.createElement("a");
    link.href=href;link.download="oneness-truck-payment-"+scheduleMode+".csv";
    document.body.appendChild(link);link.click();link.remove();
    window.setTimeout(()=>URL.revokeObjectURL(href),1000);
  }
  const maxCompare=c&&r?Math.max(1,r.standard.totalInterest,c.alternative.totalInterest):1;
  return <section aria-labelledby="loan-dashboard" className="bg-slate-100 px-4 pb-12 sm:px-6 sm:pb-16">
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 text-white shadow-xl">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.21),transparent_65%)]"/>
        <div className="relative p-4 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-300"><Wallet size={24} aria-hidden="true"/></span><div><h2 id="loan-dashboard" className="text-lg font-black sm:text-xl">Equipment financing dashboard</h2><p className="text-xs leading-5 text-slate-400 sm:text-sm">Model a truck, trailer or combined equipment loan.</p></div></div>
            <button type="button" onClick={reset} className={"inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-600 px-3 text-sm font-bold text-slate-200 hover:border-orange-400 "+focus}><RotateCcw size={16} aria-hidden="true"/> Reset example</button>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.35fr]">
            <div className="min-w-0 rounded-2xl border border-orange-500/30 bg-orange-500/[0.08] p-4 sm:p-6">
              <p className="text-sm font-bold text-orange-200">Estimated monthly payment</p>
              <p aria-live="polite" aria-atomic="true" aria-label={r?"Estimated monthly payment: "+money(r.standard.monthlyPayment):"Payment unavailable"} className="mt-2 break-words text-3xl font-black leading-tight tracking-tight text-orange-300 tabular-nums sm:text-5xl">{r?money(r.standard.monthlyPayment):"—"}</p>
              <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm">Regular principal and interest, without extra payments.</p>
              <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-white/10 pt-3"><span className="text-xs font-semibold text-slate-300">Payment / estimated mile</span><span className="break-words text-lg font-bold tabular-nums text-white">{r&&r.paymentPerMile!==null?money(r.paymentPerMile,3)+"/mi":"—"}</span></div>
            </div>
            <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3">
              <Metric label="Loan amount" value={r?money(r.loanAmount):"—"} detail="After down payment"/>
              <Metric label="Cash at closing" value={r?money(r.cashAtClosing):"—"} detail="Down payment + cash costs"/>
              <Metric label="Total interest" value={r?money(r.standard.totalInterest):"—"} detail="Regular payment plan"/>
              <Metric label="Total cash outlay" value={r?money(r.totalCashPaid):"—"} detail="Closing cash + loan payments"/>
            </div>
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2"><p className="inline-flex items-center gap-2 text-sm font-bold"><ChartNoAxesCombined size={18} aria-hidden="true" className="text-orange-300"/> Total purchase outlay</p><p className="text-xs font-semibold text-slate-300 sm:text-sm">{r?money(r.totalCashPaid):"—"}</p></div>
            <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-slate-700" aria-hidden="true">
              {r&&r.totalCashPaid>0&&([["bg-orange-400",r.loanAmount],["bg-sky-400",r.standard.totalInterest],["bg-emerald-400",r.cashAtClosing]] as const).map(([color,value])=><div key={color} className={color} style={{width:value/r.totalCashPaid*100+"%"}}/>)}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs sm:text-sm">
              {([["Financed principal",r?.loanAmount,"bg-orange-400"],["Interest",r?.standard.totalInterest,"bg-sky-400"],["Closing cash",r?.cashAtClosing,"bg-emerald-400"]] as const).map(([label,value,color])=><div key={label} className="min-w-0"><p className="flex items-start gap-1.5 text-slate-300"><span className={"mt-1 size-2 shrink-0 rounded-full "+color} aria-hidden="true"/>{label}</p><p className="mt-1 break-words font-bold tabular-nums">{value===undefined?"—":money(value)}</p></div>)}
            </div>
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-400">Starting values are hypothetical, not truck listings, market financing rates, lender offers or credit approvals. This model assumes a fixed rate with monthly payments and no balloon.</p>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <div className="min-w-0 space-y-5">
          <section aria-labelledby="equipment-heading" className={card}>
            <h3 id="equipment-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Truck className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Equipment purchase</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Enter your written quote. Set the truck or trailer price to zero if financing only one.</p>
            <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-5">
              {field("truckPrice","Truck price","USD",{max:"10000000"})}
              {field("trailerPrice","Trailer price","USD",{max:"10000000"})}
              {field("financedCosts","Taxes & fees financed","USD",{max:"10000000",hint:"Actual quoted costs added to the loan."})}
              {field("cashCosts","Taxes & fees paid in cash","USD",{max:"10000000",hint:"Not included in financed costs."})}
              {field("downPayment","Cash down payment","USD",{max:"10000000",hint:"Reduces the financed balance."})}
            </div>
          </section>
          <section aria-labelledby="terms-heading" className={card}>
            <h3 id="terms-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Calculator className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Loan terms</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Use the quoted fixed annual interest rate (not an APR that incorporates charges).</p>
            <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-5">
              {field("annualRate","Annual interest rate","%",{max:"100",step:"0.0001"})}
              {field("termMonths","Loan term","mo",{min:"1",max:"120",step:"1"})}
              {field("monthlyMiles","Expected monthly miles","mi",{max:"1000000",hint:"Optional: enter 0 to omit cost per mile."})}
            </div>
            <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-5 text-slate-700">This is a fixed-rate, fully amortizing monthly loan. It does not estimate APR, balloon payments, leases, daily interest, variable rates, trade-ins, residuals, credit eligibility or taxes. Use quoted amounts for taxes and fees.</p>
          </section>
          {error&&<p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-800">{error}</p>}
        </div>
        <div className="min-w-0 space-y-5">
          <section aria-labelledby="loan-breakdown" className={card}>
            <h3 id="loan-breakdown" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><Wallet className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Where the money goes</h3>
            {r ? <>
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"><p className="text-xs font-semibold text-slate-600">Amount financed</p><p className="mt-1 break-words text-3xl font-black tabular-nums text-slate-950">{money(r.loanAmount)}</p><p className="mt-1 text-xs text-slate-600">Equipment + financed costs − down payment</p></div>
              <dl className="mt-3">
                <Detail label="Truck + trailer purchase price" value={money(r.equipmentPrice)}/>
                <Detail label="Taxes and fees financed" value={money(i.financedCosts)}/>
                <Detail label="Down payment" value={money(i.downPayment)}/>
                <Detail label="Taxes and fees paid in cash" value={money(i.cashCosts)}/>
                <Detail label="Cash at closing" value={money(r.cashAtClosing)}/>
                <Detail label="Purchase price including entered costs" value={money(r.purchaseIncludingCosts)}/>
                <Detail label="Total scheduled loan payments" value={money(r.standard.totalPayments)}/>
                <Detail label="Total interest" value={money(r.standard.totalInterest)}/>
                <Detail label="Total cash outlay (closing + payments)" value={money(r.totalCashPaid)}/>
                <Detail label="Final scheduled payment" value={money(r.standard.finalPayment)}/>
              </dl>
              <p className="mt-3 text-xs leading-5 text-slate-600">Monthly interest and payments are rounded to cents; the final payment adjusts for the remaining balance. Actual lender schedules may differ.</p>
            </>:<p className="mt-4 text-sm text-slate-600">Complete the equipment and loan inputs to see the breakdown.</p>}
          </section>
          <section aria-labelledby="extra-heading" className={card}>
            <h3 id="extra-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><TrendingDown className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Model extra principal payments</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Test the effect of paying an additional amount toward principal each month.</p>
            <div className="mt-4">{field("extraMonthly","Extra monthly principal","USD",{max:"1000000"})}</div>
            {r&&<>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="min-w-0 rounded-xl border border-emerald-200 bg-emerald-50 p-3"><p className="text-xs font-semibold text-emerald-800">Modeled interest saved</p><p aria-live="polite" aria-label={"Interest saved: "+money(r.interestSaved)} className="mt-1 break-words text-xl font-black tabular-nums text-emerald-800">{money(r.interestSaved)}</p></div>
                <div className="min-w-0 rounded-xl border border-emerald-200 bg-emerald-50 p-3"><p className="text-xs font-semibold text-emerald-800">Months saved</p><p className="mt-1 break-words text-xl font-black tabular-nums text-emerald-800">{num(r.monthsSaved)}</p></div>
              </div>
              <dl className="mt-3"><Detail label="Modeled monthly payment with extra" value={money(r.accelerated.monthlyPayment)}/><Detail label="Modeled payoff in" value={num(r.accelerated.months)+" months"}/><Detail label="Modeled interest with extra" value={money(r.accelerated.totalInterest)}/><Detail label="Total cash outlay with extra" value={money(r.acceleratedCashPaid)}/><Detail label="Final payment with extra" value={money(r.accelerated.finalPayment)}/></dl>
            </>}
            <p className="mt-3 text-xs leading-5 text-slate-600">This assumes extra payments reduce principal immediately on the same payment date, with no prepayment penalties or charges. Confirm payment application and early-payoff rules with the lender.</p>
          </section>
        </div>
      </div>

      <section aria-labelledby="compare-heading" className={card}>
        <div className="grid items-start gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <div><h3 id="compare-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><ChartNoAxesCombined className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Compare loan terms</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Keep the same financed amount and cash costs. Compare the regular payment plan against a different interest rate or term, without extra payments.</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5">
              {alternativeField("annualRate","Alternative annual rate","%",{max:"100",step:"0.0001"})}
              {alternativeField("termMonths","Alternative term","mo",{min:"1",max:"120",step:"1"})}
            </div>
            {r&&comparison?.error&&<p role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-sm font-semibold text-rose-800">{comparison.error}</p>}
            <p className="mt-3 text-xs leading-5 text-slate-600">No lender rates are supplied. If another quote changes the fees, down payment or principal, run a separate estimate for that offer.</p>
          </div>
          {r&&c&&<div className="min-w-0 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3"><p className="text-xs font-semibold text-slate-600">Current monthly</p><p className="mt-1 break-words text-xl font-black tabular-nums text-slate-950">{money(r.standard.monthlyPayment)}</p></div>
              <div className="min-w-0 rounded-xl border border-orange-200 bg-orange-50 p-3"><p className="text-xs font-semibold text-orange-800">Alternative monthly</p><p className="mt-1 break-words text-xl font-black tabular-nums text-orange-800">{money(c.alternative.monthlyPayment)}</p></div>
              <div className="min-w-0 rounded-xl border border-slate-200 p-3"><p className="text-xs font-semibold text-slate-600">Monthly difference</p><p aria-live="polite" aria-label={"Monthly difference: "+signed(c.monthlyDifference)} className={"mt-1 break-words text-xl font-black tabular-nums "+diffColor(c.monthlyDifference)}>{signed(c.monthlyDifference)}</p></div>
              <div className="min-w-0 rounded-xl border border-slate-200 p-3"><p className="text-xs font-semibold text-slate-600">Lifetime interest difference</p><p className={"mt-1 break-words text-xl font-black tabular-nums "+diffColor(c.interestDifference)}>{signed(c.interestDifference)}</p></div>
            </div>
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              {([["Current total interest",r.standard.totalInterest,"bg-slate-700"],["Alternative total interest",c.alternative.totalInterest,"bg-orange-500"]] as const).map(([label,value,color])=><div key={label}><div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-slate-800"><span>{label}</span><span>{money(value)}</span></div><div aria-hidden="true" className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200"><div className={"h-full rounded-full "+color} style={{width:value/maxCompare*100+"%"}}/></div></div>)}
            </div>
            <dl><Detail label="Alternative total cash outlay" value={money(c.totalCashPaid)}/></dl>
            <p className="text-xs leading-5 text-slate-600">Differences are alternative minus current. A lower monthly payment may come with more total interest.</p>
          </div>}
        </div>
      </section>

      <section aria-labelledby="schedule-heading" className={card}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><h3 id="schedule-heading" className="flex items-center gap-2 text-lg font-black text-slate-950 sm:text-xl"><CalendarDays className="shrink-0 text-orange-700" size={21} aria-hidden="true"/> Amortization schedule</h3><p className="mt-2 text-sm leading-6 text-slate-600">Follow your estimated payments, principal, interest and remaining balance.</p></div>
          <div role="group" aria-label="Schedule type" className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1">
            {(["standard","accelerated"] as const).map(mode=><button key={mode} type="button" aria-pressed={scheduleMode===mode} onClick={()=>setScheduleMode(mode)} className={"min-h-11 rounded-lg px-3 text-sm font-bold "+(scheduleMode===mode?"bg-slate-950 text-white":"text-slate-700 hover:bg-slate-200")+" "+focus}>{mode==="standard"?"Regular plan":"With extra payments"}</button>)}
          </div>
        </div>
        {schedule&&r ? schedule.rows.length>0 ? <>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {years.map(y=><div key={y.year} className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="text-sm font-black text-slate-900">Year {y.year} <span className="text-xs font-medium text-slate-500">· {y.months} mo</span></p><p className="text-xs font-semibold text-slate-600">Balance</p></div>
              <p className="mt-1 break-words text-xl font-black tabular-nums text-slate-950">{money(y.balance)}</p>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200" aria-hidden="true"><div className="h-full rounded-full bg-orange-500" style={{width:(r.loanAmount>0?y.balance/r.loanAmount*100:0)+"%"}}/></div>
              <dl className="mt-2"><Detail label="Payments" value={money(y.payments)}/><Detail label="Principal" value={money(y.principal)}/><Detail label="Interest" value={money(y.interest)}/></dl>
            </div>)}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" aria-expanded={showMonths} aria-controls="monthly-payment-schedule" onClick={()=>setShowMonths(s=>!s)} className={"inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 font-bold text-slate-900 hover:border-orange-500 "+focus}><ArrowDown size={18} aria-hidden="true" className={showMonths?"rotate-180":""}/>{showMonths?"Hide monthly schedule":"Show monthly schedule"}</button>
            <button type="button" onClick={downloadSchedule} className={"inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 font-bold text-white hover:bg-slate-800 "+focus}><Download size={18} aria-hidden="true"/> Download CSV</button>
          </div>
          {showMonths&&<div id="monthly-payment-schedule" className="mt-4 max-w-full overflow-x-auto rounded-xl border border-slate-200" tabIndex={0} aria-label="Monthly amortization table, scroll horizontally if needed">
            <table className="w-full min-w-[520px] text-sm tabular-nums"><caption className="sr-only">Monthly amortization schedule in US dollars</caption><thead className="bg-slate-950 text-white"><tr>{["Month","Payment","Principal","Interest","Balance"].map((h,index)=><th key={h} scope="col" className={"px-3 py-3 "+(index===0?"text-left":"text-right")}>{h}</th>)}</tr></thead><tbody>{schedule.rows.map(row=><tr key={row.month} className="border-b border-slate-200 even:bg-slate-50 last:border-0"><th scope="row" className="px-3 py-2 text-left font-medium text-slate-900">{row.month}</th>{[row.payment,row.principal,row.interest,row.balance].map((v,index)=><td key={index} className="whitespace-nowrap px-3 py-2 text-right text-slate-800">{money(v)}</td>)}</tr>)}</tbody></table>
          </div>}
          <p className="mt-3 text-xs leading-5 text-slate-600">The CSV contains the currently selected plan and numerical payment schedule. Estimates may differ from a lender&apos;s official accounting or payoff statement.</p>
        </>:<p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm font-semibold text-slate-700">No financing required for the entered purchase; there are no loan payments to schedule.</p>:<p className="mt-4 text-sm text-slate-600">Complete the inputs to see the payment schedule.</p>}
      </section>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={copyEstimate} disabled={!r} className={"inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 font-bold text-slate-950 hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50 "+focus}>{copyStatus==="Estimate copied."?<Check size={18} aria-hidden="true"/>:<Clipboard size={18} aria-hidden="true"/>} Copy estimate</button>
        <p role="status" aria-live="polite" className="text-sm font-medium text-slate-700">{copyStatus}</p>
      </div>
      <p className="text-xs leading-5 text-slate-600">Calculations and CSV creation stay in your browser. The calculator does not submit or store entered values.</p>
    </div>
  </section>;
}
