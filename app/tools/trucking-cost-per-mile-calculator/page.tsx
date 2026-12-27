import type { Metadata } from "next";
import Link from "next/link";
import TruckingCostCalculator from "@/components/tools/TruckingCostCalculator";

const siteUrl = "https://www.onenesstransport.com";
const url = siteUrl + "/tools/trucking-cost-per-mile-calculator";
const title = "Free Trucking Cost Per Mile Calculator";
const description = "Calculate trucking cost per mile, loaded-mile break-even, target freight rate and monthly profit using your own fuel, expenses, deadhead and fees.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName: "Oneness Transport",
    title,
    description,
    images: [{ url: "/images/trucking-cost-per-mile-owner-operator-2026.webp", alt: "Illustration of a truck and operating-cost worksheet" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/trucking-cost-per-mile-owner-operator-2026.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": url + "#calculator",
      name: title,
      url,
      description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: "ONENESS TRANSPORT LLC", url: siteUrl },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Tools", item: siteUrl + "/tools" },
        { "@type": "ListItem", position: 3, name: "Trucking Cost Per Mile Calculator", item: url },
      ],
    },
  ],
};

const formulas = [
  { title: "Total monthly costs", formula: "Fixed costs + (all miles ÷ MPG × diesel price) + mileage-based costs", explanation: "All business miles include loaded and empty miles. Fixed costs include planned owner or driver compensation." },
  { title: "Cost per all mile", formula: "Total monthly costs ÷ all business miles", explanation: "This measures the underlying cost of operating the truck before fees based on revenue." },
  { title: "Break-even rate per loaded mile", formula: "Total monthly costs ÷ (1 − revenue fee fraction) ÷ loaded miles", explanation: "This is the modeled all-in rate that covers costs and revenue-based fees, with zero additional operating surplus." },
  { title: "Target rate per loaded mile", formula: "Total monthly costs ÷ (1 − fee fraction − target profit fraction) ÷ loaded miles", explanation: "The margin target is a share of gross revenue, not a markup on costs. Divide percentages by 100 to obtain fractions." },
  { title: "Projected operating surplus", formula: "Loaded miles × planned rate − revenue-based fees − total monthly costs", explanation: "The result is a planning estimate before tax, not accounting profit or a guarantee of future income." },
];

export default function TruckingCostPage() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden bg-slate-950 px-5 py-14 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.17),transparent_44%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400"><Link href="/" className="hover:text-orange-400">Home</Link><span aria-hidden="true" className="mx-2">/</span><Link href="/tools" className="hover:text-orange-400">Tools</Link><span aria-hidden="true" className="mx-2">/</span><span className="text-slate-200" aria-current="page">Cost per mile calculator</span></nav>
          <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-orange-400">Free owner-operator tool</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">Trucking Cost Per Mile Calculator</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">Find your real all-mile operating cost, loaded-mile break-even rate and a target freight rate based on your own expenses and profit goals.</p>
          <a href="#calculator" className="mt-7 inline-flex rounded-xl bg-orange-500 px-6 py-3.5 font-black text-slate-950 transition hover:bg-orange-400">Calculate my costs</a>
          <p className="mt-4 text-sm text-slate-400">Free to use · No signup · Instant results</p>
        </div>
      </section>

      <TruckingCostCalculator />

      <section className="px-5 py-16 sm:py-20" aria-labelledby="methodology">
        <div className="mx-auto max-w-5xl">
          <h2 id="methodology" className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">How the calculator works</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-600">Use one consistent monthly planning period and include the miles you drive without freight. The formulas below explain precisely how your inputs are converted into rates and potential operating surplus.</p>
          <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {formulas.map((formula) => <article key={formula.title} className="p-6 sm:p-7">
              <h3 className="font-black text-slate-950">{formula.title}</h3>
              <p className="mt-2 rounded-lg bg-slate-100 px-4 py-3 font-semibold leading-6 text-slate-900">{formula.formula}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{formula.explanation}</p>
            </article>)}
          </div>
          <div className="mt-8 rounded-2xl border border-orange-200 bg-orange-50 p-6">
            <h3 className="font-black text-slate-950">Important assumptions</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
              <li>The sample values are illustrative, not market averages, company financial records, or recommended rates.</li>
              <li>Model all gross freight income as an all-in rate per loaded mile. Revenue-based fees apply to that entire modeled revenue; use an effective percentage if only part of your revenue incurs fees.</li>
              <li>Costs are cash-budget estimates. Avoid counting financing payments and depreciation for the same expense in this worksheet. Include other expenses and reserves only once.</li>
              <li>The tool does not account for income taxes, separate accessorial revenue, changes in fuel price, lane conditions, or unexpected expenses unless reflected in your inputs.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-black text-slate-950">Frequently asked questions</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-black text-slate-950">Why are loaded and empty miles separate?</h3>
              <p className="mt-3 leading-7 text-slate-600">Your truck incurs costs on both. Dividing total costs only by loaded revenue miles helps reveal the rate required to cover deadhead as well as paid miles.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-black text-slate-950">Is my target rate a current market quote?</h3>
              <p className="mt-3 leading-7 text-slate-600">No. It is a cost-based planning target calculated from the numbers you enter, not a prediction of what a broker or shipper will pay.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-black text-slate-950">Should I include my own pay?</h3>
              <p className="mt-3 leading-7 text-slate-600">Include planned compensation for your labor if you want the remaining surplus to represent money left after paying yourself. Consult an accountant about tax and bookkeeping treatment.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-black text-slate-950">How can I improve the estimate?</h3>
              <p className="mt-3 leading-7 text-slate-600">Use verified records for your own truck, track empty miles, and recalculate after expense or utilization changes. Our <Link href="/blog/how-to-calculate-trucking-cost-per-mile-owner-operators" className="font-bold text-orange-700 underline underline-offset-4 hover:text-orange-800">cost-per-mile guide</Link> explains the cost categories in more detail.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-black text-slate-950">More resources for small carriers</h2>
          <Link href="/tools" className="mt-4 inline-block font-bold text-orange-700 underline underline-offset-4 hover:text-orange-800">Browse all free trucking tools</Link>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/tools/trucking-trip-profit-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Trip profit calculator</Link>
            <Link href="/blog/how-to-calculate-trucking-cost-per-mile-owner-operators" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Cost-per-mile guide</Link>
            <Link href="/tools/deadhead-cost-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Deadhead cost calculator</Link>
            <Link href="/tools/trucking-fuel-cost-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Trucking fuel cost calculator</Link>
            <Link href="/tools/truck-payment-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Truck payment calculator</Link>
            <Link href="/blog/how-to-calculate-trucking-fuel-surcharge" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Fuel surcharge guide</Link>
            <Link href="/blog/freight-factoring-comparison-owner-operators-2026" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Freight factoring guide</Link>
          </div>
          <p className="mt-7 text-sm leading-7 text-slate-600">Developed with AI assistance by ONENESS TRANSPORT LLC. The tool uses the formulas disclosed above and inputs you provide; it is for general business planning, not accounting, tax, legal or financial advice. It is not a freight quote or a promise of income.</p>
        </div>
      </section>
    </main>
  );
}
