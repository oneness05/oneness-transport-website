"use client";

import { useState } from "react";
import { MapPin, Search, ZoomIn, ZoomOut } from "lucide-react";
import { type StateTile, type Week, sortedStates, states, priceBand, priceText, regionNames } from "@/lib/diesel-prices";
import { usStateBoundaries } from "@/lib/us-state-boundaries";

const fills = ["#22c55e","#8edbb7","#facc15","#fb7185","#475569"];
const legend = ["Under $4.50","$4.50–under $5","$5–under $6","$6.00+","No estimate"];
export default function DieselGeographicMap({latest,selected,onSelect}:{latest:Week;selected:string;onSelect:(state:StateTile)=>void}) {
  const [search,setSearch]=useState("");
  const [zoom,setZoom]=useState(false);
  const query=search.trim().toLowerCase();
  const results=query?sortedStates.filter(s=>s.name.toLowerCase().includes(query)||s.code.toLowerCase()===query):[];
  function select(s:StateTile){onSelect(s);setSearch("");}
  return <div className="min-w-0">
    <div className="flex flex-wrap items-center gap-2 pb-3">
      <div className="relative min-w-0 flex-1">
        <label htmlFor="diesel-state-search" className="sr-only">Search state name or abbreviation</label>
        <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" aria-hidden="true"/>
        <input id="diesel-state-search" autoComplete="off" className="w-full min-w-0 rounded-xl border border-slate-600 bg-slate-950 py-2.5 pl-9 pr-3 text-base text-white outline-none focus:border-orange-400" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search a state…" onKeyDown={e=>{if(e.key==="Enter"&&results.length===1){e.preventDefault();select(results[0]);}if(e.key==="Escape")setSearch("");}}/>
        {query&&<ul aria-label="Matching states" className="absolute top-full z-20 mt-1 max-h-48 w-full overflow-y-auto rounded-xl border border-slate-600 bg-slate-950 p-1 shadow-xl">{results.length?results.map(s=><li key={s.code}><button type="button" onClick={()=>select(s)} className="flex w-full items-center justify-between gap-2 rounded-lg p-2.5 text-left text-sm text-white hover:bg-slate-800 focus-visible:bg-slate-800"><span>{s.name}</span><span className="text-slate-400">{s.code}</span></button></li>):<li className="p-3 text-sm text-slate-400">No matching states</li>}</ul>}
      </div>
      <button type="button" aria-pressed={zoom} aria-label={zoom?"Reset map zoom":"Zoom map"} onClick={()=>setZoom(!zoom)} className="flex min-h-11 items-center gap-2 rounded-xl border border-slate-600 bg-slate-950 px-3 text-sm font-semibold text-slate-300 hover:border-orange-400">{zoom?<ZoomOut aria-hidden="true" className="h-4 w-4"/>:<ZoomIn aria-hidden="true" className="h-4 w-4"/>}<span>{zoom?"Reset":"Zoom"}</span></button>
    </div>
    <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">
      <div className="overflow-x-auto" tabIndex={zoom?0:undefined} aria-label={zoom?"Scrollable enlarged map":undefined}>
        <svg viewBox="0 0 960 550" className={`block h-auto w-full ${zoom?"min-w-[760px]":""}`} role="group" aria-label="Interactive United States diesel price map">
          <title>U.S. diesel prices by EIA reporting area</title>
          {states.map(s=>{
            const shape=usStateBoundaries[s.code];
            const price=s.region?latest.prices[s.region]:null;
            const active=s.code===selected;
            const label=s.name+" — "+(s.region?regionNames[s.region]+" "+priceText(price!)+" per gallon":"no published estimate");
            return <g key={s.code} role="button" tabIndex={0} aria-label={label} aria-pressed={active} onClick={()=>select(s)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select(s);}}} className="group cursor-pointer outline-none focus-visible:brightness-125">
              <title>{label}</title>
              <path d={shape.path} fill={fills[priceBand(price)]} stroke={active?"#ffffff":"#0f172a"} strokeWidth={active?2.7:1.15} vectorEffect="non-scaling-stroke" fillRule="evenodd" className="transition-[filter] group-hover:brightness-125 group-focus-visible:stroke-white"/>
              {shape.point&&<circle cx={shape.point[0]} cy={shape.point[1]} r="5" fill={fills[priceBand(price)]} stroke={active?"white":"#0f172a"} strokeWidth="1.5"/>}
              {shape.label&&<text x={shape.label[0]} y={shape.label[1]} dy=".35em" textAnchor="middle" fontSize="18" fontWeight="800" fill={price===null?"#e2e8f0":"#0f172a"} pointerEvents="none">{s.code}</text>}
            </g>;
          })}
          <path d="M12 414H245V545M249 470H407V545" fill="none" stroke="#334155" strokeDasharray="5 5" strokeWidth="1.5" pointerEvents="none"/>
          <text x="25" y="431" fontSize="13" fill="#94a3b8" pointerEvents="none">ALASKA</text><text x="260" y="482" fontSize="13" fill="#94a3b8" pointerEvents="none">HAWAII</text>
          <text x="953" y="542" fontSize="12" textAnchor="end" fill="#64748b" pointerEvents="none">Insets not to scale</text>
        </svg>
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-2 border-t border-slate-800 p-3 text-[11px] text-slate-300 sm:text-xs">
        {legend.map((label,i)=><span key={label} className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm" style={{backgroundColor:fills[i]}} aria-hidden="true"/>{label}</span>)}
      </div>
    </div>
    <p className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-slate-400"><MapPin aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0"/> Select smaller states using search or the state menu. Geographic outlines: U.S. Census Bureau, 2024, simplified for display. Alaska and Hawaii are insets.</p>
  </div>;
}
