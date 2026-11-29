import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "Dry Van Shipping Checklist for Texas Shippers";
const description = "Prepare your next Texas dry van shipment with a practical checklist for freight details, trailer fit, appointments, paperwork, rates, and delivery updates.";
const articleUrl = "https://www.onenesstransport.com/blog/dry-van-shipping-checklist-texas-shippers";
const image = "https://www.onenesstransport.com/images/texas-dry-van-carrier.webp";
const published = "2026-11-29T08:00:00-06:00";
export const metadata: Metadata = {
  title, description, authors: [{ name: "ONENESS TRANSPORT LLC" }],
  alternates: { canonical: articleUrl },
  openGraph: { type: "article", title, description, url: articleUrl, publishedTime: published, modifiedTime: published, images: [{ url: image, width: 1400, height: 788, alt: "Navy semi-truck with a dry van trailer near Austin, Texas" }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
const sections = [
  [
    "Start with a complete freight description",
    "A useful dry van quote starts with the actual shipment. List the commodity, packaging, pallet or piece count, total cargo weight, and the length, width, and height of each handling unit. Include packaging and pallets in your measurements. Say whether freight can be stacked and whether anything overhangs a pallet. A pallet count alone does not establish whether a shipment fits.",
    "Dry vans suit many packaged goods that do not require temperature control. If the product is sensitive to heat, freezing, moisture, odors, or contamination, explain the handling requirements before requesting equipment. An enclosed trailer does not provide refrigerated service. Confirm suitability with the carrier rather than assuming that every packaged product can travel in a standard van."
  ],
  [
    "Confirm trailer fit and loading access",
    "A 53-foot trailer description is a starting point, not a promise of usable space or payload. Ask dispatch to confirm the actual trailer dimensions, door opening, available payload, and loading configuration for your freight. Heavy or unusually shaped pieces may need a loading plan even when the total weight appears manageable.",
    "Tell the carrier whether each location has a suitable dock, whether loading is from the rear, and who supplies the forklift or other handling equipment. Disclose requests for a liftgate, pallet jack, driver assist, or hand unloading before booking. These services should never be assumed to come with a standard full-truckload dry van."
  ],
  [
    "Send exact pickup and delivery instructions",
    "Provide full street addresses, facility names, on-site contacts, reference numbers, and truck entrance instructions. Confirm whether each stop uses appointments or first-come, first-served receiving. Include the date, local time zone, check-in cutoff, and any separate office or dock hours.",
    "For freight moving from Austin to Dallas, Houston, San Antonio, or a longer lane, dispatch needs more than highway distance. Loading time, city traffic, legal driver hours, parking, and the receiver's schedule all affect the plan. Ask whether the appointment is feasible before making a delivery promise to your customer."
  ],
  [
    "Agree on the rate and extra-service terms",
    "Put the agreed transportation rate and service scope in writing. Clarify whether fuel is included, how many stops are covered, and whether the move is live load, live unload, or an agreed drop arrangement. Identify who can authorize changes once the truck has been dispatched.",
    "Discuss detention, layover, cancellation, extra stops, redelivery, lumper charges, and driver-assist requests before the shipment moves. Record free-time allowances, rates, notification deadlines, approval requirements, and supporting documents. Payment depends on the agreed terms; a delay does not automatically establish a particular fee."
  ],
  [
    "Prepare the freight and shipping paperwork",
    "Make sure packaging is appropriate for handling and transit, pallets are sound, and freight is ready for the agreed loading window. Share any special securement or handling instructions with dispatch in advance so the carrier can evaluate the requirements. Do not leave critical product restrictions for the driver to discover at the dock.",
    "Prepare a bill of lading with the shipment references, shipper and consignee details, commodity description, quantities, weight, and handling instructions. Confirm the count and visible condition at handoff where practical. Record discrepancies through the facility's process and notify the responsible parties promptly. If a seal is used, establish who applies it, who records the number, and what to do if it must be broken."
  ],
  [
    "Set a simple communication plan",
    "Choose one primary shipping contact and one backup. Agree on the updates you need: dispatch confirmation, arrival at pickup, loaded departure, material delays, receiver arrival, and delivery completion. Share tracking requirements before booking so the carrier can confirm compatibility and expectations.",
    "When an appointment changes or freight is not ready, notify dispatch immediately. Give the carrier the revised facts and ask for an updated ETA. Consistent communication is more useful than requesting an arrival time that no longer reflects the actual schedule."
  ],
  [
    "Close the shipment with delivery records",
    "Tell the receiver what references and unloading instructions to expect. Establish where signed proof of delivery should be sent and how shortages, visible damage, or receiving exceptions should be reported. Save the agreed rate, bill of lading, delivery record, and approved additional-charge documentation together.",
    "Compare the invoice with the agreed service and supporting records. A clear shipment file makes questions easier to resolve and helps the next load run more smoothly. For recurring Texas lanes, keep a reusable facility profile and update it whenever contacts, access rules, or receiving hours change."
  ]
];
const faqs = [
  [
    "What information is needed for a dry van freight quote?",
    "Send pickup and delivery addresses, dates and appointment windows with time zones, commodity, total weight, pallet or piece count, dimensions, stackability, loading method, and special services. Include your contact details and any shipment references."
  ],
  [
    "Can every 53-foot dry van carry the same shipment?",
    "No. Usable interior space, door openings, equipment weight, payload, and loading conditions can differ. Confirm the actual equipment and load plan with dispatch before booking."
  ],
  [
    "Does dry van shipping include temperature control?",
    "A standard dry van does not provide refrigerated temperature control. Disclose product temperature and other environmental requirements before selecting equipment."
  ],
  [
    "How do I request dry van service from Austin, Texas?",
    "Send the shipment details to dispatch@onenesstransport.com or call 512-363-3649. Ask dispatch to confirm lane availability, equipment suitability, scheduling, and the agreed rate."
  ]
];
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BlogPosting", headline: title, description, image: [image], datePublished: published, dateModified: published, mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl }, author: { "@type": "Organization", name: "ONENESS TRANSPORT LLC", url: "https://www.onenesstransport.com" }, publisher: { "@type": "Organization", name: "ONENESS TRANSPORT LLC", logo: { "@type": "ImageObject", url: "https://www.onenesstransport.com/logos/logo-header.png" } } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.onenesstransport.com" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.onenesstransport.com/blog" },
      { "@type": "ListItem", position: 3, name: title, item: articleUrl }
    ] }
  ]
};
export default function DryVanShippingChecklist() {
  return <main className="bg-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <article>
      <header className="bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link></nav>
          <p className="mt-8 text-sm font-bold uppercase tracking-widest text-orange-400">Texas Freight &amp; Shipper Resources</p>
          <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-6 text-xl leading-9 text-slate-300">Seven steps to turn a shipment request into a clear loading, transit, and delivery plan.</p>
          <p className="mt-6 text-sm text-slate-300">By ONENESS TRANSPORT LLC · <time dateTime="2026-11-29">November 29, 2026</time> · 7 min read</p>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-5 pt-10"><Image src="/images/texas-dry-van-carrier.webp" alt="Navy semi-truck pulling a dry van trailer near Austin, Texas" width={1400} height={788} priority sizes="(min-width: 1024px) 984px, 100vw" className="h-auto w-full rounded-3xl" /></div>
      <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
        <p className="text-xl leading-9">A successful dry van shipment starts before the truck arrives. Accurate freight details, realistic appointments, and written service expectations help shippers and brokers avoid preventable surprises. Use this dry van shipping checklist when requesting a quote or preparing a full-truckload move in Texas.</p>
        <p className="mt-5">For an Austin-based shipment or a recurring Texas lane, send one complete load brief to dispatch. The goal is to confirm that the freight, equipment, facilities, schedule, and commercial terms work together before booking.</p>
        <nav aria-label="Article contents" className="mt-8 rounded-2xl bg-slate-50 p-6"><h2 className="text-xl font-bold text-slate-950">Your shipment checklist</h2><ol className="mt-4 list-decimal space-y-2 pl-6">{sections.map(([heading], index) => <li key={heading}><a href={`#step-${index + 1}`} className="text-orange-700 underline underline-offset-4">{heading}</a></li>)}</ol></nav>
        {sections.map(([heading, ...paragraphs], index) => <section id={`step-${index + 1}`} key={heading} className="mt-12 scroll-mt-28"><h2 className="text-2xl font-black text-slate-950 sm:text-3xl">{index + 1}. {heading}</h2>{paragraphs.map(paragraph => <p key={paragraph} className="mt-5">{paragraph}</p>)}</section>)}
        <section className="mt-12 rounded-2xl border border-orange-200 bg-orange-50 p-7"><h2 className="text-2xl font-black text-slate-950">Copy this load brief for your next quote</h2><ul className="mt-5 list-disc space-y-2 pl-6">{["Pickup and delivery: addresses, facility names, contacts, dates, local time zones, appointment or receiving windows.", "Freight: commodity, packaging, count, total weight, dimensions, stackability, and product restrictions.", "Equipment and access: trailer requirements, dock access, loading method, handling equipment, and special services.", "Terms: rate, fuel treatment, stops, detention and other extra-service terms, tracking, and paperwork requirements.", "Communication: shipping contact, backup contact, shipment references, and where to send delivery records."].map(item => <li key={item}>{item}</li>)}</ul><p className="mt-5">Use confirmed information. Mark anything still pending so dispatch can resolve it before accepting the load.</p></section>
        <section className="mt-12"><h2 className="text-3xl font-black text-slate-950">Dry van shipping FAQs</h2>{faqs.map(([question, answer]) => <div key={question} className="mt-6 border-b border-slate-200 pb-6"><h3 className="text-xl font-bold text-slate-950">{question}</h3><p className="mt-3">{answer}</p></div>)}</section>
        <section className="mt-12"><h2 className="text-2xl font-black text-slate-950">Related freight resources</h2><ul className="mt-5 list-disc space-y-3 pl-6"><li><Link href="/blog/how-to-choose-dry-van-carrier-texas" className="text-orange-700 underline">How to choose a dry van carrier in Texas</Link></li><li><Link href="/blog/trucking-accessorial-fees-detention-layover-tonu-guide" className="text-orange-700 underline">Understand detention, layover, and other accessorial fees</Link></li><li><Link href="/blog/proof-of-delivery-freight-invoice-checklist-carriers" className="text-orange-700 underline">Proof of delivery and freight invoice checklist</Link></li></ul></section>
        <section className="mt-12 rounded-3xl bg-slate-950 p-8 text-white"><h2 className="text-3xl font-black">Planning a dry van shipment from Texas?</h2><p className="mt-5 text-slate-300">ONENESS TRANSPORT LLC is based in Austin, Texas, with 53-foot dry van equipment. Send your load brief to dispatch to discuss availability, equipment fit, and scheduling.</p><div className="mt-6 flex flex-wrap gap-5"><a href="mailto:dispatch@onenesstransport.com" className="font-bold text-orange-400 underline">Email dispatch</a><a href="tel:+15123633649" className="font-bold text-orange-400 underline">Call 512-363-3649</a><Link href="/services" className="font-bold text-orange-400 underline">Explore dry van services</Link><Link href="/broker-setup" className="font-bold text-orange-400 underline">Broker setup</Link></div></section>
      </div>
    </article>
  </main>;
}
