import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Trucking News, Freight Resources & Dry Van Insights",
  description:
    "Trucking regulation news and practical dry van transportation resources for drivers, carriers, freight brokers, and shippers.",
  alternates: {
    canonical: "https://www.onenesstransport.com/blog",
  },
  openGraph: {
    type: "website",
    url: "https://www.onenesstransport.com/blog",
    siteName: "Oneness Transport",
    title: "Trucking News, Freight Resources & Dry Van Insights",
    description: "Practical trucking compliance, owner-operator business, and dry van shipping resources from Oneness Transport.",
    images: [{ url: "/images/texas-dry-van-carrier.webp", alt: "Navy tractor and dry van trailer serving Texas freight" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trucking News, Freight Resources & Dry Van Insights",
    description: "Practical resources for drivers, carriers, brokers, and shippers.",
    images: ["/images/texas-dry-van-carrier.webp"],
  },
};

export default function BlogPage() {
  return (
    <main>
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Freight Resources
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black tracking-tight">
            Trucking news and freight insights
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Clear reporting on trucking regulations plus practical resources for
            drivers, carriers, brokers, and shippers.
          </p>
          <Link href="/tools/trucking-cost-per-mile-calculator" className="mt-7 inline-flex rounded-lg border border-orange-400 px-5 py-3 font-bold text-orange-300 hover:bg-orange-500 hover:text-slate-950">
            Free trucking cost-per-mile calculator
          </Link>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8">
          <section aria-labelledby="shipper-resources" className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 id="shipper-resources" className="text-xl font-bold text-slate-950">Shipping freight in Texas?</h2>
            <p className="mt-2 leading-7 text-slate-600">
              Explore our dry van services and practical guides for planning your next shipment.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-orange-700">
              <li><Link href="/services" className="underline underline-offset-4 hover:text-orange-800">Dry van freight services</Link></li>
              <li><Link href="/blog/dry-van-shipping-checklist-texas-shippers" className="underline underline-offset-4 hover:text-orange-800">Texas shipper checklist</Link></li>
              <li><Link href="/broker-setup" className="underline underline-offset-4 hover:text-orange-800">Broker setup and documents</Link></li>
            </ul>
          </section>
          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/fmcsa-broker-transparency-proposed-rule" className="relative block min-h-80 overflow-hidden" aria-label="Read the FMCSA broker transparency proposal guide">
              <Image src="/images/fmcsa-broker-transparency-proposed-rule.webp" alt="Driver and dispatcher reviewing shipment paperwork beside a navy tractor and white dry van at a warehouse" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Freight Broker Regulation</span><time dateTime="2026-12-25">December 25, 2026</time><span aria-hidden="true">&middot;</span><span>7 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/fmcsa-broker-transparency-proposed-rule" className="transition hover:text-orange-700">FMCSA Broker Transparency Proposal: What Carriers Can Request</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Compare the proposed five-business-day response period with today&apos;s rule and see what to document when a freight payment comes up short.</p>
              <Link aria-label="Read the full article: FMCSA Broker Transparency Proposal: What Carriers Can Request" href="/blog/fmcsa-broker-transparency-proposed-rule" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/trucking-tax-records-checklist-owner-operators" className="relative block min-h-80 overflow-hidden" aria-label="Read the trucking tax records checklist">
              <Image src="/images/trucking-tax-records-checklist-owner-operators.webp" alt="Owner-operator sorting receipts beside a ledger and calculator, with a navy tractor and white dry van outside" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Owner-Operator Business &amp; Bookkeeping</span><time dateTime="2026-12-23">December 23, 2026</time><span aria-hidden="true">&middot;</span><span>7 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/trucking-tax-records-checklist-owner-operators" className="transition hover:text-orange-700">2026 Trucking Tax Records Checklist for Owner-Operators</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Match freight invoices to deposits, organize fuel and equipment records, and document qualifying travel before filing your 2026 taxes.</p>
              <Link aria-label="Read the full article: 2026 Trucking Tax Records Checklist for Owner-Operators" href="/blog/trucking-tax-records-checklist-owner-operators" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/fmcsa-revoked-10-elds-february-2027-deadline" className="relative block min-h-80 overflow-hidden" aria-label="Read the FMCSA Revoked 10 ELDs February 2027 Replacement Guide">
              <Image src="/images/fmcsa-revoked-10-elds-february-2027.webp" alt="Parked owner-operator reviewing an electronic log and paper logbook before replacing a revoked ELD" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">ELD &amp; Compliance News</span><time dateTime="2026-12-21">December 21, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/fmcsa-revoked-10-elds-february-2027-deadline" className="transition hover:text-orange-700">FMCSA Revoked 10 ELDs: February 2027 Replacement Guide</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Check the affected models and identifiers, protect six months of records, use paper logs correctly, and complete the ELD replacement before February 14.</p>
              <Link aria-label="Read the full article: FMCSA Revoked 10 ELDs: February 2027 Replacement Guide" href="/blog/fmcsa-revoked-10-elds-february-2027-deadline" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/mcs-150-biennial-update-guide-owner-operators" className="relative block min-h-80 overflow-hidden" aria-label="Read the MCS-150 Biennial Update Guide for Owner-Operators">
              <Image src="/images/mcs-150-biennial-update-guide-owner-operators.webp" alt="Owner-operator reviewing a USDOT company-record update with a navy tractor and white dry van outside" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">USDOT Registration &amp; Owner-Operator Compliance</span><time dateTime="2026-12-18">December 18, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/mcs-150-biennial-update-guide-owner-operators" className="transition hover:text-orange-700">MCS-150 Biennial Update: 2027 Owner-Operator Guide</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Calculate the filing month and odd/even year, understand FMCSA&apos;s temporary Motus transition relief, choose the current filing route, and verify the public USDOT record.</p>
              <Link aria-label="Read the full article: MCS-150 Biennial Update: 2027 Owner-Operator Guide" href="/blog/mcs-150-biennial-update-guide-owner-operators" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/driver-qualification-file-checklist-owner-operators" className="relative block min-h-80 overflow-hidden" aria-label="Read the Driver Qualification File Checklist for Owner-Operators">
              <Image src="/images/driver-qualification-file-checklist-owner-operators.webp" alt="Owner-operator organizing driver qualification records with a navy tractor and white dry van outside" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Driver Qualification &amp; Carrier Compliance</span><time dateTime="2026-12-16">December 16, 2026</time><span aria-hidden="true">&middot;</span><span>12 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/driver-qualification-file-checklist-owner-operators" className="transition hover:text-orange-700">Driver Qualification File Checklist for Owner-Operators</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Organize the application, MVRs, safety-history investigation, road-test proof, medical records, annual review, and retention calendar required under FMCSA rules.</p>
              <Link aria-label="Read the full article: Driver Qualification File Checklist for Owner-Operators" href="/blog/driver-qualification-file-checklist-owner-operators" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/cargo-securement-rules-dry-van-loads" className="relative block min-h-80 overflow-hidden" aria-label="Read the DOT Cargo Securement Rules for Dry Van Loads Driver Checklist">
              <Image src="/images/cargo-securement-rules-dry-van-loads.webp" alt="Driver checking palletized freight secured inside a white dry van with load bars, a web strap, and dunnage bags" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Dry Van Safety &amp; Cargo Compliance</span><time dateTime="2026-12-14">December 14, 2026</time><span aria-hidden="true">&middot;</span><span>12 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/cargo-securement-rules-dry-van-loads" className="transition hover:text-orange-700">DOT Cargo Securement Rules for Dry Van Loads</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Understand enclosed-trailer securement, shipper-loaded freight, sealed-load limits, working load limits, and the first-50-mile and en-route inspection schedule.</p>
              <Link aria-label="Read the full article: DOT Cargo Securement Rules for Dry Van Loads" href="/blog/cargo-securement-rules-dry-van-loads" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/dvir-requirements-owner-operators" className="relative block min-h-80 overflow-hidden" aria-label="Read the DVIR Requirements Guide for Owner-Operators and Small Carriers">
              <Image src="/images/dvir-requirements-owner-operators.webp" alt="Driver inspecting a dark blue tractor and white dry van while completing a vehicle inspection report" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Vehicle Inspection &amp; Carrier Compliance</span><time dateTime="2026-12-11">December 11, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/dvir-requirements-owner-operators" className="transition hover:text-orange-700">DVIR Requirements for Owner-Operators and Small Carriers</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Learn when a written DVIR is required, which defects belong on it, how repairs must be certified, and which federal exception applies to a one-CMV carrier.</p>
              <Link aria-label="Read the full article: DVIR Requirements for Owner-Operators and Small Carriers" href="/blog/dvir-requirements-owner-operators" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/fmcsa-accident-register-post-crash-testing-checklist" className="relative block min-h-80 overflow-hidden" aria-label="Read the FMCSA Accident Register and Post-Crash Testing Checklist">
              <Image src="/images/fmcsa-accident-register-post-crash-testing.webp" alt="Owner-operator documenting a roadside incident beside a dark blue tractor and white dry van" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Crash Response &amp; Carrier Compliance</span><time dateTime="2026-12-09">December 9, 2026</time><span aria-hidden="true">&middot;</span><span>12 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/fmcsa-accident-register-post-crash-testing-checklist" className="transition hover:text-orange-700">FMCSA Accident Register and Post-Crash Testing Checklist</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Know which crashes belong on the three-year accident register, when DOT drug and alcohol tests are required, and how to protect the 2-, 8-, and 32-hour clocks.</p>
              <Link aria-label="Read the full article: FMCSA Accident Register and Post-Crash Testing Checklist" href="/blog/fmcsa-accident-register-post-crash-testing-checklist" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/2027-ucr-registration-fees-guide" className="relative block min-h-80 overflow-hidden" aria-label="Read the 2027 UCR Registration Guide for Owner-Operators">
              <Image src="/images/2027-ucr-registration-fees-guide.webp" alt="Owner-operator reviewing a fleet registration checklist beside a dark blue tractor and white dry van" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Interstate Registration &amp; Owner-Operator Compliance</span><time dateTime="2026-12-07">December 7, 2026</time><span aria-hidden="true">&middot;</span><span>10 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/2027-ucr-registration-fees-guide" className="transition hover:text-orange-700">2027 UCR Registration: Fees, Deadline and Owner-Operator Guide</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">See the new $55 one-truck fee, full 2027 fee table, January 1 enforcement date, vehicle-count rules, Texas filing steps, and compliance checklist.</p>
              <Link aria-label="Read the full article: 2027 UCR Registration: Fees, Deadline and Owner-Operator Guide" href="/blog/2027-ucr-registration-fees-guide" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/dot-medical-card-rules-cdl-drivers-2026" className="relative block min-h-80 overflow-hidden" aria-label="Read the 2026 DOT Medical Card Rules Guide for CDL Drivers">
              <Image src="/images/dot-medical-card-electronic-filing-2026.webp" alt="Commercial driver reviewing a DOT medical certificate copy and electronic certification confirmation beside a dark blue dry van truck" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Driver Qualification &amp; Medical Compliance</span><time dateTime="2026-12-04">December 4, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/dot-medical-card-rules-cdl-drivers-2026" className="transition hover:text-orange-700">DOT Medical Card Rules for CDL Drivers: 2026 Guide</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Learn how electronic CDL medical certification works, which record counts as official proof, what carriers must file, and how to correct a missing result before dispatch.</p>
              <Link aria-label="Read the full article: DOT Medical Card Rules for CDL Drivers: 2026 Guide" href="/blog/dot-medical-card-rules-cdl-drivers-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/semi-truck-tire-tread-depth-dot-inspection-guide" className="relative block min-h-80 overflow-hidden" aria-label="Read the Semi-Truck Tire Tread Depth and DOT Inspection Guide">
              <Image src="/images/semi-truck-tire-tread-depth-guide.webp" alt="Technician using a tread-depth gauge on a semi-truck tire beside a dark blue tractor and white dry van" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Truck Tires &amp; Equipment Compliance</span><time dateTime="2026-12-02">December 2, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/semi-truck-tire-tread-depth-dot-inspection-guide" className="transition hover:text-orange-700">Semi-Truck Tire Tread Depth: DOT Limits and Inspection Guide</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Measure steer, drive, and trailer tires correctly, recognize prohibited defects and uneven wear, and replace tires before the federal minimum becomes a roadside problem.</p>
              <Link aria-label="Read the full article: Semi-Truck Tire Tread Depth: DOT Limits and Inspection Guide" href="/blog/semi-truck-tire-tread-depth-dot-inspection-guide" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/fmcsa-clearinghouse-annual-query-guide-owner-operators" className="relative block min-h-80 overflow-hidden" aria-label="Read the FMCSA Clearinghouse Annual Query Guide for Owner-Operators">
              <Image src="/images/fmcsa-clearinghouse-annual-query-guide.webp" alt="Owner-operator reviewing an annual Clearinghouse compliance checklist beside a dark blue tractor and white dry van" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Drug &amp; Alcohol Compliance</span><time dateTime="2026-11-30">November 30, 2026</time><span aria-hidden="true">&middot;</span><span>10 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/fmcsa-clearinghouse-annual-query-guide-owner-operators" className="transition hover:text-orange-700">FMCSA Clearinghouse Annual Query Guide for Owner-Operators</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Track the rolling 365-day deadline, choose the correct query, manage consent and C/TPA access, understand current query fees, and keep audit-ready records.</p>
              <Link aria-label="Read the full article: FMCSA Clearinghouse Annual Query Guide for Owner-Operators" href="/blog/fmcsa-clearinghouse-annual-query-guide-owner-operators" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/dry-van-shipping-checklist-texas-shippers" className="relative block min-h-80 overflow-hidden" aria-label="Read Dry Van Shipping Checklist for Texas Shippers">
              <Image src="/images/texas-dry-van-carrier.webp" alt="Navy semi-truck with a dry van trailer near Austin, Texas" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Texas Freight &amp; Shipper Resources</span><time dateTime="2026-11-29">November 29, 2026</time><span aria-hidden="true">&middot;</span><span>7 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/dry-van-shipping-checklist-texas-shippers" className="transition hover:text-orange-700">Dry Van Shipping Checklist for Texas Shippers</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Prepare freight details, confirm trailer fit, coordinate appointments, agree on service terms, and organize shipping and delivery records.</p>
              <Link aria-label="Read the full article: Dry Van Shipping Checklist for Texas Shippers" href="/blog/dry-van-shipping-checklist-texas-shippers" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/how-to-calculate-trucking-fuel-surcharge" className="relative block min-h-80 overflow-hidden" aria-label="Read How to Calculate a Trucking Fuel Surcharge">
              <Image src="/images/trucking-fuel-surcharge-calculator-2026.webp" alt="Owner-operator reviewing a fuel receipt and tablet beside a dark blue tractor and white dry van at a diesel island" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12"><div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Owner-Operator Rates &amp; Fuel Costs</span><time dateTime="2026-09-17">September 17, 2026</time><span aria-hidden="true">&middot;</span><span>12 min read</span></div><h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/how-to-calculate-trucking-fuel-surcharge" className="transition hover:text-orange-700">How to Calculate a Trucking Fuel Surcharge</Link></h2><p className="mt-5 leading-8 text-slate-600">Use the diesel benchmark, base price, MPG factor, and contract miles correctly—then compare surcharge revenue with your truck&apos;s actual fuel cost.</p><Link aria-label="Read the full article: How to Calculate a Trucking Fuel Surcharge" href="/blog/how-to-calculate-trucking-fuel-surcharge" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link></div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/truck-axle-weight-limits-load-distribution-guide" className="relative block min-h-80 overflow-hidden" aria-label="Read the Truck Axle Weight Limits and Load Distribution Guide">
              <Image src="/images/truck-axle-weight-limits-load-distribution-2026.webp" alt="Dark blue sleeper tractor and white dry van positioned on a multi-platform truck scale with axle-group graphics" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12"><div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Dry Van Equipment &amp; Compliance</span><time dateTime="2026-09-16">September 16, 2026</time><span aria-hidden="true">&middot;</span><span>12 min read</span></div><h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/truck-axle-weight-limits-load-distribution-guide" className="transition hover:text-orange-700">Truck Axle Weight Limits and Load Distribution Guide</Link></h2><p className="mt-5 leading-8 text-slate-600">Understand federal weight limits, Bridge Formula checks, scale tickets, trailer-tandem and fifth-wheel adjustments, cargo placement, and safe reweigh procedures.</p><Link aria-label="Read the full article: Truck Axle Weight Limits and Load Distribution Guide" href="/blog/truck-axle-weight-limits-load-distribution-guide" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link></div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/truck-parking-planning-guide-owner-operators-2026" className="relative block min-h-80 overflow-hidden" aria-label="Read the Truck Parking Planning Guide for Owner-Operators">
              <Image src="/images/truck-parking-planning-guide-owner-operators-2026.webp" alt="Dark blue sleeper tractor and white dry van entering a well-lit truck parking facility at dusk" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12"><div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Trip Planning &amp; Driver Safety</span><time dateTime="2026-09-15">September 15, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div><h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/truck-parking-planning-guide-owner-operators-2026" className="transition hover:text-orange-700">Truck Parking Planning Guide for Owner-Operators</Link></h2><p className="mt-5 leading-8 text-slate-600">Build parking into every load plan with realistic HOS buffers, three legal stop options, personal-conveyance limits, and a safe shutdown workflow.</p><Link aria-label="Read the full article: Truck Parking Planning Guide for Owner-Operators" href="/blog/truck-parking-planning-guide-owner-operators-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link></div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/proof-of-delivery-freight-invoice-checklist-carriers" className="relative block min-h-80 overflow-hidden" aria-label="Read the Proof of Delivery and Freight Invoice Checklist">
              <Image src="/images/proof-of-delivery-freight-invoice-checklist-2026.webp" alt="Driver and dispatcher reviewing proof-of-delivery and freight billing documents beside a dry van" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12"><div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Carrier Billing &amp; Documentation</span><time dateTime="2026-09-14">September 14, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div><h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/proof-of-delivery-freight-invoice-checklist-carriers" className="transition hover:text-orange-700">Proof of Delivery and Freight Invoice Checklist</Link></h2><p className="mt-5 leading-8 text-slate-600">Build a complete billing packet with the final rate confirmation, BOL, POD, invoice, receipts, accessorial proof, and submission record.</p><Link aria-label="Read the full article: Proof of Delivery and Freight Invoice Checklist" href="/blog/proof-of-delivery-freight-invoice-checklist-carriers" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link></div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/national-truck-driver-appreciation-week-2026" className="relative block min-h-80 overflow-hidden" aria-label="Read National Truck Driver Appreciation Week 2026">
              <Image src="/images/national-truck-driver-appreciation-week-2026.webp" alt="Professional dry van truck driver beside a dark blue tractor and white trailer at sunrise" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12"><div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Industry Recognition &amp; Driver Support</span><time dateTime="2026-09-13">September 13, 2026</time><span aria-hidden="true">&middot;</span><span>10 min read</span></div><h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/national-truck-driver-appreciation-week-2026" className="transition hover:text-orange-700">National Truck Driver Appreciation Week 2026</Link></h2><p className="mt-5 leading-8 text-slate-600">Turn September 13–19 recognition into safer schedules, better facilities, accurate information, and year-round professional respect.</p><Link aria-label="Read the full article: National Truck Driver Appreciation Week 2026" href="/blog/national-truck-driver-appreciation-week-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link></div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/trucking-accessorial-fees-detention-layover-tonu-guide" className="relative block min-h-80 overflow-hidden" aria-label="Read the Trucking Accessorial Fees Guide">
              <Image src="/images/trucking-accessorial-fees-guide-2026.webp" alt="Dry van at a loading dock with visual symbols for detention, layover, cancellation, extra stops, and receipts" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12"><div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Carrier Revenue &amp; Load Operations</span><time dateTime="2026-09-12">September 12, 2026</time><span aria-hidden="true">&middot;</span><span>12 min read</span></div><h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/trucking-accessorial-fees-detention-layover-tonu-guide" className="transition hover:text-orange-700">Trucking Accessorial Fees: Detention, Layover, TONU and Lumper Guide</Link></h2><p className="mt-5 leading-8 text-slate-600">Define, document, and invoice the extra work and delay that can turn a profitable load into a loss.</p><Link aria-label="Read the full article: Trucking Accessorial Fees: Detention, Layover, TONU and Lumper Guide" href="/blog/trucking-accessorial-fees-detention-layover-tonu-guide" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link></div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/fmcsa-hours-of-service-guide-property-drivers-2026" className="relative block min-h-80 overflow-hidden" aria-label="Read the FMCSA Hours of Service Guide for Property-Carrying Drivers">
              <Image src="/images/fmcsa-hours-of-service-guide-property-drivers-2026.webp" alt="Dry van driver planning an electronic log timeline beside a dark blue truck at sunrise" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12"><div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Hours of Service &amp; Trip Planning</span><time dateTime="2026-09-11">September 11, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div><h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/fmcsa-hours-of-service-guide-property-drivers-2026" className="transition hover:text-orange-700">FMCSA Hours of Service Guide for Property-Carrying Drivers</Link></h2><p className="mt-5 leading-8 text-slate-600">Plan the 11-hour, 14-hour, break, weekly cycle, restart, sleeper-berth, adverse-driving, and short-haul rules correctly.</p><Link aria-label="Read the full article: FMCSA Hours of Service Guide for Property-Carrying Drivers" href="/blog/fmcsa-hours-of-service-guide-property-drivers-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link></div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/how-to-verify-freight-broker-before-booking-load-2026" className="relative block min-h-80 overflow-hidden" aria-label="Read How to Verify a Freight Broker Before Booking a Load">
              <Image src="/images/how-to-verify-freight-broker-2026.webp" alt="Owner-operator comparing a broker profile and document checklist beside a dark blue dry van truck" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Broker Verification &amp; Carrier Risk</span><time dateTime="2026-09-10">September 10, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/how-to-verify-freight-broker-before-booking-load-2026" className="transition hover:text-orange-700">How to Verify a Freight Broker Before Booking a Load</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Verify authority, bond or trust, contact identity, payment risk, and every rate-confirmation term before your truck moves.</p>
              <Link aria-label="Read the full article: How to Verify a Freight Broker Before Booking a Load" href="/blog/how-to-verify-freight-broker-before-booking-load-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/motive-vs-samsara-vs-garmin-eld-comparison-2026" className="relative block min-h-80 overflow-hidden" aria-label="Read Motive vs Samsara vs Garmin eLog comparison">
              <Image src="/images/motive-samsara-garmin-eld-comparison-2026.webp" alt="Dry van truck with generic ELD adapter, driver logbook phone, fleet tablet, USB cable, and Bluetooth symbols" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">ELD &amp; Carrier Technology</span><time dateTime="2026-09-09">September 9, 2026</time><span aria-hidden="true">&middot;</span><span>12 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/motive-vs-samsara-vs-garmin-eld-comparison-2026" className="transition hover:text-orange-700">Motive vs Samsara vs Garmin eLog: ELD Comparison</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Compare FMCSA registration, roadside transfer, connected workflows, pricing models, and the questions a one-truck carrier should ask before signing.</p>
              <Link aria-label="Read the full article: Motive vs Samsara vs Garmin eLog: ELD Comparison" href="/blog/motive-vs-samsara-vs-garmin-eld-comparison-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/owner-operator-preventive-maintenance-checklist-2026" className="relative block min-h-80 overflow-hidden" aria-label="Read the Owner-Operator Preventive Maintenance Checklist">
              <Image src="/images/owner-operator-preventive-maintenance-checklist-2026.webp" alt="Dark blue semi truck and white dry van trailer in a maintenance bay with tire, brake, fluid, light, battery, and service-record symbols" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Maintenance &amp; Owner-Operator Operations</span><time dateTime="2026-09-08">September 8, 2026</time><span aria-hidden="true">&middot;</span><span>12 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/owner-operator-preventive-maintenance-checklist-2026" className="transition hover:text-orange-700">Owner-Operator Preventive Maintenance Checklist</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Build a repeatable truck-and-trailer maintenance system with daily observations, correct service triggers, defect follow-up, annual inspections, and usable records.</p>
              <Link aria-label="Read the full article: Owner-Operator Preventive Maintenance Checklist" href="/blog/owner-operator-preventive-maintenance-checklist-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link
              href="/blog/texas-ifta-filing-recordkeeping-guide-2026"
              className="relative block min-h-80 overflow-hidden"
              aria-label="Read Texas IFTA Filing Guide for 2026"
            >
              <Image
                src="/images/texas-ifta-filing-guide-2026.webp"
                alt="Texas dry van truck beside an IFTA mileage map, fuel receipt, and quarterly filing checklist"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  Texas Carrier Compliance
                </span>
                <time dateTime="2026-09-05">September 5, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>11 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                <Link
                  href="/blog/texas-ifta-filing-recordkeeping-guide-2026"
                  className="transition hover:text-orange-700"
                >
                  Texas IFTA Filing Guide: Q3 2026 Deadline and Records
                </Link>
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Track jurisdiction miles, protect fuel-tax credits, reconcile monthly,
                meet the November 2 deadline, and keep an audit-ready carrier file.
              </p>
              <Link aria-label="Read the full article: Texas IFTA Filing Guide: Q3 2026 Deadline and Records"
                href="/blog/texas-ifta-filing-recordkeeping-guide-2026"
                className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800"
              >
                Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/cvsa-international-roadcheck-results-2026" className="relative block min-h-80 overflow-hidden" aria-label="Read 2026 CVSA International Roadcheck Results">
              <Image src="/images/cvsa-roadcheck-results-2026.webp" alt="Dry van truck undergoing a professional roadside safety inspection with brake, tire, light, medical-card, and ELD symbols" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Inspection &amp; Compliance News</span><time dateTime="2026-09-04">September 4, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/cvsa-international-roadcheck-results-2026" className="transition hover:text-orange-700">2026 CVSA Roadcheck Results: What Carriers Should Fix</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">See the newest vehicle and driver out-of-service results, cargo-securement and ELD findings, and a practical dry-van preparation checklist.</p>
              <Link aria-label="Read the full article: 2026 CVSA Roadcheck Results: What Carriers Should Fix" href="/blog/cvsa-international-roadcheck-results-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/how-to-calculate-trucking-cost-per-mile-owner-operators" className="relative block min-h-80 overflow-hidden" aria-label="Read How to Calculate Trucking Cost Per Mile">
              <Image src="/images/trucking-cost-per-mile-owner-operator-2026.webp" alt="Dry van truck beside a calculator and operating-cost worksheet for cost-per-mile planning" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Owner-Operator Business</span><time dateTime="2026-09-03">September 3, 2026</time><span aria-hidden="true">&middot;</span><span>12 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/how-to-calculate-trucking-cost-per-mile-owner-operators" className="transition hover:text-orange-700">How to Calculate Trucking Cost Per Mile</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Calculate fixed and variable costs, deadhead, owner pay, reserves, loaded-mile break-even, and the minimum rate your truck needs.</p>
              <Link aria-label="Read the full article: How to Calculate Trucking Cost Per Mile" href="/blog/how-to-calculate-trucking-cost-per-mile-owner-operators" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/freight-factoring-comparison-owner-operators-2026" className="relative block min-h-80 overflow-hidden" aria-label="Read Outgo vs RTS vs OTR vs Triumph freight factoring comparison">
              <Image src="/images/freight-factoring-comparison-2026.webp" alt="Dry van carrier comparing four unlabeled freight factoring offers, funding timelines, and invoice costs" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500"><span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Factoring &amp; Carrier Cash Flow</span><time dateTime="2026-09-02">September 2, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span></div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/freight-factoring-comparison-owner-operators-2026" className="transition hover:text-orange-700">Outgo vs RTS vs OTR vs Triumph: Freight Factoring Comparison</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Compare current public rates, funding claims, recourse language, reserves, transfer fees, and contract terms before assigning your invoices.</p>
              <Link aria-label="Read the full article: Outgo vs RTS vs OTR vs Triumph: Freight Factoring Comparison" href="/blog/freight-factoring-comparison-owner-operators-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link href="/blog/trucking-insurance-coverage-comparison-owner-operators" className="relative block min-h-80 overflow-hidden" aria-label="Read Trucking Insurance Coverage Comparison for Owner-Operators">
              <Image src="/images/trucking-insurance-coverage-comparison-2026.webp" alt="Dry van truck surrounded by symbols for liability, cargo, equipment, trailer, and off-duty insurance protection" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02]" />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">Insurance &amp; Owner-Operator Business</span>
                <time dateTime="2026-09-01">September 1, 2026</time><span aria-hidden="true">&middot;</span><span>11 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href="/blog/trucking-insurance-coverage-comparison-owner-operators" className="transition hover:text-orange-700">Trucking Insurance Coverage Comparison for Owner-Operators</Link></h2>
              <p className="mt-5 leading-8 text-slate-600">Compare primary liability, cargo, physical damage, bobtail, non-trucking liability, general liability, and trailer interchange—plus the gaps to review before binding.</p>
              <Link aria-label="Read the full article: Trucking Insurance Coverage Comparison for Owner-Operators" href="/blog/trucking-insurance-coverage-comparison-owner-operators" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link
              href="/blog/fmcsa-cdl-training-provider-audit-2026"
              className="relative block min-h-80 overflow-hidden"
              aria-label="Read FMCSA CDL Training Crackdown: What Carriers Should Know"
            >
              <Image
                src="/images/fmcsa-cdl-training-audit-2026.webp"
                alt="Dry van truck, CDL card, compliance checklist, and nationwide training-provider audit map"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  CDL Training &amp; Compliance News
                </span>
                <time dateTime="2026-08-31">August 31, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>10 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                <Link href="/blog/fmcsa-cdl-training-provider-audit-2026" className="transition hover:text-orange-700">
                  FMCSA CDL Training Crackdown: What Carriers Should Know
                </Link>
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Understand the 110 emergency school removals, 160-plus proposed removals,
                nationwide skills-tester audit, and the verification steps drivers can take now.
              </p>
              <Link aria-label="Read the full article: FMCSA CDL Training Crackdown: What Carriers Should Know" href="/blog/fmcsa-cdl-training-provider-audit-2026" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">
                Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link
              href="/blog/freight-broker-packet-checklist-new-carriers"
              className="relative block min-h-80 overflow-hidden"
              aria-label="Read Freight Broker Packet Checklist for New Carriers"
            >
              <Image
                src="/images/freight-broker-packet-checklist-2026.webp"
                alt="Owner-operator organizing a freight broker onboarding packet in a trucking office"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
            </Link>
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  Broker Onboarding &amp; Carrier Operations
                </span>
                <time dateTime="2026-08-25">August 25, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>10 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                <Link href="/blog/freight-broker-packet-checklist-new-carriers" className="transition hover:text-orange-700">
                  Freight Broker Packet Checklist for New Carriers
                </Link>
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Organize authority, insurance, W-9, payment, equipment, and contact
                records—then verify the broker before sharing sensitive documents.
              </p>
              <Link aria-label="Read the full article: Freight Broker Packet Checklist for New Carriers" href="/blog/freight-broker-packet-checklist-new-carriers" className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">
                Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link
              href="/blog/owner-operator-fuel-card-comparison-2026"
              className="relative block min-h-80 overflow-hidden"
              aria-label="Read AtoB vs Mudflap vs RTS: Fuel Cards for Owner-Operators in 2026"
            >
              <Image
                src="/images/owner-operator-fuel-card-comparison-2026.webp"
                alt="Owner-operator comparing three unbranded fuel-card options beside a dry van truck"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
            </Link>

            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  Fuel Cards &amp; Owner-Operator Costs
                </span>
                <time dateTime="2026-08-24">August 24, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>10 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                <Link
                  href="/blog/owner-operator-fuel-card-comparison-2026"
                  className="transition hover:text-orange-700"
                >
                  AtoB vs Mudflap vs RTS: Fuel Cards for Owner-Operators in 2026
                </Link>
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Compare current public fees, prepaid and credit choices, discount
                networks, limitations, and a seven-day lane test for one-truck carriers.
              </p>
              <Link aria-label="Read the full article: AtoB vs Mudflap vs RTS: Fuel Cards for Owner-Operators in 2026"
                href="/blog/owner-operator-fuel-card-comparison-2026"
                className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800"
              >
                Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link
              href="/blog/fmcsa-new-entrant-safety-audit-checklist"
              className="relative block min-h-80 overflow-hidden"
              aria-label="Read FMCSA New Entrant Safety Audit Checklist for Small Carriers"
            >
              <Image
                src="/images/fmcsa-new-entrant-safety-audit-2026.webp"
                alt="Owner-operator organizing truck compliance records for a new entrant safety audit"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
            </Link>

            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  Owner-Operator Compliance
                </span>
                <time dateTime="2026-08-23">August 23, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>10 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                <Link
                  href="/blog/fmcsa-new-entrant-safety-audit-checklist"
                  className="transition hover:text-orange-700"
                >
                  FMCSA New Entrant Safety Audit Checklist for Small Carriers
                </Link>
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Organize driver, ELD, vehicle, insurance, drug-testing, and accident
                records before FMCSA requests them—and understand the automatic-
                failure risks.
              </p>
              <Link aria-label="Read the full article: FMCSA New Entrant Safety Audit Checklist for Small Carriers"
                href="/blog/fmcsa-new-entrant-safety-audit-checklist"
                className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800"
              >
                Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link
              href="/blog/cvsa-brake-safety-week-2026-checklist"
              className="relative block min-h-80 overflow-hidden"
              aria-label="Read CVSA Brake Safety Week 2026: A Practical Inspection Checklist"
            >
              <Image
                src="/images/cvsa-brake-safety-week-2026.webp"
                alt="Diesel technician inspecting a heavy-truck brake rotor before Brake Safety Week"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
            </Link>

            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  Maintenance &amp; Compliance News
                </span>
                <time dateTime="2026-08-22">August 22, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>9 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                <Link
                  href="/blog/cvsa-brake-safety-week-2026-checklist"
                  className="transition hover:text-orange-700"
                >
                  CVSA Brake Safety Week 2026: A Practical Inspection Checklist
                </Link>
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Prepare for the August 23-29 inspection initiative with the 2026
                drum-and-rotor focus, tractor-trailer checks, repair documentation,
                and roadside report deadlines.
              </p>
              <Link aria-label="Read the full article: CVSA Brake Safety Week 2026: A Practical Inspection Checklist"
                href="/blog/cvsa-brake-safety-week-2026-checklist"
                className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800"
              >
                Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link
              href="/blog/fmcsa-revoked-elds-october-2026-deadline"
              className="relative block min-h-80 overflow-hidden"
              aria-label="Read FMCSA Revoked Five ELDs—What Carriers Must Do Before October 6"
            >
              <Image
                src="/images/fmcsa-revoked-elds-2026.webp"
                alt="Dry van truck with an electronic logging device warning and compliance calendar"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
            </Link>

            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  ELD &amp; Compliance News
                </span>
                <time dateTime="2026-08-21">August 21, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>8 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                <Link
                  href="/blog/fmcsa-revoked-elds-october-2026-deadline"
                  className="transition hover:text-orange-700"
                >
                  FMCSA Revoked Five ELDs—What Carriers Must Do Before October 6
                </Link>
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Check the five affected devices, the October 6 replacement deadline,
                enforcement timeline, and practical steps for preserving driver logs
                and completing a compliant cutover.
              </p>
              <Link aria-label="Read the full article: FMCSA Revoked Five ELDs—What Carriers Must Do Before October 6"
                href="/blog/fmcsa-revoked-elds-october-2026-deadline"
                className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800"
              >
                Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link
              href="/blog/california-non-domiciled-cdl-crash-data"
              className="relative block min-h-80 overflow-hidden"
              aria-label="Read California Says Non-Domiciled CDL Holders Had Lower Crash Rates"
            >
              <Image
                src="/images/california-non-domiciled-cdl-court-case.png"
                alt="Editorial illustration of a dry van truck, California, crash data, a CDL card, and courthouse scales"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
            </Link>

            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  Trucking Regulation News
                </span>
                <time dateTime="2026-08-16">August 16, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>9 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                <Link
                  href="/blog/california-non-domiciled-cdl-crash-data"
                  className="transition hover:text-orange-700"
                >
                  California Says Non-Domiciled CDL Holders Had Lower Crash Rates
                </Link>
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                A point-by-point review of California&apos;s 2022–2024 crash figures,
                the study&apos;s limits, FMCSA&apos;s final rule, and the pending federal
                court challenge.
              </p>
              <Link aria-label="Read the full article: California Says Non-Domiciled CDL Holders Had Lower Crash Rates"
                href="/blog/california-non-domiciled-cdl-crash-data"
                className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800"
              >
                Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
            <Link
              href="/blog/how-to-choose-dry-van-carrier-texas"
              className="relative block min-h-80 overflow-hidden"
              aria-label="Read How to Choose a Reliable Dry Van Carrier in Texas"
            >
              <Image
                src="/images/texas-dry-van-carrier.webp"
                alt="Modern navy semi-truck pulling a 53-foot dry van near Austin, Texas"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
            </Link>

            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  Carrier Selection
                </span>
                <time dateTime="2026-08-16">August 16, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>7 min read</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                <Link
                  href="/blog/how-to-choose-dry-van-carrier-texas"
                  className="transition hover:text-orange-700"
                >
                  How to Choose a Reliable Dry Van Carrier in Texas
                </Link>
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Seven important checks for evaluating a carrier&apos;s authority,
                insurance, equipment, safety practices, schedule, and communication
                before tendering a load.
              </p>
              <Link aria-label="Read the full article: How to Choose a Reliable Dry Van Carrier in Texas"
                href="/blog/how-to-choose-dry-van-carrier-texas"
                className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800"
              >
                Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
