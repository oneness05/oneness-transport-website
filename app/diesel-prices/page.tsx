import type { Metadata } from "next";
import Link from "next/link";
import { Fuel, ArrowRight } from "lucide-react";
import DieselPriceDashboard from "@/components/tools/DieselPriceDashboard";
import { getDieselData } from "@/lib/diesel-data";
import { eiaUrl, sourceUrl, formatDate } from "@/lib/diesel-prices";

const siteUrl = "https://www.onenesstransport.com";
const url=siteUrl+"/diesel-prices";
const title="U.S. Diesel Prices, State Map & Fuel Surcharge Tracker";
const description="Track weekly U.S. diesel prices from EIA, explore a state map of regional averages, compare fuel spending, compare up to 52 weeks of regional price history and estimate trucking fuel surcharges.";
const image="/images/trucking-fuel-surcharge-calculator-2026.webp";
export const revalidate=3600;
export const metadata: Metadata = {
  title,description,alternates:{canonical:url},
  openGraph:{type:"website",url,title,description,siteName:"Oneness Transport",images:[{url:image,alt:"Dark blue semi truck at a diesel fuel island"}]},
  twitter:{card:"summary_large_image",title,description,images:[image]},
};
const schemas={
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"WebApplication","@id":url+"#tracker",name:title,url,description,applicationCategory:"BusinessApplication",operatingSystem:"Any",isAccessibleForFree:true,offers:{"@type":"Offer",price:"0",priceCurrency:"USD"},publisher:{"@type":"Organization",name:"ONENESS TRANSPORT LLC",url:siteUrl},inLanguage:"en-US"},
    {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:siteUrl},{"@type":"ListItem",position:2,name:"Diesel Prices",item:url}]},
  ],
};
export default async function DieselPricesPage(){
  const data=await getDieselData();
  const latest=data.weeks.at(-1)!;
  const days=Math.floor((Date.now()-new Date(latest.date+"T00:00:00Z").getTime())/86400000);
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schemas).replace(/</g,"\\u003c")}}/>
      <section className="relative overflow-hidden bg-slate-950 px-3 pb-10 pt-7 text-white sm:px-6 sm:pb-16 sm:pt-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.12),transparent_45%)]" aria-hidden="true"/>
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 sm:text-sm"><Link href="/" className="hover:text-orange-400">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Diesel Prices</span></nav>
          <div className="mt-3 flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-200"><Fuel className="h-4 w-4 text-orange-400" aria-hidden="true"/> EIA weekly retail data</span><span className="text-xs font-semibold text-slate-300">Observation: {formatDate(latest.date)}</span></div>
          <h1 className="mt-3 max-w-5xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">U.S. diesel prices <span className="text-orange-400">&amp; fuel surcharge tracker</span></h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">Compare national and regional diesel prices, explore the U.S. map and estimate fuel spending for your next load.</p>
          <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm">{data.source==="snapshot"?"Showing a verified backup snapshot; the automatic feed is unavailable or older than the snapshot. ":"Data from the USDA mirror of EIA’s weekly diesel series. Checked automatically as the page refreshes. "}{days>10?"The latest displayed observation may be stale; consult EIA before relying on it. ":""}Weekly survey averages include taxes; not live pump prices.</p>
          <nav aria-label="Tracker sections" className="mt-4 flex flex-wrap gap-2 text-xs font-semibold sm:text-sm">{[["Map","map-heading"],["Price history","history-heading"],["Rankings","ranking-heading"],["Fuel spending","compare-heading"],["Surcharge","surcharge-heading"]].map(([name,id])=><a href={"#"+id} key={id} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-200 hover:border-orange-400 hover:text-orange-300">{name}</a>)}</nav>
          <div className="mt-5 sm:mt-6"><DieselPriceDashboard data={data}/></div>
        </div>
      </section>
      <section className="bg-white px-5 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-950">How to use weekly diesel prices</h2>
            <p className="mt-4 leading-8 text-slate-700">Use the national price when your freight agreement specifies the U.S. EIA on-highway diesel benchmark. Compare regional values to budget fuel on upcoming routes. When you know your actual fuel card price, use that instead for a trip-specific expense estimate.</p>
            <h3 className="mt-6 text-xl font-black text-slate-950">Are these diesel prices by state?</h3>
            <p className="mt-2 leading-8 text-slate-700">EIA&apos;s weekly national survey publishes regional averages and a separate California average. The geographic map assigns each reporting state or DC to its official Petroleum Administration for Defense District (PADD) subregion. It does not estimate separate state prices, station-level ranges or Alaska and Hawaii values. Nearby truck stops can charge different prices. The West Coast excluding California series is used for Washington, Oregon, Nevada and Arizona.</p>
            <h3 className="mt-6 text-xl font-black text-slate-950">When does the price update?</h3>
            <p className="mt-2 leading-8 text-slate-700">EIA publishes a weekly Monday observation, typically released Tuesday; holidays can change the schedule. Our server revalidates its data feed hourly when traffic reaches this page. All prices use the displayed observation date. The 53-observation backup, covering a full 52-week comparison, is used if the source cannot be reached or does not return a sufficiently recent complete observation.</p>
            <h3 className="mt-6 text-xl font-black text-slate-950">Is the estimated fuel surcharge an official rate?</h3>
            <p className="mt-2 leading-8 text-slate-700">No. EIA publishes the fuel benchmark; your shipper or broker agreement defines the actual surcharge methodology. The example uses a per-mile formula with a zero floor, and your negotiated base, MPG and eligible mileage. Check the agreed price series, effective date and rounding before applying it. These estimates exclude fuel card discounts, fuel taxes or credits calculated under IFTA, detours and other costs.</p>
          </div>
          <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-black text-slate-950">Keep planning your trip</h2>
            <div className="mt-4 divide-y divide-slate-200">
              {[["Fuel cost calculator","/tools/trucking-fuel-cost-calculator"],["Fuel surcharge calculator","/tools/fuel-surcharge-calculator"],["Trip profit calculator","/tools/trucking-trip-profit-calculator"],["Cost per mile calculator","/tools/trucking-cost-per-mile-calculator"],["Fuel surcharge guide","/blog/how-to-calculate-trucking-fuel-surcharge"],["All free trucking tools","/tools"]].map(([label,href])=><Link key={href} href={href} className="flex items-center justify-between gap-3 py-3 text-sm font-bold text-slate-900 hover:text-orange-700">{label}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-orange-600"/></Link>)}
            </div>
            <h3 className="mt-6 text-lg font-black text-slate-950">Official data &amp; methodology</h3>
            <ul className="mt-3 space-y-3 text-sm font-semibold leading-6">
              <li><a href={eiaUrl} className="text-orange-700 underline underline-offset-4">EIA weekly on-highway diesel retail prices</a></li>
              <li><a href="https://www.census.gov/geographies/mapping-files/2024/geo/carto-boundary-file.html" className="text-orange-700 underline underline-offset-4">U.S. Census state boundary geography (2024)</a></li>
              <li><a href={sourceUrl} className="text-orange-700 underline underline-offset-4">USDA Open Ag Transport Data feed</a></li>
              <li><a href="https://www.eia.gov/tools/glossary/index.php?id=Petroleum+Administration+for+Defense+District+%28PADD%29" className="text-orange-700 underline underline-offset-4">EIA reporting district definitions</a></li>
            </ul>
          </aside>
        </div>
        <p className="mx-auto mt-8 max-w-6xl border-t border-slate-200 pt-5 text-xs leading-6 text-slate-600">Developed with AI assistance for ONENESS TRANSPORT LLC using official public data. No signup, no paid load-board data, and no government affiliation or endorsement. General planning information only.</p>
      </section>
    </main>
  );
}
