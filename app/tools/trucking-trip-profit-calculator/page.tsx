import type { Metadata } from "next";
import Link from "next/link";
import { ChartNoAxesCombined } from "lucide-react";
import TruckingTripProfitCalculator from "@/components/tools/TruckingTripProfitCalculator";

const siteUrl = "https://www.onenesstransport.com";
const url = siteUrl + "/tools/trucking-trip-profit-calculator";
const title = "Free Trucking Trip Profit Calculator";
const description = "Estimate truck load profit, revenue per mile, fuel and deadhead costs, daily profit, break-even freight rate and target revenue with this free calculator.";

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
      description,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      publisher: { "@type": "Organization", "@id": siteUrl + "/#organization", name: "ONENESS TRANSPORT LLC", url: siteUrl },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Tools", item: siteUrl + "/tools" },
        { "@type": "ListItem", position: 3, name: "Trucking Trip Profit Calculator", item: url },
      ],
    },
  ],
};

const formulas = [
  ["Total miles", "Loaded miles + deadhead miles", "Every mile on the trip consumes fuel and creates wear, even when no freight revenue is earned on that mile."],
  ["Gross freight revenue", "Linehaul + separate fuel surcharge + separate accessorial revenue", "If you enter an all-in quote, enter zero for amounts already included in it."],
  ["Trip operating costs", "(All miles ÷ MPG × diesel price) + (all miles × mileage costs) + tolls + other trip expenses + (trip days × daily overhead and compensation)", "Daily costs cover the entire time assigned to the load, including waiting. Enter each expense only once."],
  ["Estimated operating surplus", "Gross revenue − operating costs − (gross revenue × fee fraction)", "The result is a planning surplus or loss before tax, after the entered compensation and overhead."],
  ["Break-even and target revenue", "Break-even: operating costs ÷ (1 − fee fraction). Target: operating costs ÷ (1 − fee fraction − target margin fraction).", "Divide either by loaded miles for the corresponding all-in loaded-mile rate. Percentages are divided by 100 to obtain fractions."],
  ["Revenue and profit per mile / day", "Gross revenue ÷ loaded miles or all miles; surplus ÷ all miles or trip days", "The all-mile revenue rate and surplus per day help compare trips with different deadhead distances or durations."],
];

export default function TruckingTripProfitPage() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden bg-slate-950 px-4 py-8 text-white sm:px-6 sm:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.21),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400 sm:text-sm">
            <Link href="/" className="hover:text-orange-400">Home</Link><span aria-hidden="true">/</span>
            <Link href="/tools" className="hover:text-orange-400">Tools</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-slate-200">Trip profit calculator</span>
          </nav>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-orange-400">
            <span className="rounded-xl border border-orange-400/30 bg-orange-500/10 p-2.5"><ChartNoAxesCombined aria-hidden="true" className="size-6 sm:size-8" /></span>
            <p className="text-sm font-bold text-orange-300">Free calculator · No signup</p>
          </div>
          <h1 className="mt-4 max-w-5xl text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">Trucking Trip <span className="text-orange-400">Profit Calculator</span></h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">Estimate what a load could earn after fuel, empty miles, tolls, maintenance, fees and allocated overhead. Compare the freight offer to your break-even and target rates.</p>
        </div>
      </section>

      <TruckingTripProfitCalculator />

      <section className="px-5 py-12 sm:py-16" aria-labelledby="methodology">
        <div className="mx-auto max-w-5xl">
          <h2 id="methodology" className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">How to estimate profit on a truck load</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-600">A high loaded-mile rate alone does not tell you what a trip contributes to your business. Use the full distance and trip duration, record the expenses that actually apply, then compare the expected revenue with the cost of completing the trip.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {[
              ["01", "Enter the full trip", "Include the empty miles to pickup and any repositioning assigned to this load, plus waiting and delivery time."],
              ["02", "Use your own costs", "Enter fuel economy, fuel price, actual tolls, maintenance reserves and a daily allocation of fixed expenses and planned driver pay."],
              ["03", "Review the rate", "Compare all-mile revenue, daily surplus and minimum required revenue. Adjust assumptions before considering the next load."],
            ].map(([n, h, d]) => <article key={h} className="rounded-2xl border border-slate-200 bg-slate-50 p-5"><p className="text-sm font-black text-orange-700">{n}</p><h3 className="mt-2 text-lg font-black text-slate-950">{h}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{d}</p></article>)}
          </div>
          <h2 className="mt-12 text-2xl font-black text-slate-950">Calculation formulas</h2>
          <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {formulas.map(([h, formula, detail]) => <article key={h} className="p-5 sm:p-6"><h3 className="font-black text-slate-950">{h}</h3><p className="mt-2 rounded-lg bg-slate-100 px-4 py-3 font-semibold leading-7 text-slate-900">{formula}</p><p className="mt-3 text-sm leading-7 text-slate-600">{detail}</p></article>)}
          </div>
          <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 p-5 sm:p-6">
            <h3 className="font-black text-slate-950">Important assumptions</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
              <li>The pre-filled sample is hypothetical, not a current fuel price, market rate, company record or recommended freight rate.</li>
              <li>Daily overhead is a planning allocation: for example, divide a month&apos;s fixed costs by the number of days over which you plan to allocate them. Do not count fuel, per-mile reserves or compensation again if entered separately.</li>
              <li>Revenue-based fees apply to all entered gross revenue. If your fee agreement applies to only part of the load, use an effective percentage based on the amount of revenue assessed.</li>
              <li>Amounts already included in an all-in freight quote should not be entered again. Use confirmed or reasonably expected accessorial payments, and do not count reimbursed costs twice.</li>
              <li>The tool does not calculate taxes, official deductible expenses, depreciation or potential unexpected expenses unless you include an applicable budget item. It is not an accounting statement or a guarantee of profit.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-slate-100 px-5 py-12 sm:py-16" aria-labelledby="faq-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="faq-title" className="text-3xl font-black text-slate-950">Frequently asked questions</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-black text-slate-950">What is the difference between this and a cost-per-mile calculator?</h3><p className="mt-3 leading-7 text-slate-600">This tool estimates one load using trip revenue, miles and days. The <Link href="/tools/trucking-cost-per-mile-calculator" className="font-bold text-orange-700 underline underline-offset-4">monthly cost-per-mile calculator</Link> estimates your broader operating costs and freight rate requirements.</p></article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-black text-slate-950">Why does deadhead reduce profit?</h3><p className="mt-3 leading-7 text-slate-600">Empty travel adds fuel and mileage costs, but it does not add loaded mileage revenue on its own. Compare revenue over all miles, not only paid miles.</p></article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-black text-slate-950">How do I compare a short load with a long one?</h3><p className="mt-3 leading-7 text-slate-600">Use one consistent set of cost assumptions and include the full time assigned to each trip. In addition to total surplus, compare estimated surplus per day and per all mile.</p></article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-black text-slate-950">Does this calculator tell me whether to accept a load?</h3><p className="mt-3 leading-7 text-slate-600">No. It provides a cost-based estimate to help with your own review. Verify the rate confirmation, payment terms, actual route, capacity, delivery commitments and business constraints independently.</p></article>
          </div>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-black text-slate-950">Keep planning your trucking business</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/tools" className="rounded-xl bg-slate-950 px-5 py-3 font-bold text-white hover:bg-slate-800">All free trucking tools</Link>
            <Link href="/tools/trucking-cost-per-mile-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Cost per mile calculator</Link>
            <Link href="/blog/how-to-calculate-trucking-cost-per-mile-owner-operators" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Cost-per-mile guide</Link>
            <Link href="/tools/fuel-surcharge-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Fuel surcharge calculator</Link>
            <Link href="/tools/deadhead-cost-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Deadhead cost calculator</Link>
            <Link href="/tools/trucking-fuel-cost-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Trucking fuel cost calculator</Link>
            <Link href="/tools/truck-payment-calculator" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">Truck payment calculator</Link>
            <Link href="/blog/how-to-calculate-trucking-fuel-surcharge" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-700 hover:border-orange-600">Fuel surcharge guide</Link>
          </div>
          <p className="mt-7 text-sm leading-7 text-slate-600">Developed with AI assistance by ONENESS TRANSPORT LLC. The tool uses disclosed formulas and user-supplied assumptions for general business planning, not accounting, tax, legal or financial advice. It is not a freight quote or promise of earnings.</p>
        </div>
      </section>
    </main>
  );
}
