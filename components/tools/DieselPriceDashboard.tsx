"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Fuel, MapPin, ChartNoAxesCombined, Calculator, Download, ArrowRight } from "lucide-react";
import { type DieselData, type Region, type StateTile, formatDate, mapRegions, priceBand, priceText, previousWeek, regionNames, sortedStates, states, surcharge } from "@/lib/diesel-prices";

const colors = ["bg-emerald-400 text-slate-950","bg-teal-200 text-slate-950","bg-amber-300 text-slate-950","bg-orange-400 text-slate-950","bg-slate-700 text-slate-200"];
const legend = ["Under $4.50","$4.50–under $5","$5–under $6","$6.00+","No estimate"];
const dollar = (n: number) => n.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2});
const sign = (n: number) => (n>0?"+":n<0?"−":"")+priceText(Math.abs(n));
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
  const [gallons,setGallons]=useState("150");
  const [benchmark,setBenchmark]=useState<Region>("us");
  const [base,setBase]=useState("2");
  const [mpg,setMpg]=useState("6");
  const [miles,setMiles]=useState("1000");
  const [showTable,setShowTable]=useState(false);
  const selectedPrice=state.region===null?null:latest.prices[state.region];
  const history=data.weeks.slice(-range);
  const chartMax=Math.max(...history.map(w=>w.prices[historyRegion]))*1.07;
  const change=prior?national-prior.prices.us:null;
  const validGallons=gallons.trim()!==""&&Number.isFinite(Number(gallons))&&Number(gallons)>=0&&Number(gallons)<=100000;
  const estimate=[base,mpg,miles].every(v=>v.trim()!=="")?surcharge(latest.prices[benchmark],Number(base),Number(mpg),Number(miles)):null;
  function chooseState(s: StateTile) { setSelected(s.code); if(s.region) setHistoryRegion(s.region); }
  function download() {
    const csv=["Week,Area,Diesel USD per gallon",...history.map(w=>`${w.date},${regionNames[historyRegion]},${w.prices[historyRegion].toFixed(3)}`)].join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="oneness-diesel-prices.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return (
    <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
        <div className="col-span-2 rounded-3xl border border-orange-400/40 bg-gradient-to-br from-slate-900 to-slate-800 p-5 sm:p-6 lg:col-span-1">
          <div className="flex items-center gap-2 text-sm font-bold text-orange-300"><Fuel className="h-5 w-5" aria-hidden="true"/> U.S. average</div>
          <p className="mt-3 text-4xl font-black tabular-nums sm:text-5xl">{priceText(national)}<span className="ml-1 text-sm font-normal text-slate-300">/gal</span></p>
          <p className="mt-3"><Change value={change}/></p><p className="mt-1 text-xs text-slate-400">vs. prior week</p>
        </div>
        <div className={panel}><p className="text-xs font-bold text-emerald-300 sm:text-sm">Lowest published area</p><p className="mt-3 text-2xl font-black tabular-nums sm:text-3xl">{priceText(latest.prices[low])}</p><p className="mt-2 text-sm text-slate-300">{regionNames[low]}</p></div>
        <div className={panel}><p className="text-xs font-bold text-orange-300 sm:text-sm">Highest published area</p><p className="mt-3 text-2xl font-black tabular-nums sm:text-3xl">{priceText(latest.prices[high])}</p><p className="mt-2 text-sm text-slate-300">{regionNames[high]}</p></div>
        <div className={`${panel} col-span-2 lg:col-span-1`}><p className="text-xs font-bold text-slate-300 sm:text-sm">Price gap per gallon</p><p className="mt-3 text-2xl font-black tabular-nums sm:text-3xl">{priceText(latest.prices[high]-latest.prices[low])}</p><p className="mt-2 text-sm text-slate-300">Highest vs. lowest map area</p></div>
      </div>

      <section aria-labelledby="map-heading" className={panel}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><h2 id="map-heading" className="flex items-center gap-2 text-xl font-black sm:text-2xl"><MapPin className="h-6 w-6 text-orange-400" aria-hidden="true"/> Diesel price map</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">Tap a state to explore its EIA reporting area. California has a state average; other colored states show regional averages, not state or station prices.</p></div>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:items-start">
          <div className="min-w-0 rounded-2xl border border-slate-700 bg-slate-950 p-2 sm:p-4">
            <div aria-label="United States diesel price tile map" className="grid grid-cols-12 grid-rows-8 gap-[3px] sm:gap-1.5">
              {states.map(s=>{const price=s.region?latest.prices[s.region]:null; return <button key={s.code} type="button" aria-pressed={selected===s.code} aria-label={s.name+" — "+(s.region?regionNames[s.region]+" "+priceText(price!)+ " per gallon":"no published estimate")} title={s.name+" · "+(price===null?"No estimate":priceText(price))} onClick={()=>chooseState(s)} style={{gridColumn:s.x,gridRow:s.y}} className={`flex aspect-square min-w-0 items-center justify-center rounded-[5px] text-[9px] font-black transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:rounded-lg sm:text-sm ${colors[priceBand(price)]} ${selected===s.code?"ring-2 ring-white ring-offset-1 ring-offset-slate-950":""}`}>{s.code}</button>})}
            </div>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-[10px] text-slate-300 sm:text-xs">{legend.map((label,i)=><span key={label} className="flex items-center gap-1.5"><span className={"h-3 w-3 rounded-sm "+colors[i]} aria-hidden="true"/>{label}</span>)}</div>
            <p className="mt-3 text-xs text-slate-400">Geographic tile map · Price bands in USD per gallon · AK and HI not separately reported in this dataset.</p>
          </div>
          <div className="min-w-0 rounded-2xl bg-slate-950 p-4 sm:p-5">
            <label className="text-sm font-bold text-slate-300" htmlFor="diesel-state">Choose state or DC</label>
            <select id="diesel-state" className={field} value={selected} onChange={e=>chooseState(states.find(s=>s.code===e.target.value)!)}>{sortedStates.map(s=><option key={s.code} value={s.code}>{s.name}</option>)}</select>
            <div className="mt-5" aria-live="polite"><p className="font-bold text-slate-200">{state.name}</p>
              {state.region&&selectedPrice!==null? <><p className="mt-1 text-xs font-bold uppercase tracking-wide text-orange-300">{state.region==="ca"?"State average":"Regional average · "+regionNames[state.region]}</p><p className="mt-3 text-4xl font-black tabular-nums">{priceText(selectedPrice)}<span className="ml-1 text-sm font-normal text-slate-300">/gal</span></p><p className="mt-2"><Change value={prior?selectedPrice-prior.prices[state.region]:null}/></p><p className="mt-3 text-xs leading-5 text-slate-400">{state.region==="ca"?"EIA California retail diesel survey average.":"No separate statewide EIA diesel price in this feed. This is the average for the reporting region."}</p></>:<p className="mt-3 text-sm leading-6 text-slate-300">No separate EIA on-highway diesel estimate is published here for {state.name}. Check a local fuel provider instead.</p>}
            </div>
            {state.region&&<button className="mt-4 w-full rounded-xl border border-slate-600 px-3 py-2.5 text-sm font-bold text-orange-300 hover:border-orange-400" onClick={()=>{setHistoryRegion(state.region!);setBenchmark(state.region!);document.getElementById("history-heading")?.scrollIntoView({behavior:"smooth",block:"start"});}}>View price history &amp; use benchmark</button>}
          </div>
        </div>
      </section>

      <section aria-labelledby="history-heading" className={panel}>
        <h2 id="history-heading" className="scroll-mt-36 flex items-center gap-2 text-xl font-black sm:text-2xl"><ChartNoAxesCombined aria-hidden="true" className="h-6 w-6 text-orange-400"/> Weekly price history</h2>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <label className="w-full text-sm font-bold text-slate-300 sm:w-auto">Reporting area<select className={field} value={historyRegion} onChange={e=>setHistoryRegion(e.target.value as Region)}>{Object.entries(regionNames).map(([k,n])=><option key={k} value={k}>{n}</option>)}</select></label>
          <div className="flex flex-wrap gap-1 rounded-xl bg-slate-950 p-1" aria-label="History range">{[4,13,26,52].map(n=><button type="button" key={n} aria-pressed={range===n} className={`rounded-lg px-3 py-2 text-sm font-bold ${range===n?"bg-orange-400 text-slate-950":"text-slate-300 hover:bg-slate-800"}`} onClick={()=>setRange(n)}>{n===52?"1 yr":n+" wk"}</button>)}</div>
        </div>
        <div className="mt-5 flex flex-wrap items-baseline gap-3"><p className="text-3xl font-black tabular-nums">{priceText(latest.prices[historyRegion])}<span className="ml-1 text-sm font-normal text-slate-300">/gal</span></p><p className="text-sm text-slate-300">{sign(latest.prices[historyRegion]-history[0].prices[historyRegion])} since {formatDate(history[0].date)}</p></div>
        <div className="mt-4 rounded-2xl bg-slate-950 p-3 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-400"><span>USD/gal · zero baseline</span><span>{priceText(chartMax)}</span></div>
          <div role="img" aria-label={regionNames[historyRegion]+" weekly prices from "+formatDate(history[0].date)+" to "+formatDate(latest.date)+". Latest "+priceText(latest.prices[historyRegion])+" per gallon. Full data available in table below."} className="mt-3 flex h-36 items-end gap-[2px] border-b border-slate-600 sm:h-52 sm:gap-1">
            {history.map((w,i)=><div key={w.date} title={formatDate(w.date)+": "+priceText(w.prices[historyRegion])} className={`min-w-0 flex-1 rounded-t-sm ${i===history.length-1?"bg-orange-400":"bg-slate-600 hover:bg-teal-300"}`} style={{height:(w.prices[historyRegion]/chartMax*100)+"%"}}/>)}
          </div>
          <div className="mt-2 flex justify-between text-xs text-slate-400"><span>{formatDate(history[0].date)}</span><span>{formatDate(latest.date)}</span></div>
        </div>
        <div className="mt-4 flex flex-wrap gap-3"><button type="button" className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold text-white hover:border-orange-400" aria-expanded={showTable} aria-controls="history-data" onClick={()=>setShowTable(!showTable)}>{showTable?"Hide":"Show"} weekly data</button><button type="button" onClick={download} className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold text-orange-300 hover:border-orange-400"><Download className="h-4 w-4" aria-hidden="true"/>Download CSV</button></div>
        {showTable&&<div id="history-data" className="mt-4 max-h-80 overflow-y-auto"><table className="w-full text-sm"><caption className="sr-only">Weekly diesel retail prices, {regionNames[historyRegion]}</caption><thead className="sticky top-0 bg-slate-800"><tr><th scope="col" className="p-3 text-left">Week of</th><th scope="col" className="p-3 text-right">USD/gal</th></tr></thead><tbody>{[...history].reverse().map(w=><tr key={w.date} className="border-b border-slate-700"><td className="p-3">{formatDate(w.date)}</td><td className="p-3 text-right tabular-nums">{priceText(w.prices[historyRegion])}</td></tr>)}</tbody></table></div>}
      </section>

      <div className="grid gap-4 lg:grid-cols-2 sm:gap-6">
        <section aria-labelledby="compare-heading" className={panel}>
          <h2 id="compare-heading" className="text-xl font-black sm:text-2xl">Compare reporting areas</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">Ordered by weekly average. Enter a fill size to compare estimated gross fuel spending.</p>
          <label className="mt-4 block text-sm font-bold text-slate-300">Gallons to buy<input type="number" className={field} min={0} max={100000} step="0.1" value={gallons} onChange={e=>setGallons(e.target.value)}/></label>
          {!validGallons&&<p role="alert" className="mt-2 text-sm text-orange-300">Enter 0–100,000 gallons.</p>}
          <div className="mt-4 divide-y divide-slate-700">{[...mapRegions].sort((a,b)=>latest.prices[a]-latest.prices[b]).map(r=><button type="button" key={r} onClick={()=>setHistoryRegion(r)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-3 text-left hover:text-orange-300"><span className="text-sm font-bold">{regionNames[r]}<span className="mt-1 block text-xs font-normal text-slate-400">{prior?sign(latest.prices[r]-prior.prices[r])+" vs. last week":""}</span></span><span className="text-right"><span className="block font-black tabular-nums">{priceText(latest.prices[r])}</span>{validGallons&&<span className="text-xs text-slate-400">{dollar(latest.prices[r]*Number(gallons))} / fill</span>}</span></button>)}</div>
          {validGallons&&<p className="mt-3 rounded-xl bg-emerald-950/60 p-3 text-sm leading-6 text-emerald-200">Difference between highest and lowest area: <strong>{dollar((latest.prices[high]-latest.prices[low])*Number(gallons))}</strong> for {Number(gallons).toLocaleString("en-US")} gallons, before discounts or route costs.</p>}
        </section>
        <section aria-labelledby="surcharge-heading" className={panel}>
          <h2 id="surcharge-heading" className="flex items-center gap-2 text-xl font-black sm:text-2xl"><Calculator className="h-6 w-6 text-orange-400" aria-hidden="true"/> Fuel surcharge estimate</h2>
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
