import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "FMCSA Broker Transparency Proposal: What Carriers Can Request";
const description = "Compare today’s broker records rule with FMCSA’s proposed five-business-day deadline, new payment and equipment details, and February 8, 2027 comment deadline.";
const articleUrl = "https://www.onenesstransport.com/blog/fmcsa-broker-transparency-proposed-rule";
const image = "https://www.onenesstransport.com/images/fmcsa-broker-transparency-proposed-rule.webp";
const published = "2026-12-25T15:00:00-06:00";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "ONENESS TRANSPORT LLC" }],
  alternates: { canonical: articleUrl },
  openGraph: {
    type: "article",
    title,
    description,
    url: articleUrl,
    publishedTime: published,
    modifiedTime: published,
    images: [{ url: image, width: 1400, height: 788, alt: "Driver and dispatcher reviewing shipment paperwork beside a navy tractor and white dry van at a warehouse" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NewsArticle",
      headline: title,
      description,
      image: [image],
      datePublished: published,
      dateModified: published,
      mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
      author: { "@type": "Organization", name: "ONENESS TRANSPORT LLC", url: "https://www.onenesstransport.com" },
      publisher: { "@type": "Organization", name: "ONENESS TRANSPORT LLC", logo: { "@type": "ImageObject", url: "https://www.onenesstransport.com/logos/logo-header.png" } },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.onenesstransport.com" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.onenesstransport.com/blog" },
        { "@type": "ListItem", position: 3, name: title, item: articleUrl },
      ],
    },
  ],
};

const sourceClass = "font-bold text-orange-600 underline decoration-orange-200 underline-offset-4 hover:text-orange-700";

export default function BrokerTransparencyProposal() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <article>
        <header className="bg-slate-950 px-5 py-16 text-white">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-300"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link></nav>
            <p className="mt-8 text-sm font-bold uppercase tracking-widest text-orange-400">Freight Broker Regulation</p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{title}</h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">What the current rule says, what FMCSA wants to change, and what to document when a payment comes up short.</p>
            <p className="mt-6 text-sm text-slate-300">By ONENESS TRANSPORT LLC · <time dateTime="2026-12-25">December 25, 2026</time> · 7 min read</p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image src="/images/fmcsa-broker-transparency-proposed-rule.webp" alt="Driver and dispatcher reviewing shipment paperwork beside a navy tractor and white dry van at a warehouse" width={1400} height={788} priority sizes="(min-width: 1024px) 984px, 100vw" className="h-auto w-full rounded-3xl" />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
<section className="mt-12"><h2 className="text-3xl font-black text-slate-950">What the proposal would change</h2>
<p className="mt-5">FMCSA announced an updated freight broker transparency proposal on December 9, 2026. The supplemental notice appeared in the Federal Register on December 10. Its most practical change for a small carrier: a broker would have five business days after receiving a request from a party to the transaction to provide an electronic copy of the required record. Comments are due February 8, 2027. That date is for public input. It is not a compliance deadline, and the proposed five-day clock is not in force.</p>
<p className="mt-5">Use the <a className={sourceClass} href="https://www.federalregister.gov/d/2026-25048">Federal Register proposal</a> to read the proposed text and <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-371/subpart-A/section-371.3">current 49 CFR § 371.3</a> to see today&apos;s requirements. The distinction matters if you&apos;re following up on a short payment or trying to understand what a broker must share.</p>
</section>
<section className="mt-12"><h2 className="text-3xl font-black text-slate-950">Current broker records vs. the December proposal</h2>
<p className="mt-5">The current rule requires brokers to keep a record of each transaction, retain it for three years, and give each party to the transaction the right to review that record. The required fields cover the shipper, the originating carrier, the freight bill or bill of lading number, broker compensation, certain related services and compensation, and freight charges collected with the date paid to the carrier. The current section doesn&apos;t specify a five-business-day response time or require the broker to send an electronic copy.</p>
<div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[680px] text-left text-base"><caption className="sr-only">Current and proposed broker transaction record rules</caption><thead className="bg-slate-950 text-white"><tr><th scope="col" className="p-4">Issue</th><th scope="col" className="p-4">Rule in force</th><th scope="col" className="p-4">December 2026 proposal</th></tr></thead><tbody><tr className="border-t border-slate-200"><th scope="row" className="p-4">Access to the record</th><td className="p-4">A party to the transaction can review it.</td><td className="p-4">Upon request, the broker would send an electronic copy to a party within five business days of receiving the request.</td></tr><tr className="border-t border-slate-200"><th scope="row" className="p-4">Record format</th><td className="p-4">Section 371.3 does not require an electronic system.</td><td className="p-4">Brokers would keep electronic records with access controls, backups and protection against changes to originals.</td></tr><tr className="border-t border-slate-200"><th scope="row" className="p-4">Payment and charges</th><td className="p-4">Records include broker compensation, freight charges collected and the date of payment to the carrier.</td><td className="p-4">Records would itemize freight charges, surcharges and accessorials, list penalties, and include payment dates on both sides of the brokered transaction.</td></tr><tr className="border-t border-slate-200"><th scope="row" className="p-4">Equipment and carrier identity</th><td className="p-4">Records identify the originating carrier.</td><td className="p-4">Records would identify originating and subsequent carriers and include VINs and plate numbers for the equipment specified in the proposal.</td></tr><tr className="border-t border-slate-200"><th scope="row" className="p-4">Retention</th><td className="p-4">Three years.</td><td className="p-4">Three years would remain.</td></tr></tbody></table></div>
<p className="mt-5">The December notice supplements the 2024 proposal. The earlier version proposed 48 hours for disclosure. The December version proposes five business days instead. If you read an older article that says brokers would have 48 hours, check which version it describes. Neither proposed response period is a deadline under the current text of § 371.3.</p>
<p className="mt-5">The proposal also discusses contractual terms affecting access. Do not assume December&apos;s notice cancels a waiver or confidentiality provision already in your agreement. Keep a copy of the signed agreement and the terms in effect when you booked. If contract language is disputed or a material claim is at stake, seek advice on that agreement rather than relying on a general description of the rule.</p>
</section>
<section className="mt-12"><h2 className="text-3xl font-black text-slate-950">What the equipment disclosures would mean</h2>
<p className="mt-5">There are two different steps in the proposed text. First, the broker would keep a transaction record identifying the carriers and equipment involved. Second, before the agreed pickup time, the broker would disclose relevant carrier USDOT numbers and equipment VINs to the shipper and, when reasonably practicable, to the receiver. If that information changed, the broker would have to update it. The proposal also says the broker would ask the shipper to confirm receipt and keep that confirmation.</p>
<p className="mt-5">Picture a tractor breaking down before pickup. A dispatcher might already record a replacement unit number and alert the broker. Under the proposed process, the broker would also need accurate equipment identifiers to update the disclosure and file the transaction record. Note when you assigned the replacement, who received the change, and who acknowledged it. That keeps the timeline clear if your paperwork and the dock&apos;s record name different units.</p>
<p className="mt-5">This part of the proposal does not impose a new public VIN posting requirement on carriers. If someone requests equipment details before pickup, use a verified broker contact or established portal and confirm which load the request concerns. Keeping an internal equipment sheet can make a legitimate request easy to answer without sending extra documents. The <Link className={sourceClass} href="/blog/how-to-verify-freight-broker-before-booking-load-2026">broker verification guide</Link> covers how to verify the company and contact before sharing paperwork.</p>
</section>
<section className="mt-12"><h2 className="text-3xl font-black text-slate-950">What a carrier can do about a disputed payment today</h2>
<p className="mt-5">Consider a dry-van load that is paid at less than the amount on your signed rate confirmation. Start by comparing the settlement detail with the final invoice, including any detention or lumper reimbursement. If the broker says it applied a charge for damage, ask which charge it applied, the amount, and the supporting documentation. A difference between an invoice and a deposit can also come from quick pay or factoring, so check the settlement issuer and who withheld the amount before treating it as a broker deduction.</p>
<p className="mt-5">If you need to review the broker&apos;s record under the current rule, identify the specific transaction and ask the verified broker how to arrange review. Include your company name, the broker&apos;s load number, the freight bill or BOL number, the pickup and delivery dates, and the amount in dispute if relevant. Ask for the next step in writing. You can ask whether the broker can provide a copy electronically, but avoid presenting the proposed five-business-day period as an existing requirement.</p>
<ul className="mt-5 list-disc space-y-3 pl-6"><li>Save the signed broker agreement, every version of the rate confirmation, and any written approval of extra charges.</li><li>Keep the bill of lading, delivery receipt and relevant condition notes together. Preserve the original timestamps and order of events.</li><li>Keep the invoice, remittance statement and payment reference. If applicable, attach the factor&apos;s statement separately so fees and reserves aren&apos;t mistaken for broker deductions.</li><li>Record when you requested review, where you sent the request, and what response you received. Separate what you can verify from what is still disputed.</li></ul>
<p className="mt-5">The transaction record can help explain a charge, but it does not decide whether the charge is valid, who is liable for damage, or what a carrier is owed. Keep following applicable notice and dispute procedures in the meantime. For a practical way to organize the billing side, use the <Link className={sourceClass} href="/blog/proof-of-delivery-freight-invoice-checklist-carriers">proof of delivery and freight invoice checklist</Link>.</p>
</section>
<section className="mt-12"><h2 className="text-3xl font-black text-slate-950">How to give useful feedback by February 8, 2027</h2>
<p className="mt-5">Open the <a className={sourceClass} href="https://www.federalregister.gov/d/2026-25048">official notice</a> and follow its public comment instructions under docket FMCSA-2023-0257. Check the docket for any later changes before submitting. A useful comment names the provision, describes a recurring problem, and explains how a proposed requirement would affect it. If you have a one-truck business, describe the record you already keep and where the proposed information would come from.</p>
<p className="mt-5">For example, explain how often a power unit or trailer changes between booking and pickup and how much time it takes to communicate a correction. If you have asked to review a transaction, describe what information helped and what was missing. If you think five business days is too short or too long, explain why and suggest a specific alternative. Describe the process and administrative cost when you can measure it. Remove customer names, private rates, driver information and other sensitive details from examples intended for the public docket.</p>
<p className="mt-5">Until there is a final rule, keep your operations tied to current requirements and your written agreements. The step worth taking now is to make each load traceable from the signed terms through pickup, delivery, and payment. That gives a small carrier a clear record to use when asking about a deduction or responding to a claim.</p>
</section>
<section className="mt-12"><h2 className="text-3xl font-black text-slate-950">Primary sources</h2>
<ul className="mt-5 list-disc space-y-3 pl-6"><li><a className={sourceClass} href="https://www.fmcsa.dot.gov/newsroom/trumps-transportation-department-moves-combat-trucking-fraud-increased-freight-broker">FMCSA announcement, December 9, 2026</a></li><li><a className={sourceClass} href="https://www.federalregister.gov/d/2026-25048">Federal Register supplemental notice, December 10, 2026</a></li><li><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-371/subpart-A/section-371.3">Current 49 CFR § 371.3</a></li></ul>
</section><aside className="mt-12 border-t border-slate-200 pt-8 text-base text-slate-600">This article is general information and is not legal advice. For dry-van dispatch, call <a href="tel:+15123633649" className={sourceClass}>512-363-3649</a> or email <a href="mailto:dispatch@onenesstransport.com" className={sourceClass}>dispatch@onenesstransport.com</a>.</aside></div></article></main>); }
