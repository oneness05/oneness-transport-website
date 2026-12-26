import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://www.onenesstransport.com";
const url = siteUrl + "/tools";
const title = "Free Trucking Tools & Calculators";
const description =
  "Free trucking tools for owner-operators and small carriers. Use the cost-per-mile and break-even calculator today, and explore our upcoming freight planning tools.";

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

type Tool = {
  name: string;
  description: string;
  result: string;
  href?: string;
};

const tools: Tool[] = [
  {
    name: "Trucking Cost Per Mile Calculator",
    description: "Estimate your monthly operating costs, including fuel, equipment, insurance, maintenance, deadhead miles and revenue-based fees.",
    result: "Cost per mile, break-even rate and target freight rate",
    href: "/tools/trucking-cost-per-mile-calculator",
  },
  {
    name: "Trucking Trip Profit Calculator",
    description: "Plan individual loads with anticipated freight revenue, loaded and empty miles, fuel, tolls and other trip expenses.",
    result: "Estimated profit or loss for one trip",
  },
  {
    name: "Fuel Surcharge Calculator",
    description: "Estimate a fuel surcharge from a diesel price, base fuel price and assumed fuel economy. Compare the result with your contract terms.",
    result: "Estimated fuel surcharge per mile and per load",
  },
  {
    name: "Deadhead Cost Calculator",
    description: "Understand the cost of driving an empty truck, including the impact of unpaid miles on a load’s effective rate.",
    result: "Empty-mile cost and effective rate per total mile",
  },
  {
    name: "Trucking Fuel Cost Calculator",
    description: "Plan diesel expenses using trip distance, estimated miles per gallon and your expected fuel price.",
    result: "Estimated fuel gallons and total fuel expense",
  },
  {
    name: "Truck Payment Calculator",
    description: "Explore how purchase price, down payment, interest rate and financing term could affect an equipment payment.",
    result: "Estimated monthly loan payment and total interest",
  },
];

const availableTools = tools.filter((tool) => tool.href);
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": url + "#page",
      url,
      name: title,
      description,
      inLanguage: "en-US",
      isAccessibleForFree: true,
      isPartOf: { "@id": siteUrl + "/#website" },
      publisher: { "@type": "Organization", "@id": siteUrl + "/#organization", name: "ONENESS TRANSPORT LLC", url: siteUrl },
      mainEntity: {
        "@type": "ItemList",
        name: "Available free trucking calculators",
        numberOfItems: availableTools.length,
        itemListElement: availableTools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: siteUrl + tool.href,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Tools", item: url },
      ],
    },
  ],
};

export default function ToolsPage() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden bg-slate-950 px-5 py-14 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.18),transparent_48%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
            <Link href="/" className="hover:text-orange-400">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-slate-200">Tools</span>
          </nav>
          <h1 className="mt-7 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            Free trucking tools <span className="text-orange-400">&amp; calculators</span>
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            Practical resources for owner-operators, dispatchers and small carriers. Start with your actual operating costs, then explore tools we are developing for trip expenses, fuel and equipment planning.
          </p>
          <a href="#tool-directory" className="mt-7 inline-flex rounded-xl bg-orange-500 px-6 py-3.5 font-black text-slate-950 transition hover:bg-orange-400">Explore trucking tools</a>
          <p className="mt-4 text-sm text-slate-400">Free to use · No signup for the available calculator</p>
        </div>
      </section>

      <section id="tool-directory" aria-labelledby="directory-heading" className="scroll-mt-36 bg-slate-50 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="directory-heading" className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Choose a trucking tool</h2>
              <p className="mt-3 max-w-2xl leading-7 text-slate-600">Open an available calculator or see what is planned for this resource library.</p>
            </div>
            <p className="text-sm font-semibold text-slate-600">{availableTools.length} available · {tools.length - availableTools.length} coming soon</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {tools.map((tool) => (
              <article key={tool.name} className={`flex min-w-0 flex-col rounded-2xl border bg-white p-6 sm:p-7 ${tool.href ? "border-orange-300 shadow-md shadow-orange-100/60" : "border-slate-200 shadow-sm"}`}>
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${tool.href ? "bg-emerald-600" : "bg-slate-400"}`} />
                  <span className={`text-xs font-bold uppercase tracking-wide ${tool.href ? "text-emerald-700" : "text-slate-600"}`}>{tool.href ? "Available now" : "Coming soon"}</span>
                </div>
                <h3 className="mt-5 text-xl font-black leading-snug tracking-tight text-slate-950 sm:text-2xl">{tool.name}</h3>
                <p className="mt-3 flex-1 leading-7 text-slate-600">{tool.description}</p>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{tool.href ? "What you can calculate" : "Planned result"}</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-slate-900">{tool.result}</p>
                </div>
                {tool.href ? (
                  <Link href={tool.href} aria-label={`Open ${tool.name}`} className="mt-6 inline-flex items-center justify-center rounded-xl bg-orange-500 px-5 py-3.5 font-black text-slate-950 transition hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">
                    Open calculator <span aria-hidden="true" className="ml-2">&rarr;</span>
                  </Link>
                ) : (
                  <p className="mt-6 rounded-xl bg-slate-100 px-5 py-3.5 text-center text-sm font-semibold text-slate-600">In development</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:py-20" aria-labelledby="planning-heading">
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[1fr_0.8fr] lg:items-start">
          <div>
            <h2 id="planning-heading" className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Start with your actual trucking expenses</h2>
            <p className="mt-4 leading-8 text-slate-600">Before evaluating a load, work out how much it costs to run your truck. Gather records for one consistent period instead of relying on an industry average or another carrier&apos;s numbers.</p>
            <ul className="mt-6 space-y-4 text-slate-700">
              <li className="border-l-2 border-orange-400 pl-4"><strong className="text-slate-950">Mileage:</strong> record loaded and empty miles separately.</li>
              <li className="border-l-2 border-orange-400 pl-4"><strong className="text-slate-950">Operating costs:</strong> use your fuel price, fuel economy, maintenance, equipment and insurance costs.</li>
              <li className="border-l-2 border-orange-400 pl-4"><strong className="text-slate-950">Revenue:</strong> consider your actual freight income and any percentage-based fees.</li>
            </ul>
            <Link href="/tools/trucking-cost-per-mile-calculator" className="mt-7 inline-flex font-bold text-orange-700 underline underline-offset-4 hover:text-orange-800">Calculate your cost per mile</Link>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">Trucking business guides</h2>
            <p className="mt-3 leading-7 text-slate-600">Learn how the numbers work before using your results.</p>
            <ul className="mt-5 divide-y divide-slate-200">
              <li className="py-4"><Link href="/blog/how-to-calculate-trucking-cost-per-mile-owner-operators" className="font-bold leading-6 text-orange-700 underline underline-offset-4 hover:text-orange-800">How to calculate trucking cost per mile</Link></li>
              <li className="py-4"><Link href="/blog/how-to-calculate-trucking-fuel-surcharge" className="font-bold leading-6 text-orange-700 underline underline-offset-4 hover:text-orange-800">How to calculate a fuel surcharge</Link></li>
              <li className="py-4"><Link href="/blog/owner-operator-preventive-maintenance-checklist-2026" className="font-bold leading-6 text-orange-700 underline underline-offset-4 hover:text-orange-800">Owner-operator maintenance checklist</Link></li>
              <li className="pt-4"><Link href="/blog" className="font-bold text-slate-900 hover:text-orange-700">Explore the trucking blog &rarr;</Link></li>
            </ul>
          </aside>
        </div>
      </section>
      <section className="border-t border-slate-200 px-5 py-9">
        <div className="mx-auto max-w-7xl text-sm leading-7 text-slate-600">
          <p><strong className="text-slate-950">About these resources:</strong> Developed with AI assistance for ONENESS TRANSPORT LLC. The calculators are general planning aids, not live market rates, freight quotes, financing offers or professional accounting, tax or financial advice. Check assumptions and results against your own records and applicable contract terms.</p>
        </div>
      </section>
    </main>
  );
}
