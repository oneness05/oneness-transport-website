import type { Metadata } from "next";
import Link from "next/link";
import TruckPaymentCalculator from "@/components/tools/TruckPaymentCalculator";

const siteUrl = "https://www.onenesstransport.com";
const url = siteUrl + "/tools/truck-payment-calculator";
const title = "Free Truck Payment Calculator – Semi-Truck & Trailer Loan";
const description = "Estimate semi-truck and trailer loan payments, down payment, total interest and amortization. Compare financing terms and model extra principal payments for free.";
const image = "/images/texas-dry-van-carrier.webp";
const imageAlt = "Illustration of a navy semi-truck with a white dry van trailer on a Texas highway";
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
      name: "Truck Payment Calculator", url, description,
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
        { "@type": "ListItem", position: 3, name: "Truck Payment Calculator", item: url },
      ],
    },
  ],
};

const faq = [
  ["Can I calculate a semi-truck payment or a trailer payment separately?", "Yes. Enter the price of the equipment you are financing and zero for the other item. Enter the quoted financed taxes and fees, cash costs, down payment, fixed annual interest rate and monthly term. If you have separate loans for a truck and trailer, calculate each one separately because the terms and payment schedules may differ."],
  ["How do I calculate a commercial truck monthly payment?", "First calculate the principal financed: equipment price plus financed fees and taxes, minus down payment. For a fixed-rate monthly amortizing loan, apply the interest rate per month and number of payments to the standard amortization formula. The schedule allocates each payment between interest and principal and adjusts the final payment to the remaining balance."],
  ["Do I enter APR or the annual interest rate?", "Use the fixed annual interest rate used to calculate interest on the balance. APR is a different measure that may account for certain borrowing charges. This calculator does not compute APR or assume that consumer lending disclosures apply to your commercial equipment loan. Ask the lender which rate and fee terms are used for the actual payment calculation."],
  ["Will making extra payments always save interest?", "The savings shown here assume a monthly reducing-balance loan in which extra payments go toward principal immediately and do not incur penalties. Contracts can use different calculation methods, payment application rules or prepayment charges. Verify your own agreement before using the estimate to make an early payment."],
  ["Is a lower monthly payment always cheaper?", "No. For the same amount financed and positive rate, extending a term typically reduces the regular payment while increasing total interest. Compare the full amount paid and closing costs rather than judging the loan solely by its monthly payment."],
  ["Does the calculator estimate a balloon loan, lease or actual dealer quote?", "No. It models fixed-rate, fully amortizing monthly loans only. It does not handle residual or balloon payments, trade-ins, daily accrual, variable rates, leases, tax rules, lender eligibility or live rates. Enter actual fees as quoted and request the official financing schedule for other loan structures."],
  ["Can I download the amortization schedule?", "Yes. Choose the regular plan or the plan with extra principal, then select Download CSV. The file is generated locally on your device. The annual cards summarize payments and remaining balance, and the monthly table gives each modeled payment in detail."],
];

export default function Page() {
  return <main className="bg-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g,"\\u003c") }}/>
    <section className="relative overflow-hidden bg-slate-950 px-4 pb-12 pt-7 text-white sm:px-6 sm:pb-16 sm:pt-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.15),transparent_55%)]" aria-hidden="true"/>
      <div className="relative mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-300 sm:text-sm"><Link href="/" className="hover:text-orange-400">Home</Link><span aria-hidden="true" className="mx-2">/</span><Link href="/tools" className="hover:text-orange-400">Tools</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page">Truck payment calculator</span></nav>
        <p className="mt-5 text-xs font-bold uppercase tracking-wide text-orange-300 sm:text-sm">Free calculator · No signup</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">Truck <span className="text-orange-400">Payment Calculator</span></h1>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300 sm:text-lg sm:leading-8">Estimate a semi-truck or trailer loan payment, compare loan lengths, and see how extra principal changes the modeled payoff schedule. Plan equipment financing with your own quotes and assumptions.</p>
      </div>
    </section>
    <div className="relative -mt-5"><TruckPaymentCalculator/></div>

    <section className="px-5 py-12 sm:py-16" aria-labelledby="how-heading">
      <div className="mx-auto max-w-5xl">
        <h2 id="how-heading" className="text-3xl font-black tracking-tight text-slate-950">How to calculate semi-truck and trailer payments</h2>
        <p className="mt-4 leading-8 text-slate-700">An equipment purchase involves more than the advertised price. When evaluating a financing quote, separate the vehicle price, taxes and fees that will be financed, cash due at signing, the interest rate, and the loan term. Enter quoted dollar amounts rather than relying on generic tax rates. The monthly payment estimate does not represent all costs of operating a truck.</p>
        <div className="mt-6 space-y-4 rounded-2xl bg-slate-950 p-5 text-white sm:p-7">
          <div><h3 className="text-lg font-black text-orange-300">Amount financed</h3><p className="mt-2 break-words text-lg font-bold leading-8 sm:text-2xl">Truck price + trailer price + financed taxes and fees − down payment</p></div>
          <div className="border-t border-white/15 pt-4"><h3 className="text-lg font-black text-orange-300">Fixed-rate monthly payment formula</h3><p className="mt-2 break-words text-lg font-bold leading-8 sm:text-2xl">Payment = P × r ÷ (1 − (1 + r)<sup>−n</sup>)</p><p className="mt-3 text-sm leading-7 text-slate-300">P is the financed principal; r is the fixed annual interest rate divided by 1,200 (when entered as a percentage); n is the number of monthly payments. At 0% interest, the regular payment is principal divided by the term. The calculator rounds the ledger to cents and adjusts the last payment to clear the balance.</p></div>
          <p className="text-sm leading-7 text-slate-300">Each modeled month, interest is calculated from the remaining principal. The rest of the payment reduces that balance. Total cash outlay equals the down payment, cash-only costs and all scheduled loan payments.</p>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-xl font-black text-slate-950">Example: a combined truck and trailer loan</h3>
            <p className="mt-3 leading-7 text-slate-600">Assume a $100,000 tractor, $30,000 trailer, $5,000 in financed costs and $25,000 down. That leaves $110,000 financed. Another $1,000 in cash-only costs brings cash at closing to $26,000.</p>
            <p className="mt-3 leading-7 text-slate-600">Using an illustrative 8% fixed annual interest rate for 60 months, the modeled regular payment is $2,230.40. Total interest is $23,824.21 and total cash outlay is $159,824.21. The final payment is adjusted slightly for cent rounding.</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-xl font-black text-slate-950">Compare a longer term or extra principal</h3>
            <p className="mt-3 leading-7 text-slate-600">At the same illustrative rate, extending the term to 72 months reduces the regular monthly payment to $1,928.66, but adds $5,039 of modeled lifetime interest compared with 60 months.</p>
            <p className="mt-3 leading-7 text-slate-600">Alternatively, the original 60-month plan with an extra $250 paid toward principal each month would finish in 53 months in this model, saving $2,988.22 of interest. These are hypothetical calculations, not available financing offers. Actual early-payoff terms may differ.</p>
          </article>
        </div>
        <h3 className="mt-8 text-xl font-black text-slate-950">What to check before financing equipment</h3>
        <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700 sm:text-base">
          <li className="border-l-2 border-orange-400 pl-4"><strong>Review the written purchase quote.</strong> Separate cash-only amounts from costs added to the loan. If the lender finances insurance products or other optional charges, enter them only when actually included in the quoted principal.</li>
          <li className="border-l-2 border-orange-400 pl-4"><strong>Confirm the interest calculation and payment schedule.</strong> Ask whether the rate is fixed or variable, interest accrues daily or monthly, and the final scheduled payment clears the balance or includes a balloon. The model here assumes fixed monthly amortization.</li>
          <li className="border-l-2 border-orange-400 pl-4"><strong>Compare total costs and cash flow.</strong> A smaller regular payment may require a longer obligation. Compare closing cash, payment amounts and total interest, and account for insurance, fuel, maintenance, downtime and other business costs separately.</li>
          <li className="border-l-2 border-orange-400 pl-4"><strong>Verify how extra payments work.</strong> Confirm with the lender that additional amounts reduce principal, and ask about any early payoff costs or restrictions. Do not assume the model&apos;s savings apply to every loan contract.</li>
        </ul>
        <div className="mt-7 rounded-2xl border border-orange-200 bg-orange-50 p-5 sm:p-6">
          <h3 className="font-black text-slate-950">Understand interest rates and loan structures</h3>
          <p className="mt-2 leading-7 text-slate-700">The Consumer Financial Protection Bureau&apos;s consumer-auto educational guides explain <a className="font-bold text-orange-800 underline underline-offset-4" href="https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loan-interest-rate-and-the-apr-en-733/">the distinction between interest rate and APR</a> and <a className="font-bold text-orange-800 underline underline-offset-4" href="https://www.consumerfinance.gov/ask-cfpb/whats-the-difference-between-a-simple-interest-rate-and-precomputed-interest-on-an-auto-loan-en-841/">the differences between reducing-balance and precomputed interest</a>. These are useful background on loan mechanics, not a statement that consumer disclosure or protection rules apply to commercial truck financing. Ask your lender for the actual commercial equipment terms.</p>
          <p className="mt-3 text-xs leading-5 text-slate-600">References checked December 27, 2026.</p>
        </div>
      </div>
    </section>
    <section className="bg-slate-100 px-5 py-12 sm:py-16" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-5xl"><h2 id="faq-heading" className="text-3xl font-black text-slate-950">Truck payment questions</h2><div className="mt-6 grid gap-4 md:grid-cols-2">{faq.map(([question,answer])=><article key={question} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-black text-slate-950">{question}</h3><p className="mt-3 leading-7 text-slate-600">{answer}</p></article>)}</div></div>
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
            ["/tools/trucking-fuel-cost-calculator","Trucking fuel cost calculator"],
          ].map(([href,label])=><Link key={href} href={href} className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-orange-800 hover:border-orange-600">{label}</Link>)}
        </div>
        <p className="mt-7 text-sm leading-7 text-slate-600">Developed with AI assistance by ONENESS TRANSPORT LLC. This educational calculator does not offer financing, determine credit eligibility or establish official payments or payoff amounts. Its modeled estimates are not an APR disclosure, financial, tax or legal advice, or promises of savings. Verify all loan terms and results with the lender.</p>
      </div>
    </section>
  </main>;
}
