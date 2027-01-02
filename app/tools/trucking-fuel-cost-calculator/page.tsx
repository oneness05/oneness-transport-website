import type { Metadata } from "next";
import Link from "next/link";
import QuickFuelCostCalculator from "@/components/tools/QuickFuelCostCalculator";
import TruckingFuelCostCalculator from "@/components/tools/TruckingFuelCostCalculator";

const siteUrl = "https://www.onenesstransport.com";
const url = siteUrl + "/tools/trucking-fuel-cost-calculator";
const title = "Fuel Cost Calculator – Gas, Diesel & Truck Trip Costs";
const description = "Calculate gas or diesel costs for any trip from distance, MPG or L/100 km and fuel price. Includes round trips, cost per mile and a detailed semi-truck fuel calculator.";
const image = "/images/texas-dry-van-carrier.webp";
const imageAlt = "Illustration of a navy tractor pulling a white dry van on a Texas highway";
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
      name: "Fuel Cost Calculator", url, description,
      applicationCategory: "UtilitiesApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      image: siteUrl + image, inLanguage: "en-US",
      publisher: { "@type": "Organization", "@id": siteUrl + "/#organization", name: "ONENESS TRANSPORT LLC", url: siteUrl },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Tools", item: siteUrl + "/tools" },
        { "@type": "ListItem", position: 3, name: "Fuel Cost Calculator", item: url },
      ],
    },
  ],
};

const faq = [
  ["How do I calculate the fuel cost for a car trip?", "Divide the total trip distance in miles by your vehicle’s miles per US gallon, then multiply by the price per gallon. For metric inputs, multiply distance in kilometers by liters per 100 kilometers, divide by 100, and multiply by the price per liter. Enter your own fuel price; the calculator does not look up live prices."],
  ["Can I calculate a round trip?", "Yes. Enter the one-way distance and select Round trip to double it. If your return journey is a different distance, enter the combined mileage with Round trip unchecked. The quick estimate assumes the same fuel economy and price throughout."],
  ["Can I calculate gas and diesel costs for any vehicle?", "Yes. The quick estimate works for gasoline or diesel cars, SUVs, pickup trucks, vans and semi-trucks. For commercial trucks, open the detailed trucking calculator to include loaded and empty miles, separate idling, DEF and fuel discounts."],
  ["How much diesel does a semi-truck use on a trip?", "Divide loaded miles by loaded MPG, divide empty miles by empty MPG, and add the gallons for any idling not already counted. There is no single consumption figure for every truck or route. Use your own measured fuel economy and operating conditions."],
  ["How do I calculate diesel cost per mile?", "Multiply the estimated diesel gallons by your expected net diesel price, then divide the resulting cost by all miles traveled. This tool also shows fuel-related cost per mile with DEF and entered fees included. Rates are unavailable when the relevant mileage is zero."],
  ["Can I use the calculator with a fuel card?", "Yes. Enter the posted diesel price and your expected effective per-gallon discount. If the card quotes a net price, enter that price with a zero discount. Add applicable trip-level transaction fees separately, but do not include fees already built into the price. Confirm actual settlement prices and card terms."],
  ["How should I estimate DEF?", "Enter the number of DEF gallons used per 100 gallons of diesel based on your own records, then enter the DEF price. The tool multiplies total modeled diesel gallons by that percentage. DEF usage can vary with operating conditions. Enter zero if DEF is excluded from your calculation."],
  ["Does this calculate the amount of fuel I must buy?", "No. Estimated consumption and purchases are different: fuel already in the tank counts toward available inventory, and a fill-up might cover more than one trip. It does not estimate safe reserve levels, tank capacity or fuel-stop locations."],
  ["Is this an IFTA fuel-tax calculator?", "No. It estimates trip-level fuel expenses using your entered prices. It does not calculate jurisdiction-specific fuel-tax liability, credits, distance records or filing amounts. Keep those records separately."],
  ["What is the difference between fuel cost and fuel surcharge?", "Fuel cost is what your truck is estimated to consume and spend. A surcharge is a contractual revenue component that may partially offset fuel expenses, depending on the agreed calculation. Use the separate fuel surcharge calculator to model that amount."],
];

export default function Page() {
  return <main className="bg-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g,"\\u003c") }}/>
    <section className="relative overflow-hidden bg-slate-950 px-4 pb-12 pt-7 text-white sm:px-6 sm:pb-16 sm:pt-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.15),transparent_55%)]" aria-hidden="true"/>
      <div className="relative mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-300 sm:text-sm"><Link href="/" className="hover:text-orange-400">Home</Link><span aria-hidden="true" className="mx-2">/</span><Link href="/tools" className="hover:text-orange-400">Tools</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page">Fuel cost calculator</span></nav>
        <p className="mt-5 text-xs font-bold uppercase tracking-wide text-orange-300 sm:text-sm">Free calculator · No signup</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">Fuel Cost <span className="text-orange-400">Calculator</span></h1>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300 sm:text-lg sm:leading-8">Estimate the gas or diesel cost of any trip in seconds. Enter distance, fuel economy and price for your car, SUV, pickup or semi-truck.</p>
      </div>
    </section>
    <div className="relative -mt-5 bg-slate-100 pb-10">
      <QuickFuelCostCalculator/>
      <details id="advanced-truck-fuel" className="group mx-auto mt-5 max-w-6xl scroll-mt-24 px-4 sm:px-6">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl border border-slate-300 bg-white p-4 font-bold text-slate-950 shadow-sm hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 sm:p-6 [&::-webkit-details-marker]:hidden">
          <span><span className="block text-base sm:text-xl">Advanced trucking fuel calculator</span><span className="mt-1 block text-xs font-normal leading-5 text-slate-600 sm:text-sm">Loaded and empty miles, idling, DEF, diesel discounts and fuel price comparisons.</span></span>
          <span className="shrink-0 rounded-full bg-slate-100 px-3 py-2 text-xl font-black text-orange-700 group-open:rotate-180" aria-hidden="true">⌄</span>
        </summary>
        <div className="mt-4 -mx-4 sm:-mx-6"><TruckingFuelCostCalculator/></div>
      </details>
      <p id="diesel-stop-worksheet" className="mx-auto mt-5 max-w-6xl scroll-mt-28 px-4 text-sm leading-6 text-slate-700 sm:px-6 sm:text-base">
        <a href="/worksheets/diesel-stop-comparison.pdf" className="font-bold text-orange-800 underline underline-offset-4 hover:text-orange-950">Compare two diesel stops (fillable PDF)</a>. Check whether a fuel discount covers the extra miles and fees.
      </p>
    </div>
    <section className="px-5 pt-10 sm:pt-14" aria-labelledby="quick-how-heading">
      <div className="mx-auto max-w-5xl">
        <h2 id="quick-how-heading" className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">How to calculate fuel cost for a trip</h2>
        <p className="mt-3 leading-7 text-slate-700">Find your total distance, actual vehicle fuel economy and expected price at the pump. The quick calculator estimates the fuel you will consume and the amount you will spend at that price. Use the metric option for kilometers and liters; fuel prices remain in US dollars.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="font-black text-slate-950">Miles and US gallons</h3><p className="mt-2 font-semibold text-slate-800">Fuel cost = miles ÷ MPG × price per gallon</p></div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="font-black text-slate-950">Kilometers and liters</h3><p className="mt-2 font-semibold text-slate-800">Fuel cost = km × L/100 km ÷ 100 × price per liter</p></div>
        </div>
        <p className="mt-4 leading-7 text-slate-700">For example, a 300-mile trip in a car averaging 25 MPG at an illustrative $3.50 per gallon uses 12 gallons and costs $42 one way. A return trip over the same distance would cost $84 at the same efficiency and price. Real fuel economy can change with traffic, speed, weather, towing and load weight.</p>
      </div>
    </section>

    <section className="px-5 py-12 sm:py-16" aria-labelledby="how-heading">
      <div className="mx-auto max-w-5xl">
        <h2 id="how-heading" className="text-3xl font-black tracking-tight text-slate-950">How to calculate trucking fuel costs</h2>
        <p className="mt-4 leading-8 text-slate-700">A loaded-mile estimate alone can understate fuel expenses when a truck has empty travel before pickup, repositioning after delivery or additional idling. To build a trip budget, start with mileage and driving fuel economy, then add any separate idle fuel burn. Calculate diesel at the net price you expect to pay and account for DEF and fuel-related fees separately.</p>
        <div className="mt-6 space-y-4 rounded-2xl bg-slate-950 p-5 text-white sm:p-7">
          <div><h3 className="text-lg font-black text-orange-300">Estimated diesel gallons</h3><p className="mt-2 break-words text-lg font-bold leading-8 sm:text-2xl">Loaded miles ÷ loaded MPG + empty miles ÷ empty MPG + idle hours × gallons per hour</p></div>
          <div className="border-t border-white/15 pt-4"><h3 className="text-lg font-black text-orange-300">Total fuel-related cost</h3><p className="mt-2 break-words text-lg font-bold leading-8 sm:text-2xl">Diesel gallons × net diesel price + DEF gallons × DEF price + fuel fees</p></div>
          <p className="text-sm leading-7 text-slate-300">Net diesel price = pump price minus per-gallon discount. Modeled DEF gallons = total diesel gallons × your DEF usage percentage ÷ 100. Divide fuel-related cost by total miles to find the fuel-related expense per mile.</p>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-xl font-black text-slate-950">Example: a 1,000-mile trip</h3>
            <p className="mt-3 leading-7 text-slate-600">Assume 800 loaded miles at 7 MPG, 200 empty miles at 8 MPG and 5 extra idle hours at 0.8 gallons/hour. That gives about 143.29 gallons of diesel. At a hypothetical $4.50 pump price and a 30-cent discount, the net price is $4.20, making diesel cost $601.80.</p>
            <p className="mt-3 leading-7 text-slate-600">At an illustrative DEF usage ratio of 3% and $4 per gallon, estimated DEF costs $17.19. Add $3 in fees: the total is $621.99, or about $0.622 per total mile. The calculator uses unrounded intermediate values.</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-xl font-black text-slate-950">Compare price and efficiency</h3>
            <p className="mt-3 leading-7 text-slate-600">Test a different net price of $4.00 and alternative driving MPG of 7.5 loaded and 8.5 empty. Keep all other inputs unchanged. The modeled fuel-related total is $555.89, a saving of $66.11 per trip. At eight identical trips per month, that would be $528.85 in savings.</p>
            <p className="mt-3 leading-7 text-slate-600">These are arithmetic examples, not market prices, expected mileage improvements, or fuel-card offers. Change the inputs to model your own conditions. A lower net price can still be offset by additional fees or route changes.</p>
          </article>
        </div>
        <h3 className="mt-8 text-xl font-black text-slate-950">Before you estimate your next load</h3>
        <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700 sm:text-base">
          <li className="border-l-2 border-orange-400 pl-4"><strong>Use truck-appropriate route miles.</strong> Include the return or repositioning mileage you assign to this load. Do not count the same empty mile on two trips.</li>
          <li className="border-l-2 border-orange-400 pl-4"><strong>Use actual consumption records.</strong> Compare fuel receipts, mileage and onboard data over a consistent period. If your MPG already reflects idling, set extra idling to zero.</li>
          <li className="border-l-2 border-orange-400 pl-4"><strong>Compare net diesel prices, not just advertised discounts.</strong> Include transaction fees only when not already reflected in the quoted price. If two fuel options have different fees or detours, run two complete estimates.</li>
          <li className="border-l-2 border-orange-400 pl-4"><strong>Keep expense categories separate.</strong> DEF, fuel fees and diesel are included here, but maintenance, tires, insurance, equipment, wages and tolls are not. Add those in your broader trip or cost-per-mile budget.</li>
        </ul>
        <div className="mt-7 rounded-2xl border border-orange-200 bg-orange-50 p-5 sm:p-6">
          <h3 className="font-black text-slate-950">Where to check diesel prices</h3>
          <p className="mt-2 leading-7 text-slate-700">Use the <a className="font-bold text-orange-800 underline underline-offset-4" href="https://www.eia.gov/petroleum/gasdiesel/">U.S. Energy Information Administration&apos;s weekly retail diesel price update</a> as a national or regional reference. Those prices are not a personalized fuel-card quote. Verify your expected station price, taxes and discount against your own receipts or card terms. This calculator does not automatically fetch diesel prices or recommend a fuel stop.</p>
          <p className="mt-3 text-xs leading-5 text-slate-600">Reference checked December 27, 2026.</p>
        </div>
      </div>
    </section>
    <section className="bg-slate-100 px-5 py-12 sm:py-16" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-5xl"><h2 id="faq-heading" className="text-3xl font-black text-slate-950">Fuel cost calculator questions</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">{faq.map(([question,answer])=><article key={question} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-black text-slate-950">{question}</h3><p className="mt-3 leading-7 text-slate-600">{answer}</p></article>)}</div>
      </div>
    </section>
    <section className="px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-black text-slate-950">More free trucking tools</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/tools" className="rounded-xl bg-slate-950 px-5 py-3 font-bold text-white hover:bg-slate-800">All free trucking tools</Link>
          {[
            ["/tools/trucking-cost-per-mile-calculator","Cost per mile calculator"],
            ["/tools/trucking-trip-profit-calculator","Trip profit calculator"],
            ["/tools/fuel-surcharge-calculator","Fuel surcharge calculator"],
            ["/tools/deadhead-cost-calculator","Deadhead cost calculator"],
            ["/tools/truck-payment-calculator","Truck payment calculator"],
            ["/blog/owner-operator-fuel-card-comparison-2026","Fuel card comparison guide"],
          ].map(([href,label])=><Link key={href} href={href} className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">{label}</Link>)}
        </div>
        <p className="mt-7 text-sm leading-7 text-slate-600">Developed with AI assistance by ONENESS TRANSPORT LLC. Estimates are based on user-entered assumptions, exclude unentered costs, and are not fuel quotes, tax calculations, accounting or financial advice, or guaranteed savings. Verify results against your own records and actual operating conditions.</p>
      </div>
    </section>
  </main>;
}
