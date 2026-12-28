"use client";

import { useState } from "react";
import { type Week, type Region, formatDate, priceText, regionNames } from "@/lib/diesel-prices";

export default function DieselTrendChart({weeks,region,compare}:{weeks:Week[];region:Region;compare:Region|null}) {
  const [inspectedDate,setInspectedDate]=useState<string|null>(null);
  const index=weeks.findIndex(w=>w.date===inspectedDate);
  const active=index<0?weeks.length-1:index;
  const inspected=weeks[active];
  const series=compare&&compare!==region?[region,compare]:[region];
  const values=weeks.flatMap(w=>series.map(r=>w.prices[r]));
  const lo=Math.max(0,Math.floor((Math.min(...values)-.15)*2)/2);
  const hi=Math.max(lo+.5,Math.ceil((Math.max(...values)+.15)*2)/2);
  const t0=Date.parse(weeks[0].date), t1=Date.parse(weeks.at(-1)!.date);
  const x=(date:string)=>10+(t1===t0?0:(Date.parse(date)-t0)/(t1-t0)*680);
  const y=(price:number)=>10+(hi-price)/(hi-lo)*180;
  function line(r:Region){
    return weeks.map((w,i)=>`${i===0||Date.parse(w.date)-Date.parse(weeks[i-1].date)>7*86400000?"M":"L"}${x(w.date).toFixed(2)},${y(w.prices[r]).toFixed(2)}`).join(" ");
  }
  return <div className="rounded-2xl border border-slate-700 bg-slate-950 p-3 sm:p-5">
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-slate-300">
      {series.map((r,i)=><span key={r} className="flex items-center gap-2"><span className="h-2.5 w-5 rounded-full" style={{background:i?"#2dd4bf":"#fb923c"}}/>{regionNames[r]}</span>)}
    </div>
    <div className="mt-4 flex items-stretch gap-2">
      <div className="flex shrink-0 flex-col justify-between py-1 text-[10px] tabular-nums text-slate-400 sm:text-xs"><span>{priceText(hi)}</span><span>{priceText((hi+lo)/2)}</span><span>{priceText(lo)}</span></div>
      <div className="min-w-0 flex-1">
        <svg viewBox="0 0 700 200" preserveAspectRatio="none" className="block h-36 w-full sm:h-56" role="img" aria-label={series.map(r=>regionNames[r]).join(" and ")+" weekly diesel price trend. Price axis "+priceText(lo)+" to "+priceText(hi)+" per gallon; inspect exact values below."}>
          <title>Weekly diesel price history in dollars per gallon</title>
          {[10,100,190].map(v=><line key={v} x1="10" x2="690" y1={v} y2={v} stroke="#334155" strokeDasharray="4 5" vectorEffect="non-scaling-stroke"/>)}
          {series.map((r,i)=><path key={r} d={line(r)} fill="none" stroke={i?"#2dd4bf":"#fb923c"} strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round"/>)}
          <line x1={x(inspected.date)} x2={x(inspected.date)} y1="10" y2="190" stroke="#94a3b8" strokeDasharray="3 4" vectorEffect="non-scaling-stroke"/>
          {series.map((r,i)=><circle key={r} cx={x(inspected.date)} cy={y(inspected.prices[r])} r="4" fill={i?"#2dd4bf":"#fb923c"} stroke="#fff" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>)}
        </svg>
        <div className="mt-2 flex justify-between gap-3 text-[10px] text-slate-400 sm:text-xs"><span>{formatDate(weeks[0].date)}</span><span className="text-right">{formatDate(weeks.at(-1)!.date)}</span></div>
      </div>
    </div>
    <label className="mt-4 block text-xs font-semibold text-slate-300" htmlFor="diesel-chart-inspect">Inspect a weekly observation</label>
    <input id="diesel-chart-inspect" type="range" min="0" max={weeks.length-1} step="1" value={active} onChange={e=>setInspectedDate(weeks[Number(e.target.value)].date)} aria-valuetext={formatDate(inspected.date)+" "+series.map(r=>regionNames[r]+" "+priceText(inspected.prices[r])).join(", ")} className="mt-2 w-full accent-orange-400"/>
    <div className="mt-2 grid gap-2 rounded-xl bg-slate-900 p-3 sm:grid-cols-[1fr_2fr]" aria-live="polite">
      <p className="text-xs font-semibold text-slate-300">{formatDate(inspected.date)}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-2">{series.map((r,i)=><div key={r}><div className="text-xs text-slate-400">{regionNames[r]}</div><div className={`font-black tabular-nums ${i?"text-teal-300":"text-orange-300"}`}>{priceText(inspected.prices[r])}<span className="text-xs font-normal text-slate-400"> /gal</span></div></div>)}</div>
    </div>
  </div>;
}
