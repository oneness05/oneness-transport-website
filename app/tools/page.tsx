import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, ChartNoAxesCombined, Fuel, Gauge, Truck, Wallet, ArrowUpRight, type LucideIcon } from "lucide-react";

const siteUrl = "https://www.onenesstransport.com";
const url = siteUrl + "/tools";
const title = "Free Trucking Tools & Calculators";
const description =
  "Free trucking tools for owner-operators and small carriers. Estimate operating costs, trip profitability and trucking fuel surcharges with free interactive calculators.";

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
  icon: LucideIcon;
  shortName?: string;
  href?: string;
};

const tools: Tool[] = [
  {
    name: "Trucking Cost Per Mile Calculator",
    shortName: "Cost Per Mile Calculator",
    description: "Operating costs and break-even freight rates.",
    icon: Calculator,
    href: "/tools/trucking-cost-per-mile-calculator",
  },
  {
    name: "Trucking Trip Profit Calculator",
    shortName: "Trip Profit Calculator",
    description: "Estimate profit or loss on individual loads.",
    icon: ChartNoAxesCombined,
    href: "/tools/trucking-trip-profit-calculator",
  },
  {
    name: "Fuel Surcharge Calculator",
    description: "Calculate fuel surcharges per mile and load.",
    icon: Fuel,
    href: "/tools/fuel-surcharge-calculator",
  },
  {
    name: "Deadhead Cost Calculator",
    description: "Understand the cost of driving empty.",
    icon: Truck,
  },
  {
    name: "Trucking Fuel Cost Calculator",
    description: "Estimate diesel consumption and trip expenses.",
    icon: Gauge,
  },
  {
    name: "Truck Payment Calculator",
    description: "Estimate equipment financing payments.",
    icon: Wallet,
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
      <section className="relative overflow-hidden bg-slate-950 px-4 pt-7 text-white sm:px-6 sm:pt-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.12),transparent_55%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400 sm:text-sm">
            <Link href="/" className="hover:text-orange-400">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-slate-200">Tools</span>
          </nav>
          <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl">
            Free trucking tools <span className="text-orange-400">&amp; calculators</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:mt-4 sm:text-lg sm:leading-8">
            Practical resources for owner-operators, dispatchers and small carriers. Plan operating costs, fuel and freight expenses in one place.
          </p>
        </div>
      </section>

      <section id="tool-directory" aria-labelledby="directory-heading" className="scroll-mt-36 bg-slate-950 px-4 pb-10 pt-7 text-white sm:px-6 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h2 id="directory-heading" className="text-lg font-bold tracking-tight text-white sm:text-2xl">Choose a trucking tool</h2>
            <p className="text-xs font-medium text-slate-400 sm:text-sm">{availableTools.length} available · {tools.length - availableTools.length} coming soon</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 lg:grid-cols-3 lg:gap-5">
            {tools.map((tool) => (
              <article key={tool.name} className="min-w-0">
                {tool.href ? (
                  <Link
                    href={tool.href}
                    aria-label={`Open ${tool.name}`}
                    className="group flex h-full min-w-0 flex-col rounded-2xl border border-emerald-700/70 bg-slate-900 p-3 transition-colors hover:border-orange-400 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 sm:rounded-3xl sm:p-6"
                  >
                    <ToolCardContent tool={tool} />
                  </Link>
                ) : (
                  <div className="flex h-full min-w-0 flex-col rounded-2xl border border-slate-700 bg-slate-900 p-3 sm:rounded-3xl sm:p-6">
                    <ToolCardContent tool={tool} />
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-400 sm:text-sm">Available calculators are free to use with no signup. New tools will open here after they are tested.</p>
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

function ToolCardContent({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  return (
    <>
      <div className="flex items-start justify-between gap-1">
        <Icon aria-hidden="true" strokeWidth={1.8} className={`h-6 w-6 shrink-0 sm:h-8 sm:w-8 ${tool.href ? "text-emerald-400" : "text-slate-400"}`} />
        {tool.href && <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-orange-400 sm:h-5 sm:w-5" />}
      </div>
      <h3 className="mt-3 break-words text-[15px] font-bold leading-[1.3] tracking-tight text-white sm:mt-5 sm:text-xl lg:text-2xl">{tool.shortName ?? tool.name}</h3>
      <p className="mt-2 flex-1 text-[13px] leading-[1.5] text-slate-300 sm:mt-3 sm:text-base sm:leading-7">{tool.description}</p>
      <div className="mt-3 sm:mt-5">
        <span className={`inline-flex max-w-full items-center rounded-full px-2 py-1 text-[11px] font-semibold leading-none sm:px-3 sm:py-1.5 sm:text-xs ${tool.href ? "bg-emerald-950 text-emerald-300 ring-1 ring-inset ring-emerald-800/60" : "bg-slate-800 text-slate-300 ring-1 ring-inset ring-slate-700"}`}>
          {tool.href ? "Available" : "Coming soon"}
        </span>
      </div>
    </>
  );
}
