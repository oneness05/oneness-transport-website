import type { Metadata } from "next";
import Link from "next/link";
import DeadheadCostCalculator from "@/components/tools/DeadheadCostCalculator";

const siteUrl = "https://www.onenesstransport.com";
const url = siteUrl + "/tools/deadhead-cost-calculator";
const title = "Free Trucking Deadhead Cost Calculator";
const description = "Calculate empty-mile trucking costs, deadhead percentage, effective freight rate and estimated trip profit. Compare two gross quotes and empty-mile totals.";
const image = "/images/texas-dry-van-carrier.webp";
const imageAlt = "Illustration of a navy semi-truck pulling a white dry van on a Texas highway";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, siteName: "Oneness Transport", images: [{ url: image, width: 1400, height: 788, alt: imageAlt }] },
  twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt: imageAlt }] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication", "@id": url + "#calculator",
      name: "Trucking Deadhead Cost Calculator", url, description,
      applicationCategory: "BusinessApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      image: siteUrl + image, inLanguage: "en-US",
      publisher: { "@type": "Organization", "@id": siteUrl + "/#organization", name: "ONENESS TRANSPORT LLC", url: siteUrl },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Tools", item: siteUrl + "/tools" },
        { "@type": "ListItem", position: 3, name: "Deadhead Cost Calculator", item: url },
      ],
    },
  ],
};

const faq = [
  ["What are deadhead miles in trucking?", "Deadhead generally means operating the truck without freight. That may include driving to a shipper, repositioning after delivery, or driving an empty tractor and trailer. A bobtail move, where the tractor travels without a trailer, can also be modeled using an appropriate fuel economy and cost assumption."],
  ["How do I calculate my deadhead percentage?", "Divide empty miles by the total of loaded and empty miles, then multiply by 100. For 200 empty miles and 800 loaded miles, deadhead is 20% of the 1,000-mile trip. If no miles are entered, a mileage percentage is undefined."],
  ["Does deadhead cost include insurance and truck payments?", "This calculator reports fuel and entered non-fuel mileage costs for the empty miles. Enter allocated equipment, insurance and other fixed expenses separately; they are included in the estimate of overall trip profit, not assigned specifically to deadhead. Avoid adding those costs again if they are already in your mileage figure."],
  ["Does less deadhead always mean more profit?", "Not when the freight quote or other costs change. Compare the gross revenue, empty and loaded miles, actual route, time, tolls, and fees together. The alternative comparison isolates differences in empty mileage and gross revenue while all other assumptions stay identical."],
  ["Can I estimate an empty-only repositioning move?", "Yes. Enter zero loaded miles and the repositioning distance; use any actual expected payment or zero gross revenue. The calculator still reports mileage-based expense and estimated trip profit. Loaded-mile rates are undefined for that move."],
  ["What rate should I use when negotiating a load?", "The break-even gross rate shown here comes only from your input costs and percentage-based fees. It is a planning estimate, not a market quote or guaranteed rate. For decisions involving longer trip duration or different loaded miles, use the full trip profit calculator with updated inputs."],
];

export default function DeadheadCostPage() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden bg-slate-950 px-4 pb-12 pt-7 text-white sm:px-6 sm:pb-16 sm:pt-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.16),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-xs text-slate-300 sm:text-sm">
            <Link href="/" className="hover:text-orange-400">Home</Link><span aria-hidden="true">/</span><Link href="/tools" className="hover:text-orange-400">Tools</Link><span aria-hidden="true">/</span><span aria-current="page">Deadhead cost calculator</span>
          </nav>
          <p className="mt-5 text-xs font-bold uppercase tracking-wider text-orange-300 sm:text-sm">Free calculator · No signup</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">Trucking <span className="text-orange-400">Deadhead Cost Calculator</span></h1>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300 sm:text-lg sm:leading-8">See what driving empty costs before and after a load. Estimate empty-mile expenses, effective revenue per mile, trip profitability and the impact of a different freight quote.</p>
        </div>
      </section>
      <div className="relative -mt-5"><DeadheadCostCalculator /></div>

      <section className="px-5 py-12 sm:py-16" aria-labelledby="how-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="how-heading" className="text-3xl font-black tracking-tight text-slate-950">How to calculate deadhead costs in trucking</h2>
          <p className="mt-4 leading-8 text-slate-700">A freight quote can look strong on its loaded mileage and still leave much less revenue per mile once you include the drive to pickup and any empty repositioning afterward. Start by assigning all relevant miles to one trip. Use separate estimated MPG for loaded and empty travel, because the fuel cost per mile may differ.</p>
          <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white sm:p-7">
            <h3 className="text-lg font-black text-orange-300">Empty-mile cost formula</h3>
            <p className="mt-3 break-words text-lg font-bold leading-8 sm:text-2xl">Empty miles × (net diesel price ÷ empty MPG + non-fuel cost per mile)</p>
            <p className="mt-3 leading-7 text-slate-300">Non-fuel mileage costs can include maintenance, tires and mileage-based driver pay. Fixed overhead and trip-specific expenses are handled separately in the trip profit calculation. Fuel use is modeled from your MPG inputs, not measured by a telematics device.</p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-xl font-black text-slate-950">Example: 200 empty miles (hypothetical)</h3>
              <p className="mt-3 leading-7 text-slate-600">A truck drives 80 empty miles to pickup, 800 loaded miles and 120 empty miles after delivery. At $4.20 per gallon and 8.4 empty MPG, its estimated empty fuel cost is $100. Add $0.35 of non-fuel mileage costs per mile ($70) and the deadhead estimate totals $170. That is 20% empty mileage and $0.85 per empty mile.</p>
              <p className="mt-3 leading-7 text-slate-600">With $2,000 of gross freight revenue, 7 loaded MPG, $350 allocated fixed costs, $50 other trip expenses and a 2% fee, the modeled trip profit is $630. The gross rate goes from $2.50 per loaded mile to $2.00 per total mile.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-xl font-black text-slate-950">Compare a lower-paying load</h3>
              <p className="mt-3 leading-7 text-slate-600">Keeping the same 800 loaded miles and all other assumptions, another quote pays $1,920 and requires 100 empty miles. The modeled profit is $636.60: $6.60 more than the original example. The empty-mile saving offsets the lower gross revenue after fees.</p>
              <p className="mt-3 leading-7 text-slate-600">Use the alternative comparison to isolate those tradeoffs. If delivery time, loaded mileage, MPG, tolls or other expenses change, recalculate the complete trip instead. Do not compare quotes on total gross pay alone.</p>
            </article>
          </div>
          <h3 className="mt-8 text-xl font-black text-slate-950">What to include before booking a load</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700 sm:text-base">
            <li className="border-l-2 border-orange-400 pl-4"><strong>Map both empty legs.</strong> Estimate the truck-appropriate mileage from your current location to pickup and from delivery toward the next planned destination. Assign each empty leg once, not to two loads.</li>
            <li className="border-l-2 border-orange-400 pl-4"><strong>Use your own records.</strong> Check actual fuel receipts and truck fuel economy. Allocate fixed expenses and time-based compensation once; keep fuel, variable expenses, direct trip expenses and fees separate.</li>
            <li className="border-l-2 border-orange-400 pl-4"><strong>Compare effective gross revenue per all mile.</strong> A high loaded-mile rate may not cover operating expenses when the truck drives considerable empty mileage. Compare the modeled profit and break-even revenue, not just the rate.</li>
            <li className="border-l-2 border-orange-400 pl-4"><strong>Verify your quote and cost assumptions.</strong> Use the all-in expected pay (linehaul, surcharge and confirmed accessorials without duplication). Percentage-based fees are applied to gross revenue; if your fee is assessed on only some revenue, enter an effective percentage. Confirm lane restrictions, schedule, availability and your actual expenses separately.</li>
          </ul>
          <div className="mt-7 rounded-2xl border border-orange-200 bg-orange-50 p-5 sm:p-6">
            <h3 className="font-black text-slate-950">Fuel price reference</h3>
            <p className="mt-2 leading-7 text-slate-700">The <a className="font-bold text-orange-800 underline underline-offset-4" href="https://www.eia.gov/petroleum/gasdiesel/">U.S. Energy Information Administration weekly diesel price update</a> provides national and regional on-highway retail price estimates. Your own net price can be different after discounts and applicable fees. Enter the rate you expect to pay; the tool does not embed or fetch current prices. The illustrative examples are not industry averages or market quotes.</p>
            <p className="mt-3 text-xs leading-5 text-slate-600">Reference checked December 26, 2026.</p>
          </div>
        </div>
      </section>
      <section className="bg-slate-100 px-5 py-12 sm:py-16" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="faq-heading" className="text-3xl font-black text-slate-950">Deadhead cost questions</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {faq.map(([question, answer]) => <article key={question} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-black text-slate-950">{question}</h3><p className="mt-3 leading-7 text-slate-600">{answer}</p></article>)}
          </div>
        </div>
      </section>
      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-black text-slate-950">More free trucking business tools</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/tools" className="rounded-xl bg-slate-950 px-5 py-3 font-bold text-white hover:bg-slate-800">All free trucking tools</Link>
            <Link href="/tools/trucking-cost-per-mile-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Cost per mile calculator</Link>
            <Link href="/tools/trucking-trip-profit-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Trip profit calculator</Link>
            <Link href="/tools/fuel-surcharge-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Fuel surcharge calculator</Link>
            <Link href="/tools/trucking-fuel-cost-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Trucking fuel cost calculator</Link>
            <Link href="/tools/truck-payment-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Truck payment calculator</Link>
            <Link href="/blog/how-to-calculate-trucking-cost-per-mile-owner-operators" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Guide to trucking cost per mile</Link>
          </div>
          <p className="mt-7 text-sm leading-7 text-slate-600">Developed with AI assistance by ONENESS TRANSPORT LLC. This free calculator uses transparent formulas and user-supplied assumptions. Estimates exclude taxes and unentered expenses, do not account for the true route or changing conditions, and are not freight quotes, payment entitlements, accounting, tax, legal or financial advice, or guarantees of earnings.</p>
        </div>
      </section>
    </main>
  );
}
