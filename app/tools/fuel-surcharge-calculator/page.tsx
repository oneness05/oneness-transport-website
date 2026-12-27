import type { Metadata } from "next";
import Link from "next/link";
import FuelSurchargeCalculator from "@/components/tools/FuelSurchargeCalculator";

const siteUrl = "https://www.onenesstransport.com";
const url = siteUrl + "/tools/fuel-surcharge-calculator";
const title = "Free Fuel Surcharge Calculator for Trucking";
const description = "Calculate your trucking fuel surcharge per mile and per load using the agreed diesel benchmark, base price, MPG and contract miles. Compare actual estimated fuel costs and settlement amounts.";
const image = "/images/trucking-fuel-surcharge-calculator-2026.webp";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, siteName: "Oneness Transport", images: [{ url: image, width: 1672, height: 941, alt: "Truck driver reviewing a fuel receipt and tablet beside a dark blue tractor and white dry van at a diesel island" }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication", "@id": url + "#calculator",
      name: "Fuel Surcharge Calculator", url, description, applicationCategory: "BusinessApplication",
      operatingSystem: "Any", browserRequirements: "Requires JavaScript", isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      image: siteUrl + image, inLanguage: "en-US",
      publisher: { "@type": "Organization", name: "ONENESS TRANSPORT LLC", url: siteUrl },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Tools", item: siteUrl + "/tools" },
        { "@type": "ListItem", position: 3, name: "Fuel Surcharge Calculator", item: url },
      ],
    },
  ],
};

const faq = [
  ["Is there a standard government fuel surcharge?", "No universal EIA surcharge formula applies to every load. The U.S. Energy Information Administration publishes diesel prices, but carrier and shipper agreements determine how the surcharge is calculated. Use the actual written terms."],
  ["Which diesel price should I enter?", "Enter the exact benchmark series, region and week specified in the rate agreement. It may be a national or regional EIA price or a different source. The example price here is hypothetical; the calculator does not automatically fetch current prices."],
  ["Why do rounding rules change the total?", "Rounding the per-mile rate first can change the amount when multiplied by hundreds of miles. If the agreement rounds only the final dollar amount, retain the full rate precision. Confirm the tie-breaking and any other rounding rules."],
  ["What if diesel is cheaper than the base price?", "If the terms set a zero floor, the adjustment becomes zero. If they allow a signed negative adjustment, the calculator can model it. Tiered tables, caps and special minimums must be checked separately against the written schedule."],
  ["Should I include deadhead miles?", "Use the mileage basis specified for the surcharge. For the separate trip fuel estimate, include every mile driven, including empty miles. The two mileage numbers may differ."],
  ["Does the expected surcharge mean the load is profitable?", "No. The surcharge is a revenue adjustment, while estimated fuel expenditure is one operating cost. Maintenance, insurance, equipment, compensation, overhead and fees also matter. Use the trip profit calculator for a broader estimate."],
];

export default function FuelSurchargePage() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g,"\\u003c") }} />
      <section className="relative overflow-hidden bg-slate-950 px-4 pb-12 pt-7 text-white sm:px-6 sm:pb-16 sm:pt-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.16),transparent_55%)]"/>
        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-xs text-slate-300 sm:text-sm"><Link href="/" className="hover:text-orange-400">Home</Link><span aria-hidden="true">/</span><Link href="/tools" className="hover:text-orange-400">Tools</Link><span aria-hidden="true">/</span><span aria-current="page">Fuel surcharge calculator</span></nav>
          <p className="mt-5 text-xs font-bold uppercase tracking-wider text-orange-300 sm:text-sm">Free calculator · No signup</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">Trucking Fuel <span className="text-orange-400">Surcharge Calculator</span></h1>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300 sm:text-lg sm:leading-8">Calculate the surcharge for a dry-van or other freight load, see how changing diesel prices affects the contracted amount, and compare it with your estimated fuel costs.</p>
          <Link href="/diesel-prices" className="mt-4 inline-flex items-center rounded-xl border border-orange-400/50 bg-slate-900 px-4 py-3 text-sm font-bold text-orange-300 hover:border-orange-300">Find the latest weekly EIA diesel price →</Link>
        </div>
      </section>
      <div className="-mt-5 relative"><FuelSurchargeCalculator /></div>

      <section className="px-5 py-12 sm:py-16" aria-labelledby="how-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="how-heading" className="text-3xl font-black tracking-tight text-slate-950">How to calculate a trucking fuel surcharge</h2>
          <p className="mt-4 leading-8 text-slate-700">A common per-mile approach separates the fuel-price difference from the agreed fuel economy. The reference price may be a weekly diesel benchmark, whereas the base price and MPG factor are terms agreed by the parties. Use this calculator only if that method matches your contract.</p>
          <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white sm:p-7">
            <h3 className="text-lg font-black text-orange-300">Per-mile fuel surcharge formula</h3>
            <p className="mt-3 break-words text-lg font-bold leading-8 sm:text-2xl">(Reference diesel price − base fuel price) ÷ contract MPG</p>
            <p className="mt-3 leading-7 text-slate-300">Apply the contract’s floor and per-mile rounding, if any. Multiply the applicable rate by surcharge-eligible miles and round the final dollar amount.</p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 p-5"><h3 className="font-black text-slate-950">Identify the benchmark</h3><p className="mt-2 text-sm leading-7 text-slate-600">Record the named price index, date or effective week, and geographic region. Enter the observed value rather than a guessed price.</p></article>
            <article className="rounded-2xl border border-slate-200 p-5"><h3 className="font-black text-slate-950">Match the written terms</h3><p className="mt-2 text-sm leading-7 text-slate-600">Use the agreed base, MPG, mileage and rounding. An all-in rate should not have an additional surcharge counted again.</p></article>
            <article className="rounded-2xl border border-slate-200 p-5"><h3 className="font-black text-slate-950">Reconcile your settlement</h3><p className="mt-2 text-sm leading-7 text-slate-600">Compare the separately itemized charge with the modeled result. Investigate differences using the contract, benchmark and settlement records.</p></article>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6"><h3 className="text-xl font-black text-slate-950">Worked example (hypothetical)</h3><p className="mt-3 leading-7 text-slate-600">A $4.20 reference diesel price, $1.50 base, 6 MPG and 900 eligible miles gives ($4.20 − $1.50) ÷ 6 = $0.45 per mile. The estimated surcharge is $405.00. These figures are illustrative, not current fuel prices or recommended rates.</p></article>
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6"><h3 className="text-xl font-black text-slate-950">Fuel cost versus surcharge</h3><p className="mt-3 leading-7 text-slate-600">The optional comparison estimates gallons as all trip miles divided by estimated actual MPG. Multiplying those gallons by net price estimates fuel expense. The variance is gallons multiplied by net price minus the base price; a positive surcharge-minus-variance result is not business profit.</p></article>
          </div>
          <div className="mt-7 rounded-2xl border border-orange-200 bg-orange-50 p-5 sm:p-6"><h3 className="font-black text-slate-950">Official diesel benchmark sources</h3><p className="mt-2 leading-7 text-slate-700">EIA publishes weekly on-highway retail diesel prices but does not set or recommend surcharge terms. Use the benchmark specified in your agreement, including the correct release and effective week.</p><ul className="mt-3 space-y-2 text-sm font-bold text-orange-800"><li><a className="underline underline-offset-4" href="https://www.eia.gov/petroleum/gasdiesel/">EIA Gasoline and Diesel Fuel Update</a></li><li><a className="underline underline-offset-4" href="https://www.eia.gov/tools/Faqs/faq.php?id=2&t=5">EIA: How do I calculate diesel fuel surcharges?</a></li></ul><p className="mt-3 text-xs leading-5 text-slate-600">Source guidance checked December 26, 2026. No current prices are embedded.</p></div>
        </div>
      </section>
      <section className="bg-slate-100 px-5 py-12 sm:py-16" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-5xl"><h2 id="faq-heading" className="text-3xl font-black text-slate-950">Fuel surcharge questions</h2><div className="mt-6 grid gap-4 md:grid-cols-2">{faq.map(([question,answer])=><article key={question} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-black text-slate-950">{question}</h3><p className="mt-3 leading-7 text-slate-600">{answer}</p></article>)}</div></div>
      </section>
      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl"><h2 className="text-2xl font-black text-slate-950">Plan the rest of your load costs</h2><div className="mt-5 flex flex-wrap gap-3"><Link href="/tools" className="rounded-xl bg-slate-950 px-5 py-3 font-bold text-white hover:bg-slate-800">All free trucking tools</Link><Link href="/tools/trucking-trip-profit-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Trip profit calculator</Link><Link href="/tools/trucking-cost-per-mile-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Cost per mile calculator</Link><Link href="/tools/deadhead-cost-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Deadhead cost calculator</Link>
            <Link href="/tools/trucking-fuel-cost-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Trucking fuel cost calculator</Link>
            <Link href="/tools/truck-payment-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Truck payment calculator</Link><Link href="/blog/how-to-calculate-trucking-fuel-surcharge" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Fuel surcharge guide</Link></div><p className="mt-7 text-sm leading-7 text-slate-600">Developed with AI assistance by ONENESS TRANSPORT LLC. This free tool uses disclosed formulas and user-supplied assumptions. It is a general planning aid, not an invoice, freight quote, accounting or legal advice, or proof of payment entitlement. Confirm the written contract and actual receipts; bracketed tables, caps, and other non-linear schedules are not implemented.</p></div>
      </section>
    </main>
  );
}
