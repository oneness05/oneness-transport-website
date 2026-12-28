"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Fuel, MapPin, ChartNoAxesCombined, Calculator, Download, ArrowRight } from "lucide-react";
import { type DieselData, type Region, type StateTile, formatDate, mapRegions, priceText, previousWeek, priceChange, compareFuel, regionNames, sortedStates, states, surcharge } from "@/lib/diesel-prices";

import DieselGeographicMap from "./DieselGeographicMap";
import DieselTrendChart from "./DieselTrendChart";
const dollar = (n: number) => n.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2});
const sign = (n: number) => (n>0?"+":n<0?"−":"")+priceText(Math.abs(n));
const percentText=(n:number)=>(n>0?"+":n<0?"−":"")+Math.abs(n).toFixed(2)+"%";
const panel = "min-w-0 rounded-3xl border border-slate-700/80 bg-slate-900 p-4 sm:p-6";
const field = "mt-2 block w-full min-w-0 rounded-xl border border-slate-600 bg-slate-950 p-3 text-base font-semibold text-white focus:border-orange-400 focus:outline-none";
function Change({value}: {value:number | null}) {
  return value===null ? <span className="text-xs text-slate-400">Previous week unavailable</span> : <span className={`inline-flex items-center gap-1 text-sm font-bold ${value<0?"text-emerald-300":value>0?"text-orange-300":"text-slate-300"}`}>{value<0?<ArrowDownRight className="h-4 w-4" aria-hidden="true"/>:value>0?<ArrowUpRight className="h-4 w-4" aria-hidden="true"/>:null}{sign(value)} / gal</span>;
}

export default function DieselPriceDashboard({data}: {data:DieselData}) {
  const latest=data.weeks.at(-1)!;
  const prior=previousWeek(data.weeks,latest);
  const national=latest.prices.us;
  const low=[...mapRegions].sort((a,b)=>latest.prices[a]-latest.prices[b])[0];
  const high=[...mapRegions].sort((a,b)=>latest.prices[b]-latest.prices[a])[0];
  const [selected,setSelected]=useState("TX");
  const state=states.find(s=>s.code===selected)!;
  const [historyRegion,setHistoryRegion]=useState<Region>("us");
  const [range,setRange]=useState(13);
  const [compareRegion,setCompareRegion]=useState<Region|"">("");
  const [areaA,setAreaA]=useState<Region>(low);
  const [areaB,setAreaB]=useState<Region>(high);
  const [rankingSort,setRankingSort]=useState<"low"|"high"|"change">("low");
  const [gallons,setGallons]=useState("150");
  const [benchmark,setBenchmark]=useState<Region>("us");
  const [base,setBase]=useState("2");
  const [mpg,setMpg]=useState("6");
  const [miles,setMiles]=useState("1000");
  const [showTable,setShowTable]=useState(false);
  const selectedPrice=state.region===null?null:latest.prices[state.region];
  const history=data.weeks.filter(w=>Date.parse(w.date)>=Date.parse(latest.date)-range*7*86400000);
  const spark=data.weeks.slice(-8);
  const sparkMin=Math.min(...spark.map(w=>w.prices.us))-.05;
  const sparkMax=Math.max(...spark.map(w=>w.prices.us))+.05;
  const sparkPath=spark.map((w,i)=>(i===0?"M":"L")+(5+i/(spark.length-1||1)*170)+","+(5+(sparkMax-w.prices.us)/(sparkMax-sparkMin)*50)).join(" ");
  const ranked=[...mapRegions].sort((a,b)=>rankingSort==="change"&&prior?(latest.prices[a]-prior.prices[a])-(latest.prices[b]-prior.prices[b]):rankingSort==="high"?latest.prices[b]-latest.prices[a]:latest.prices[a]-latest.prices[b]);
  const periodChanges=[{label:"1 week",offset:1},{label:"4 weeks",offset:4},{label:"52 weeks",offset:52}];
  const change=prior?national-prior.prices.us:null;
  const validGallons=gallons.trim()!==""&&Number.isFinite(Number(gallons))&&Number(gallons)>=0&&Number(gallons)<=100000;
  const comparison=validGallons?compareFuel(latest.prices[areaA],latest.prices[areaB],Number(gallons)):null;
  const estimate=[base,mpg,miles].every(v=>v.trim()!=="")?surcharge(latest.prices[benchmark],Number(base),Number(mpg),Number(miles)):null;
  function chooseState(s: StateTile) { setSelected(s.code); if(s.region) setHistoryRegion(s.region); }
  function download() {
    const series=compareRegion&&compareRegion!==historyRegion?[historyRegion,compareRegion]:[historyRegion];
    const csv=["Week,Area,Diesel USD per gallon",...history.flatMap(w=>series.map(r=>`${w.date},${regionNames[r]},${w.prices[r].toFixed(3)}`))].join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="oneness-diesel-prices.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return (
    <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">
      <section aria-label="Weekly diesel market overview" className="space-y-3">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="min-w-0 rounded-3xl border border-orange-400/40 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-2 text-sm font-bold text-orange-300"><Fuel className="h-5 w-5" aria-hidden="true"/> U.S. weekly diesel average</div><span className="text-xs text-slate-400">{formatDate(latest.date)}</span></div>
            <div className="mt-3 flex items-end justify-between gap-3">
              <div className="min-w-0"><p className="text-[clamp(2.4rem,9vw,4.5rem)] font-black leading-none tabular-nums">{priceText(national)}<span className="ml-1 text-sm font-normal text-slate-300">/gal</span></p><p className="mt-2"><Change value={change}/><span className="ml-1 text-xs text-slate-400">this week</span></p></div>
              <svg viewBox="0 0 180 65" className="hidden h-16 w-32 shrink-0 min-[360px]:block sm:w-44" role="img" aria-label="Recent eight weekly national diesel prices"><path d={sparkPath+" L175,65 L5,65 Z"} fill="#fb923c" opacity=".12"/><path d={sparkPath} fill="none" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div className="mt-4 grid grid-cols-3 divide-x divide-slate-700 rounded-xl bg-slate-950/70 py-3">
              {periodChanges.map(({label,offset})=>{const v=priceChange(data.weeks,latest,"us",offset);return <div key={offset} className="min-w-0 px-2 sm:px-3"><p className="text-[11px] font-semibold text-slate-400 sm:text-xs">{label}</p><p className={`mt-1 text-sm font-black tabular-nums sm:text-lg ${v&&v.difference<0?"text-emerald-300":v&&v.difference>0?"text-rose-300":"text-slate-300"}`}>{v?percentText(v.percent):"N/A"}</p><p className="mt-0.5 text-[10px] text-slate-400 sm:text-xs">{v?sign(v.difference)+"/gal":"No observation"}</p></div>})}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className={panel}><p className="text-xs font-semibold text-emerald-300 sm:text-sm">Lowest map area</p><p className="mt-2 text-2xl font-black tabular-nums sm:text-3xl">{priceText(latest.prices[low])}</p><p className="mt-1 text-sm text-slate-300">{regionNames[low]}</p></div>
            <div className={panel}><p className="text-xs font-semibold text-rose-300 sm:text-sm">Highest map area</p><p className="mt-2 text-2xl font-black tabular-nums sm:text-3xl">{priceText(latest.prices[high])}</p><p className="mt-1 text-sm text-slate-300">{regionNames[high]}</p></div>
            <div className="col-span-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 sm:px-5"><div><p className="text-xs text-slate-400">Highest vs. lowest price gap</p><p className="font-black tabular-nums">{priceText(latest.prices[high]-latest.prices[low])}/gal</p></div><div className="text-right"><p className="text-xs text-slate-400">150-gallon difference</p><p className="font-black tabular-nums text-emerald-300">{dollar((latest.prices[high]-latest.prices[low])*150)}</p></div></div>
          </div>
        </div>
        <p className="px-1 text-xs leading-5 text-slate-400 sm:text-sm">{prior? `Weekly market: ${mapRegions.filter(r=>latest.prices[r]<prior.prices[r]).length} of ${mapRegions.length} map areas decreased, ${mapRegions.filter(r=>latest.prices[r]>prior.prices[r]).length} increased and ${mapRegions.filter(r=>latest.prices[r]===prior.prices[r]).length} were unchanged.`:"Weekly comparison unavailable."} Prices include taxes; actual pump prices vary.</p>
      </section>

      <section aria-labelledby="map-heading" className={panel}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><h2 id="map-heading" className="scroll-mt-36 flex items-center gap-2 text-xl font-black sm:text-2xl"><MapPin className="h-6 w-6 text-orange-400" aria-hidden="true"/> Diesel price map</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">Tap a state to explore its EIA reporting area. California has a state average; other colored states show regional averages, not state or station prices.</p></div>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:items-start">
          <DieselGeographicMap latest={latest} selected={selected} onSelect={chooseState}/>
          <div className="min-w-0 rounded-2xl bg-slate-950 p-4 sm:p-5">
            <label className="text-sm font-bold text-slate-300" htmlFor="diesel-state">Choose state or DC</label>
            <select id="diesel-state" className={field} value={selected} onChange={e=>chooseState(states.find(s=>s.code===e.target.value)!)}>{sortedStates.map(s=><option key={s.code} value={s.code}>{s.name}</option>)}</select>
            <div className="mt-5" aria-live="polite"><p className="font-bold text-slate-200">{state.name}</p>
              {state.region&&selectedPrice!==null? <><p className="mt-1 text-xs font-bold uppercase tracking-wide text-orange-300">{state.region==="ca"?"State average":"Regional average · "+regionNames[state.region]}</p><p className="mt-3 text-4xl font-black tabular-nums">{priceText(selectedPrice)}<span className="ml-1 text-sm font-normal text-slate-300">/gal</span></p><p className="mt-2"><Change value={prior?selectedPrice-prior.prices[state.region]:null}/></p><p className="mt-3 text-xs leading-5 text-slate-400">{state.region==="ca"?"EIA California retail diesel survey average.":"No separate statewide EIA diesel price in this feed. This is the average for the reporting region."}</p></>:<p className="mt-3 text-sm leading-6 text-slate-300">No separate EIA on-highway diesel estimate is published here for {state.name}. Check a local fuel provider instead.</p>}
            </div>
            {state.region&&<div className="mt-3 grid grid-cols-3 gap-2">{periodChanges.map(({label,offset})=>{const v=priceChange(data.weeks,latest,state.region!,offset);return <div key={offset} className="rounded-lg bg-slate-900 p-2"><p className="text-[10px] text-slate-400">{label}</p><p className={`text-xs font-bold tabular-nums ${v&&v.difference<0?"text-emerald-300":v&&v.difference>0?"text-rose-300":"text-slate-300"}`}>{v?percentText(v.percent):"N/A"}</p></div>})}</div>}
            {state.region&&<button className="mt-4 w-full rounded-xl border border-slate-600 px-3 py-2.5 text-sm font-bold text-orange-300 hover:border-orange-400" onClick={()=>{setHistoryRegion(state.region!);setBenchmark(state.region!);document.getElementById("history-heading")?.scrollIntoView({behavior:"smooth",block:"start"});}}>View price history &amp; use benchmark</button>}
            {state.region&&<button type="button" className="mt-2 w-full rounded-xl border border-slate-600 px-3 py-2.5 text-sm font-bold text-teal-300 hover:border-teal-300" onClick={()=>{setAreaA(state.region!);document.getElementById("compare-heading")?.scrollIntoView({behavior:"smooth",block:"start"});}}>Compare fuel spending</button>}
          </div>
        </div>
      </section>

      <section aria-labelledby="history-heading" className={panel}>
        <h2 id="history-heading" className="scroll-mt-36 flex items-center gap-2 text-xl font-black sm:text-2xl"><ChartNoAxesCombined aria-hidden="true" className="h-6 w-6 text-orange-400"/> Weekly price history</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">Compare two published areas and inspect each weekly observation. Select the time period to explore longer trends.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="min-w-0 text-sm font-bold text-slate-300">Reporting area<select className={field} value={historyRegion} onChange={e=>setHistoryRegion(e.target.value as Region)}>{Object.entries(regionNames).map(([k,n])=><option key={k} value={k}>{n}</option>)}</select></label>
          <label className="min-w-0 text-sm font-bold text-slate-300">Compare with (optional)<select className={field} value={compareRegion} onChange={e=>setCompareRegion(e.target.value as Region|"")}><option value="">No comparison</option>{Object.entries(regionNames).filter(([k])=>k!==historyRegion||k===compareRegion).map(([k,n])=><option key={k} value={k}>{n}</option>)}</select></label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-3"><p className="text-3xl font-black tabular-nums">{priceText(latest.prices[historyRegion])}<span className="ml-1 text-sm font-normal text-slate-300">/gal</span></p><p className="text-sm text-slate-400">{sign(latest.prices[historyRegion]-history[0].prices[historyRegion])} since {formatDate(history[0].date)}</p></div>
          <div className="flex max-w-full flex-wrap gap-1 rounded-xl bg-slate-950 p-1" aria-label="History range">{[4,13,26,52].map(n=><button type="button" key={n} aria-pressed={range===n} className={`rounded-lg px-3 py-2 text-sm font-bold ${range===n?"bg-orange-400 text-slate-950":"text-slate-300 hover:bg-slate-800"}`} onClick={()=>setRange(n)}>{n===52?"1 yr":n+" wk"}</button>)}</div>
        </div>
        <div className="mt-4"><DieselTrendChart key={historyRegion+":"+compareRegion+":"+range} weeks={history} region={historyRegion} compare={compareRegion||null}/></div>
        <div className="mt-4 flex flex-wrap gap-3"><button type="button" className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold text-white hover:border-orange-400" aria-expanded={showTable} aria-controls="history-data" onClick={()=>setShowTable(!showTable)}>{showTable?"Hide":"Show"} weekly data</button><button type="button" onClick={download} className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold text-orange-300 hover:border-orange-400"><Download className="h-4 w-4" aria-hidden="true"/>Download CSV</button></div>
        {showTable&&<div id="history-data" className="mt-4 max-h-80 overflow-auto"><table className="w-full text-xs sm:text-sm"><caption className="sr-only">Weekly diesel retail prices, {regionNames[historyRegion]}</caption><thead className="sticky top-0 bg-slate-800"><tr><th scope="col" className="p-2 text-left sm:p-3">Week of</th><th scope="col" className="p-2 text-right sm:p-3">{regionNames[historyRegion]}</th>{compareRegion&&compareRegion!==historyRegion&&<th scope="col" className="p-2 text-right sm:p-3">{regionNames[compareRegion]}</th>}</tr></thead><tbody>{[...history].reverse().map(w=><tr key={w.date} className="border-b border-slate-700"><td className="p-2 sm:p-3">{formatDate(w.date)}</td><td className="p-2 text-right tabular-nums sm:p-3">{priceText(w.prices[historyRegion])}</td>{compareRegion&&compareRegion!==historyRegion&&<td className="p-2 text-right tabular-nums sm:p-3">{priceText(w.prices[compareRegion])}</td>}</tr>)}</tbody></table></div>}
      </section>

      <section aria-labelledby="ranking-heading" className={panel}>
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 id="ranking-heading" className="scroll-mt-36 text-xl font-black sm:text-2xl">Regional diesel price ranking</h2><p className="mt-2 text-sm text-slate-300">Eight non-overlapping published map areas, including California. Select an area to view its history.</p></div><label className="text-xs font-bold text-slate-300">Sort by<select className={field} value={rankingSort} onChange={e=>setRankingSort(e.target.value as typeof rankingSort)}><option value="low">Lowest price</option><option value="high">Highest price</option><option value="change">Largest weekly decrease</option></select></label></div>
        <div className="mt-4 overflow-x-auto"><table className="w-full text-sm"><caption className="sr-only">Regional diesel prices and changes</caption><thead className="border-b border-slate-700 text-xs font-semibold text-slate-400"><tr><th className="pb-2 text-left" scope="col">Area</th><th className="pb-2 text-right" scope="col">USD/gal</th><th className="pb-2 text-right" scope="col">1 wk</th><th className="hidden pb-2 text-right sm:table-cell" scope="col">4 wk</th><th className="hidden pb-2 text-right sm:table-cell" scope="col">52 wk</th></tr></thead><tbody>{ranked.map(r=><tr key={r} className="border-b border-slate-800 last:border-0"><td className="py-3 pr-2"><button type="button" className="text-left font-bold hover:text-orange-300" onClick={()=>{setHistoryRegion(r);document.getElementById("history-heading")?.scrollIntoView({behavior:"smooth",block:"start"});}}>{regionNames[r]}</button></td><td className="text-right font-black tabular-nums">{priceText(latest.prices[r])}</td>{periodChanges.map(({offset})=>{const c=priceChange(data.weeks,latest,r,offset);return <td key={offset} className={`text-right text-xs font-semibold tabular-nums ${offset!==1?"hidden sm:table-cell":""} ${c&&c.difference<0?"text-emerald-300":c&&c.difference>0?"text-rose-300":"text-slate-400"}`}>{c?percentText(c.percent):"N/A"}</td>})}</tr>)}</tbody></table></div>
        <p className="mt-3 text-xs text-slate-400">Percentage changes use exact observation dates. A missing observation is shown as N/A.</p>
      </section>

      <div className="grid gap-4 lg:grid-cols-2 sm:gap-6">
        <section aria-labelledby="compare-heading" className={panel}>
          <h2 id="compare-heading" className="scroll-mt-36 text-xl font-black sm:text-2xl">Compare fuel spending</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">Choose two areas and enter your fill size to compare estimated gross fuel costs.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="min-w-0 text-sm font-bold text-slate-300">Area A<select className={field} value={areaA} onChange={e=>setAreaA(e.target.value as Region)}>{Object.entries(regionNames).map(([k,n])=><option key={k} value={k}>{n}</option>)}</select></label>
            <label className="min-w-0 text-sm font-bold text-slate-300">Area B<select className={field} value={areaB} onChange={e=>setAreaB(e.target.value as Region)}>{Object.entries(regionNames).map(([k,n])=><option key={k} value={k}>{n}</option>)}</select></label>
          </div>
          <label className="mt-4 block text-sm font-bold text-slate-300">Gallons to buy<input type="number" className={field} min={0} max={100000} step="0.1" value={gallons} onChange={e=>setGallons(e.target.value)}/></label>
          <div className="mt-3 flex flex-wrap gap-2">{[50,100,150,200,300].map(n=><button key={n} type="button" aria-pressed={validGallons&&Number(gallons)===n} className={`rounded-lg border px-3 py-2 text-xs font-bold ${validGallons&&Number(gallons)===n?"border-orange-400 bg-orange-400 text-slate-950":"border-slate-600 text-slate-300 hover:border-orange-400"}`} onClick={()=>setGallons(String(n))}>{n} gal</button>)}</div>
          <label className="mt-4 block text-xs font-semibold text-slate-400">Quick fill-size slider (0–300 gallons)<input type="range" min={0} max={300} step={5} className="mt-2 block w-full accent-orange-400" value={validGallons?Math.min(300,Number(gallons)):0} onChange={e=>setGallons(e.target.value)}/></label>
          {!validGallons&&<p role="alert" className="mt-2 text-sm text-orange-300">Enter 0–100,000 gallons.</p>}
          {comparison&&<div className="mt-4" aria-live="polite">
            <div className="grid grid-cols-2 gap-2">
              {[[areaA,comparison.costA],[areaB,comparison.costB]].map(([r,cost],i)=><div key={i} className={`min-w-0 rounded-2xl border p-3 ${Number(cost)===Math.min(comparison.costA,comparison.costB)?"border-emerald-500/50 bg-emerald-950/40":"border-slate-700 bg-slate-950"}`}><p className="text-xs leading-5 text-slate-300">{regionNames[r as Region]}</p><p className="mt-1 break-words text-xl font-black tabular-nums sm:text-2xl">{dollar(Number(cost))}</p><p className="mt-1 text-xs text-slate-400">{priceText(latest.prices[r as Region])}/gal</p></div>)}
            </div>
            <div className="mt-3 rounded-2xl border border-emerald-500/30 bg-emerald-950/50 p-4"><p className="text-sm font-bold text-emerald-300">Estimated spending difference</p><p className="mt-1 break-words text-3xl font-black text-emerald-200 tabular-nums">{dollar(comparison.difference)}</p><p className="mt-2 text-xs leading-5 text-slate-300">{comparison.difference===0?"Both areas have the same estimated cost.":`${regionNames[comparison.costA<comparison.costB?areaA:areaB]} costs less for this fill size.`} Before discounts, detours, IFTA and other route costs.</p></div>
          </div>}
        </section>
        <section aria-labelledby="surcharge-heading" className={panel}>
          <h2 id="surcharge-heading" className="scroll-mt-36 flex items-center gap-2 text-xl font-black sm:text-2xl"><Calculator className="h-6 w-6 text-orange-400" aria-hidden="true"/> Fuel surcharge estimate</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">Use the weekly diesel benchmark and your agreed contract inputs.</p>
          <label className="mt-4 block text-sm font-bold text-slate-300">Diesel benchmark<select className={field} value={benchmark} onChange={e=>setBenchmark(e.target.value as Region)}>{Object.entries(regionNames).map(([k,n])=><option key={k} value={k}>{n} — {priceText(latest.prices[k as Region])}</option>)}</select></label>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="min-w-0 text-sm font-bold text-slate-300">Base price ($/gal)<input className={field} type="number" min="0" step="0.01" value={base} onChange={e=>setBase(e.target.value)}/></label>
            <label className="min-w-0 text-sm font-bold text-slate-300">Contract MPG<input className={field} type="number" min="0.1" step="0.1" value={mpg} onChange={e=>setMpg(e.target.value)}/></label>
            <label className="col-span-2 text-sm font-bold text-slate-300">Surcharge-eligible miles<input className={field} type="number" min="0" step="1" value={miles} onChange={e=>setMiles(e.target.value)}/></label>
          </div>
          {estimate?<div className="mt-4 rounded-2xl border border-orange-400/40 bg-slate-950 p-4" aria-live="polite"><p className="text-xs font-bold text-orange-300">Estimated surcharge per mile</p><p className="mt-2 text-3xl font-black tabular-nums">{priceText(estimate.rate)}<span className="text-sm font-normal text-slate-400">/mi</span></p><p className="mt-3 border-t border-slate-700 pt-3 text-sm text-slate-300">Estimated load surcharge <strong className="block break-words text-2xl text-white">{dollar(estimate.total)}</strong></p></div>:<p role="alert" className="mt-4 text-sm text-orange-300">Enter a non-negative base and miles, and MPG above zero.</p>}
          <p className="mt-3 text-xs leading-5 text-slate-400">Example terms only: (benchmark − base) ÷ MPG, floored at zero; total uses unrounded rate. No universal government surcharge. Your contract may use a different benchmark, rounding, caps or table.</p>
          <Link href="/tools/fuel-surcharge-calculator" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-300 hover:text-orange-200">Open full surcharge calculator <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>
        </section>
      </div>
    </div>
  );
}
