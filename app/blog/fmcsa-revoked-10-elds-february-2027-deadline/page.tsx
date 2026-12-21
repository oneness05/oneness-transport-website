import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "FMCSA Revoked 10 ELDs: February 2027 Replacement Guide";
const description =
  "Check the 10 ELDs FMCSA revoked on December 15, 2026, the February 14, 2027 replacement deadline, paper-log steps, record retention, and migration checklist.";
const articleUrl =
  "https://www.onenesstransport.com/blog/fmcsa-revoked-10-elds-february-2027-deadline";
const image =
  "https://www.onenesstransport.com/images/fmcsa-revoked-10-elds-february-2027.webp";
const published = "2026-12-21T15:00:00-06:00";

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
    images: [
      {
        url: image,
        width: 1400,
        height: 788,
        alt: "Parked truck driver reviewing an electronic log and paper logbook before an ELD replacement",
      },
    ],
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
      author: {
        "@type": "Organization",
        name: "ONENESS TRANSPORT LLC",
        url: "https://www.onenesstransport.com",
      },
      publisher: {
        "@type": "Organization",
        name: "ONENESS TRANSPORT LLC",
        logo: {
          "@type": "ImageObject",
          url: "https://www.onenesstransport.com/logos/logo-header.png",
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.onenesstransport.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://www.onenesstransport.com/blog",
        },
        { "@type": "ListItem", position: 3, name: title, item: articleUrl },
      ],
    },
  ],
};

const devices = [
  ["INFINITY ELD", "IRS", "IRS198", "SIMPLY PASSION, LLC"],
  ["Counting Trucks ELD", "1.0", "CTELD1", "Counting Trucks"],
  ["Zippy ELD PT30 for Android", "ZPT30A", "3EFF2B", "Zippy ELD"],
  ["ABC ELD", "ABCD", "ABC281", "ABC ELD LLC"],
  ["ELD88 LLC", "PT-30", "ELD880", "ELD 88 LLC"],
  ["SECURE PATH ELD", "SECURE1", "SPE777", "Secure Path INC"],
  ["SUN ELD", "ARN752", "CZGS10", "SUN ELD LLC"],
  ["Panda ELD", "PANDAELD1", "PAELD1", "Panda ELD"],
  ["GRAND ELD", "BGRS", "GRD517", "GRAND ELD LLC"],
  ["EXTREME ELD", "X3ME", "EXT631", "Extreme ELD"],
];

const sourceClass =
  "font-bold text-orange-600 underline decoration-orange-200 underline-offset-4 hover:text-orange-700";

export default function RevokedTenEldsGuide() {
  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <article>
        <header className="bg-slate-950 px-5 py-16 text-white">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-300">
              <Link href="/">Home</Link> / <Link href="/blog">Blog</Link>
            </nav>
            <p className="mt-8 text-sm font-bold uppercase tracking-widest text-orange-400">
              ELD &amp; Compliance News
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              FMCSA Revoked 10 ELDs: February 2027 Replacement Guide
            </h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">
              Identify the affected device, protect six months of records, use
              paper logs correctly, and complete the replacement before
              enforcement begins.
            </p>
            <p className="mt-6 text-sm text-slate-300">
              By ONENESS TRANSPORT LLC ·{" "}
              <time dateTime="2026-12-21">December 21, 2026</time> · 11 min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image
            src="/images/fmcsa-revoked-10-elds-february-2027.webp"
            alt="Parked owner-operator comparing an electronic logging device with a paper logbook before replacing a revoked ELD"
            width={1400}
            height={788}
            priority
            sizes="(min-width: 1024px) 984px, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
          <p className="text-xl leading-9">
            On December 15, 2026, the Federal Motor Carrier Safety
            Administration removed 10 electronic logging devices from its
            registered list because the providers failed to meet the minimum
            technical requirements in 49 CFR Part 395. Carriers using an
            affected device must replace it with a registered ELD before
            February 14, 2027.
          </p>
          <p className="mt-5">
            The transition period is short enough that carriers should start
            now. FMCSA directs affected drivers to stop using the revoked ELD
            and record required hours-of-service data with paper logs or logging
            software during the transition. Continued use on or after February
            14 can be cited as “no record of duty status,” and the driver can be
            placed out of service under the Commercial Vehicle Safety Alliance
            criteria.
          </p>

          <section className="mt-12 rounded-3xl border border-orange-200 bg-orange-50 p-6 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">
              Deadline at a glance
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <strong>Revocation date:</strong> December 15, 2026
              </li>
              <li>
                <strong>Replacement deadline:</strong> before February 14, 2027
              </li>
              <li>
                <strong>Temporary recording method:</strong> paper logs or
                logging software
              </li>
              <li>
                <strong>After the deadline:</strong> citation under 49 CFR
                395.8(a)(1) and possible out-of-service order
              </li>
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              The 10 ELDs removed on December 15
            </h2>
            <p className="mt-5">
              Compare the device name, model number, and six-character
              identifier. A similar product name is not a reliable match. Check
              the driver application, carrier portal, device information screen,
              invoice, or provider agreement for the exact identifier.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[780px] text-left text-sm sm:text-base">
                <caption className="sr-only">
                  ELDs FMCSA revoked on December 15, 2026
                </caption>
                <thead className="bg-slate-950 text-white">
                  <tr>
                    <th className="p-4">ELD name</th>
                    <th className="p-4">Model</th>
                    <th className="p-4">Identifier</th>
                    <th className="p-4">Provider</th>
                  </tr>
                </thead>
                <tbody>
                  {devices.map(([name, model, identifier, provider], index) => (
                    <tr
                      key={identifier}
                      className={`border-t border-slate-200 ${index % 2 ? "bg-slate-50" : "bg-white"}`}
                    >
                      <th scope="row" className="p-4 font-bold text-slate-950">
                        {name}
                      </th>
                      <td className="p-4">{model}</td>
                      <td className="p-4 font-mono font-bold">{identifier}</td>
                      <td className="p-4">{provider}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Source:{" "}
              <a
                className={sourceClass}
                href="https://eld.fmcsa.dot.gov/Support/NewsAndEvents"
              >
                FMCSA ELD News and Events, December 15, 2026
              </a>
              .
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              What affected carriers should do now
            </h2>
            <ol className="mt-6 space-y-5">
              <Step number="1" title="Confirm every truck and driver account">
                Check each power unit. A small fleet may have mixed hardware or
                different provider accounts. Record the exact model and
                identifier rather than relying on a dashboard logo.
              </Step>
              <Step
                number="2"
                title="Stop using the revoked device for compliant RODS"
              >
                Follow FMCSA&apos;s instruction to use paper logs or logging
                software for required records during the transition. Give
                drivers blank graph grids, instructions, and a dispatch contact
                before the next trip.
              </Step>
              <Step
                number="3"
                title="Export the old records before access disappears"
              >
                Download RODS, edits, annotations, unidentified-driving events,
                supporting documents, and driver reports. Carriers must retain
                RODS and supporting documents for six months and maintain a
                backup copy of ELD records on a separate device.
              </Step>
              <Step
                number="4"
                title="Select only from FMCSA's current registered list"
              >
                Search by product, provider, model, and identifier on the
                official list. Registration means the provider self-certified
                the product; it is not a federal endorsement or guarantee.
              </Step>
              <Step number="5" title="Install, configure, and test early">
                Create the carrier and driver profiles, enter the correct USDOT
                number, connect the vehicle, verify automatic driving events,
                test roadside-display mode, and practice the supported transfer
                method.
              </Step>
              <Step number="6" title="Carry the transition records">
                The driver must be able to present an accurate account for the
                current day and previous seven consecutive days. If the old and
                new systems are incompatible, FMCSA guidance says the driver may
                need to enter missing duty status information or carry printouts
                from the prior system.
              </Step>
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              How to evaluate a replacement ELD
            </h2>
            <p className="mt-5">
              Start with registration status, then evaluate the entire operating
              cost and workflow. Avoid choosing from a sales page alone.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left text-base">
                <thead>
                  <tr className="bg-slate-950 text-white">
                    <th className="p-4">Check</th>
                    <th className="p-4">Questions to ask</th>
                  </tr>
                </thead>
                <tbody>
                  <CheckRow label="FMCSA record">
                    Is the exact model and identifier on the current registered
                    list today?
                  </CheckRow>
                  <CheckRow label="Transfer method">
                    Does it support telematic transfer, local transfer, or both,
                    and can the driver demonstrate it?
                  </CheckRow>
                  <CheckRow label="Hardware">
                    What engine connector, tablet or phone, mounting equipment,
                    and installation time are required?
                  </CheckRow>
                  <CheckRow label="Full cost">
                    What are the hardware, activation, monthly, cellular,
                    support, and cancellation charges? Is pricing public or
                    quote-only?
                  </CheckRow>
                  <CheckRow label="Contract">
                    What is the term, renewal rule, early-termination charge,
                    data-export policy, and process if the device is later
                    revoked?
                  </CheckRow>
                  <CheckRow label="Operations">
                    Can dispatch review logs, propose edits, manage unidentified
                    driving, and retrieve audit records without changing
                    original events?
                  </CheckRow>
                </tbody>
              </table>
            </div>
            <p className="mt-5">
              For a neutral overview of three different operating models, see
              the{" "}
              <Link
                className={sourceClass}
                href="/blog/motive-vs-samsara-vs-garmin-eld-comparison-2026"
              >
                Motive vs. Samsara vs. Garmin eLog comparison
              </Link>
              . Verify live pricing, contracts, vehicle compatibility, and
              current FMCSA status directly before purchasing. ONENESS TRANSPORT
              has no paid relationship with those providers.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Common transition mistakes to avoid
            </h2>
            <p className="mt-5">
              Do not keep recording new duty status in the revoked device simply
              because the application still opens. FMCSA&apos;s direction is to
              discontinue its use and move to paper logs or logging software
              while the replacement is completed. Drivers should keep those
              temporary records complete, current, signed when required, and
              available for an inspection.
            </p>
            <p className="mt-5">
              Avoid closing the old provider account before the carrier confirms
              that every required file can be opened outside the vendor portal.
              A folder of screenshots is not a full substitute for usable RODS,
              edit history, annotations, unidentified-driving records, and
              supporting documents. Store the export and its backup separately,
              protect driver privacy, and document who performed the download
              and when.
            </p>
            <p className="mt-5">
              Finally, do not treat installation as the end of the changeover.
              Review the first driving event, vehicle assignment, time zone,
              location data, engine synchronization, unassigned time, and
              transfer function before dispatch. Correct configuration and
              driver training matter as much as purchasing a device whose
              identifier appears on the registered list.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Do not wait for a provider to be restored
            </h2>
            <p className="mt-5">
              FMCSA says it may return a product to the registered list if the
              provider corrects all identified deficiencies. That possibility
              does not extend the February 14 deadline. The agency strongly
              encourages carriers to take the replacement steps now so they are
              protected if the deficiencies remain unresolved.
            </p>
            <p className="mt-5">
              If a provider claims its product was restored, verify that claim
              on the live FMCSA list. Save a dated copy or screenshot of the
              listing with your installation records. A marketing email,
              invoice, or support statement is not a substitute for the federal
              registration record.
            </p>
          </section>

          <section className="mt-12 rounded-3xl bg-slate-950 p-7 text-white sm:p-9">
            <h2 className="text-3xl font-black">
              Small-carrier cutover checklist
            </h2>
            <ul className="mt-5 space-y-3 text-slate-200">
              <li>□ Match every installed device to the revoked list.</li>
              <li>
                □ Move affected drivers to paper logs or logging software.
              </li>
              <li>
                □ Export six months of RODS, supporting documents, edits, and
                backups.
              </li>
              <li>
                □ Select a replacement from the live registered list and review
                the contract.
              </li>
              <li>□ Install and test before the final week.</li>
              <li>
                □ Make current-day and previous-seven-day records available
                during the changeover.
              </li>
              <li>
                □ Train drivers on inspection mode, data transfer, malfunctions,
                annotations, and paper backup.
              </li>
              <li>
                □ Confirm the old subscription is closed only after the required
                records are secured.
              </li>
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Official sources
            </h2>
            <ul className="mt-5 list-disc space-y-3 pl-6">
              <li>
                <a
                  className={sourceClass}
                  href="https://www.fmcsa.dot.gov/newsroom/fmcsa-removes-10-elds-registered-list"
                >
                  FMCSA — 10 ELDs removed from registered list, December 15,
                  2026
                </a>
              </li>
              <li>
                <a
                  className={sourceClass}
                  href="https://eld.fmcsa.dot.gov/Support/NewsAndEvents"
                >
                  FMCSA ELD News and Events — device table and February 14
                  deadline
                </a>
              </li>
              <li>
                <a
                  className={sourceClass}
                  href="https://eld.fmcsa.dot.gov/List"
                >
                  FMCSA Registered ELD List
                </a>
              </li>
              <li>
                <a
                  className={sourceClass}
                  href="https://eld.fmcsa.dot.gov/List/Revoked"
                >
                  FMCSA Revoked ELD List
                </a>
              </li>
              <li>
                <a
                  className={sourceClass}
                  href="https://www.fmcsa.dot.gov/hours-service/elds/how-long-must-motor-carrier-retain-electronic-logging-device-eld-record-duty-0"
                >
                  FMCSA — ELD record-retention guidance
                </a>
              </li>
            </ul>
          </section>

          <aside className="mt-12 border-t border-slate-200 pt-8 text-base text-slate-600">
            This article provides general compliance information and is not
            legal advice or an endorsement of any ELD. Rules, device status, and
            agency instructions can change. Check the official FMCSA lists
            before acting. For dry-van dispatch, call{" "}
            <a className={sourceClass} href="tel:+15123633649">
              512-363-3649
            </a>{" "}
            or email{" "}
            <a
              className={sourceClass}
              href="mailto:dispatch@onenesstransport.com"
            >
              dispatch@onenesstransport.com
            </a>
            .
          </aside>
        </div>
      </article>
    </main>
  );
}

function Step({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-600 font-black text-white">
        {number}
      </span>
      <div>
        <h3 className="font-black text-slate-950">{title}</h3>
        <p className="mt-1">{children}</p>
      </div>
    </li>
  );
}

function CheckRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <tr className="border-b border-slate-200">
      <th scope="row" className="p-4 font-bold text-slate-950">
        {label}
      </th>
      <td className="p-4">{children}</td>
    </tr>
  );
}
