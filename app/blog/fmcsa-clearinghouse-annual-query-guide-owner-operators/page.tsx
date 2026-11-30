import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "FMCSA Clearinghouse Annual Query Guide for Owner-Operators";
const description =
  "Follow the FMCSA Clearinghouse annual query rules with a practical checklist for owner-operators and small carriers, including consent, C/TPAs, costs, deadlines, and records.";
const articleUrl =
  "https://www.onenesstransport.com/blog/fmcsa-clearinghouse-annual-query-guide-owner-operators";
const image =
  "https://www.onenesstransport.com/images/fmcsa-clearinghouse-annual-query-guide.webp";
const published = "2026-11-30T15:00:00-06:00";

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
        alt: "Owner-operator reviewing an annual Clearinghouse compliance checklist beside a dry van truck",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

const checklist = [
  "List every CDL driver currently performing safety-sensitive work for the company, including an owner-operator who drives.",
  "Check the date of the most recently completed pre-employment, annual, or qualifying follow-on query for each driver.",
  "Confirm that a valid limited-query consent covers the driver and the planned query date.",
  "Verify the employer account has enough purchased queries and that any designated C/TPA has permission to act.",
  "Complete the query before the driver’s rolling 365-day deadline and review the result.",
  "If the limited query shows that information exists, initiate the required full query and obtain the driver’s electronic consent.",
  "Keep limited-consent evidence for three years and document the next due date in the carrier’s compliance calendar.",
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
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
        {
          "@type": "ListItem",
          position: 3,
          name: title,
          item: articleUrl,
        },
      ],
    },
  ],
};

export default function ClearinghouseAnnualQueryGuide() {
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
              Drug &amp; Alcohol Compliance
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">
              A practical workflow for consent, C/TPA access, query deadlines,
              follow-on checks, and audit-ready records.
            </p>
            <p className="mt-6 text-sm text-slate-300">
              By ONENESS TRANSPORT LLC ·{" "}
              <time dateTime="2026-11-30">November 30, 2026</time> · 10 min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image
            src="/images/fmcsa-clearinghouse-annual-query-guide.webp"
            alt="Owner-operator reviewing an annual Clearinghouse compliance checklist beside a dark blue tractor and white dry van"
            width={1400}
            height={788}
            priority
            sizes="(min-width: 1024px) 984px, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
          <p className="text-xl leading-9">
            Every employer of CDL drivers must check the FMCSA Drug and Alcohol
            Clearinghouse before placing a new driver in safety-sensitive work and
            at least annually for current drivers. That includes a one-truck
            owner-operator who employs himself or herself as the driver. Missing the
            annual query is easy when renewal dates live in separate emails,
            spreadsheets, or a C/TPA portal, so a simple rolling calendar matters.
          </p>
          <p className="mt-5">
            This guide explains the federal requirements and converts them into a
            repeatable process for small carriers. It reflects official FMCSA and
            eCFR information reviewed on November 30, 2026. It is general
            information, not legal advice; a carrier remains responsible for its
            own compliance even when a service agent performs the work.
          </p>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              The two query deadlines carriers must track
            </h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-base">
                <thead>
                  <tr className="bg-slate-950 text-white">
                    <th className="p-4">Query</th>
                    <th className="p-4">When it is required</th>
                    <th className="p-4">Consent</th>
                    <th className="p-4">Practical use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="p-4 font-bold text-slate-950">Pre-employment full query</td>
                    <td className="p-4">Before a prospective CDL driver performs a safety-sensitive function</td>
                    <td className="p-4">Electronic consent inside the Clearinghouse</td>
                    <td className="p-4">Reveals detailed Clearinghouse information and current prohibited status</td>
                  </tr>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="p-4 font-bold text-slate-950">Annual query</td>
                    <td className="p-4">At least once in each rolling 365-day period for every current CDL driver</td>
                    <td className="p-4">A limited query may use written general consent obtained outside the Clearinghouse</td>
                    <td className="p-4">Checks whether the driver’s record has information requiring a full follow-on query</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-5">
              FMCSA explains that the annual clock is generally measured from the
              last completed pre-employment or annual query. A completed follow-on
              query after a record-change notification can also satisfy the annual
              requirement and reset the rolling period. Track the completion date,
              not merely the date someone intended to run the query.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Limited query versus full query
            </h2>
            <p className="mt-5">
              A limited query answers whether information exists in the driver’s
              Clearinghouse record. It does not disclose the detailed violation or
              return-to-duty information. For an annual check, an employer may use a
              limited query if it has the driver’s written or electronic general
              consent. The consent may cover more than one year when its language
              clearly states the duration and the frequency of authorized queries.
            </p>
            <p className="mt-5">
              If the result says that information exists, the employer must conduct
              a full query within 24 hours. The driver must provide electronic
              consent through the Clearinghouse before the full result is released.
              If the driver does not provide that consent within 24 hours, the
              employer must remove the driver from safety-sensitive functions until
              a full query is completed and confirms the driver is not prohibited.
            </p>
            <p className="mt-5">
              A full query is required for the pre-employment investigation. A
              prospective driver should therefore have an active Clearinghouse
              account and respond promptly to the electronic consent request. A
              downloaded screenshot or a driver’s verbal statement does not replace
              the employer’s required query.
            </p>
          </section>

          <section className="mt-12 rounded-3xl border border-orange-200 bg-orange-50 p-7">
            <h2 className="text-3xl font-black text-slate-950">
              Seven-step annual query checklist
            </h2>
            <ol className="mt-6 list-decimal space-y-4 pl-6">
              {checklist.map((item) => (
                <li key={item} className="pl-2">
                  {item}
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Special rules for owner-operators
            </h2>
            <p className="mt-5">
              An owner-operator operating under his or her own USDOT number is both
              employer and driver for Clearinghouse purposes. FMCSA requires that
              owner-operator to designate a consortium/third-party administrator,
              commonly called a C/TPA. The C/TPA may conduct queries and performs
              required violation reporting for the owner-operator, depending on the
              permissions granted in the account.
            </p>
            <p className="mt-5">
              Delegation does not transfer the carrier’s responsibility. Confirm the
              C/TPA designation is active, the service agreement covers the needed
              tasks, and the carrier knows who will monitor notifications and enter
              the next deadline. An owner-operator leased to another carrier and
              operating entirely under that employer’s authority has a different
              role; FMCSA’s owner-operator learning center says the employing carrier
              handles employer requirements in that arrangement.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Who purchases the query plan, and what does it cost?
            </h2>
            <p className="mt-5">
              The registered employer must purchase queries directly through the
              FMCSA Clearinghouse. A C/TPA cannot buy the employer’s query balance.
              As of November 30, 2026, FMCSA lists an individual rate of $1.25 for
              either a limited or full query, and unused individual queries do not
              expire. A limited query that produces a record match may therefore
              lead to a second $1.25 charge for the required full query.
            </p>
            <p className="mt-5">
              Buy enough queries for every active driver, expected hires, and
              possible follow-on checks. The government query fee is separate from
              any enrollment, testing, or administrative fee charged by a C/TPA.
              Review a service provider’s agreement for its own pricing and scope;
              this article does not rank or endorse C/TPAs.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Consent and recordkeeping that can survive an audit
            </h2>
            <p className="mt-5">
              Full-query consent is captured electronically in the Clearinghouse.
              Limited-query consent is obtained outside the system, so the employer
              must preserve evidence of it for three years. The consent should
              identify the driver, employer, permitted query type, frequency, and
              effective period. Store it where compliance staff can retrieve it on
              request; FMCSA says it does not have to be kept inside the driver
              qualification file.
            </p>
            <p className="mt-5">
              The Clearinghouse maintains the history of queries performed by the
              employer and its designated C/TPA. A small carrier should still keep a
              simple control log showing each driver, consent coverage, last
              completed query, result requiring follow-up, responsible person, and
              next due date. That log does not replace the official system record;
              it prevents the 365-day deadline from disappearing into an inbox.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              What to do when a driver is prohibited
            </h2>
            <p className="mt-5">
              A driver with a prohibited status cannot perform safety-sensitive
              functions, including operating a commercial motor vehicle, until the
              applicable return-to-duty requirements are completed and the status is
              updated. Do not dispatch the driver while waiting for a favorable
              result. Coordinate with the C/TPA and follow the official
              return-to-duty process rather than treating the issue as a routine
              renewal delay.
            </p>
            <p className="mt-5">
              Since November 18, 2024, state driver licensing agencies also use
              Clearinghouse information in CDL transactions and must remove the
              commercial driving privilege of a driver in prohibited status under
              the federal rule. That licensing action does not replace the
              employer’s duty to perform required queries and keep a prohibited
              driver out of safety-sensitive work.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Official resources</h2>
            <ul className="mt-5 list-disc space-y-3 pl-6">
              <li>
                <a href="https://clearinghouse.fmcsa.dot.gov/Learn/Owner-Operator" className="font-semibold text-orange-700 underline" target="_blank" rel="noreferrer">
                  FMCSA Clearinghouse owner-operator learning center
                </a>
              </li>
              <li>
                <a href="https://clearinghouse.fmcsa.dot.gov/Query/Plan" className="font-semibold text-orange-700 underline" target="_blank" rel="noreferrer">
                  FMCSA Clearinghouse query-plan details
                </a>
              </li>
              <li>
                <a href="https://www.fmcsa.dot.gov/regulations/drug-alcohol-testing/what-annual-requirement-employee-queries-and-how-it-tracked" className="font-semibold text-orange-700 underline" target="_blank" rel="noreferrer">
                  FMCSA annual-query timing guidance
                </a>
              </li>
              <li>
                <a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-382/subpart-G/section-382.701" className="font-semibold text-orange-700 underline" target="_blank" rel="noreferrer">
                  49 CFR § 382.701 — employer query requirements
                </a>
              </li>
              <li>
                <a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-382/subpart-G/section-382.703" className="font-semibold text-orange-700 underline" target="_blank" rel="noreferrer">
                  49 CFR § 382.703 — driver consent requirements
                </a>
              </li>
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-black text-slate-950">Related carrier guides</h2>
            <ul className="mt-5 list-disc space-y-3 pl-6">
              <li>
                <Link href="/blog/fmcsa-new-entrant-safety-audit-checklist" className="text-orange-700 underline">
                  FMCSA new entrant safety audit checklist
                </Link>
              </li>
              <li>
                <Link href="/blog/fmcsa-hours-of-service-guide-property-drivers-2026" className="text-orange-700 underline">
                  Hours of service guide for property-carrying drivers
                </Link>
              </li>
              <li>
                <Link href="/blog/freight-broker-packet-checklist-new-carriers" className="text-orange-700 underline">
                  Freight broker packet checklist for new carriers
                </Link>
              </li>
            </ul>
          </section>

          <section className="mt-12 rounded-3xl bg-slate-950 p-8 text-white">
            <h2 className="text-3xl font-black">Need dependable dry van capacity?</h2>
            <p className="mt-5 text-slate-300">
              ONENESS TRANSPORT LLC provides 53-foot dry van service from its
              Austin, Texas base. Contact dispatch to discuss lane availability,
              freight details, appointments, and equipment fit.
            </p>
            <div className="mt-6 flex flex-wrap gap-5">
              <a href="mailto:dispatch@onenesstransport.com" className="font-bold text-orange-400 underline">
                dispatch@onenesstransport.com
              </a>
              <a href="tel:+15123633649" className="font-bold text-orange-400 underline">
                512-363-3649
              </a>
              <Link href="/services" className="font-bold text-orange-400 underline">
                Dry van services
              </Link>
              <Link href="/broker-setup" className="font-bold text-orange-400 underline">
                Broker setup
              </Link>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
