import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "DOT Medical Card Rules for CDL Drivers: 2026 Guide";
const description =
  "Understand the 2026 DOT medical card rules, electronic CDL medical certification, CDLIS motor vehicle records, carrier files, renewals, and error correction.";
const articleUrl =
  "https://www.onenesstransport.com/blog/dot-medical-card-rules-cdl-drivers-2026";
const image =
  "https://www.onenesstransport.com/images/dot-medical-card-electronic-filing-2026.webp";
const published = "2026-12-04T15:00:00-06:00";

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
        alt: "CDL driver reviewing a DOT medical certificate and electronic record confirmation",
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

const renewalChecklist = [
  "Schedule the examination before the current medical certification expires.",
  "Use an examiner listed on FMCSA’s National Registry of Certified Medical Examiners.",
  "Give the examiner the CDL or CLP exactly as issued so the electronic record can match correctly.",
  "Ask for a paper copy of Form MCSA-5876 for troubleshooting and personal records.",
  "Confirm the new medical status and expiration date appear on the current licensing State’s CDLIS MVR.",
  "Place the qualifying CDLIS MVR and any required variance in the driver qualification file.",
  "Do not dispatch the driver if the electronic record is missing, expired, or not certified.",
  "Set reminders well before the new expiration date, including shorter certificates and variance deadlines.",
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

export default function DotMedicalCardGuide() {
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
              Driver Qualification &amp; Medical Compliance
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">
              What drivers and small carriers must do now that the CDL medical
              record—not the paper card—is the official proof in most states.
            </p>
            <p className="mt-6 text-sm text-slate-300">
              By ONENESS TRANSPORT LLC ·{" "}
              <time dateTime="2026-12-04">December 4, 2026</time> · 11 min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image
            src="/images/dot-medical-card-electronic-filing-2026.webp"
            alt="Commercial driver reviewing a DOT medical certificate copy and electronic certification confirmation beside a dark blue dry van truck"
            width={1400}
            height={788}
            priority
            sizes="(min-width: 1024px) 984px, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
          <p className="text-xl leading-9">
            A CDL driver can leave a successful DOT physical holding a paper medical
            certificate and still have a compliance problem if the new result does
            not reach the State driver record. Under the National Registry II system,
            the electronic medical status on the CDLIS motor vehicle record is now
            the official proof for CDL and CLP holders in nearly every state.
          </p>
          <p className="mt-5">
            The nationwide paper-card transition period ended October 11, 2026. As
            of October 12, drivers licensed in every state and the District of
            Columbia except Alaska—and their motor carriers—may no longer rely on a
            paper Medical Examiner&apos;s Certificate as proof for any period of time.
            This guide explains the current workflow using FMCSA information reviewed
            on December 4, 2026. It is general information, not medical or legal advice.
          </p>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              What changed under National Registry II
            </h2>
            <p className="mt-5">
              A certified medical examiner submits the result of a commercial-driver
              physical to FMCSA&apos;s National Registry. FMCSA electronically transmits
              the result to the driver&apos;s State Driver Licensing Agency, which posts
              it to the Commercial Driver&apos;s License Information System, or CDLIS,
              driver record. The transmission includes whether the driver is
              certified or not certified, the certificate dates, restrictions, and
              applicable variance information.
            </p>
            <p className="mt-5">
              FMCSA announced a temporary nationwide exemption on April 10, 2026.
              That exemption ran from April 11 through October 11 and allowed a paper
              certificate to serve as proof for up to 60 days while states completed
              the transition. FMCSA&apos;s later notice states that Alaska is now the only
              state that has not implemented the electronic system and has a limited
              state-specific exemption. A Texas CDL holder therefore follows the
              electronic process.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Which document counts as proof in 2026?
            </h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-base">
                <thead>
                  <tr className="bg-slate-950 text-white">
                    <th className="p-4">Driver situation</th>
                    <th className="p-4">Official proof</th>
                    <th className="p-4">Carrier action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="p-4 font-bold text-slate-950">CDL or CLP issued by Texas, another compliant state, or D.C.</td>
                    <td className="p-4">Medical certification information on the CDLIS MVR</td>
                    <td className="p-4">Obtain the MVR from the current licensing state and retain it in the driver qualification file</td>
                  </tr>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="p-4 font-bold text-slate-950">CDL or CLP issued by Alaska</td>
                    <td className="p-4">State-specific exemption permits limited paper-certificate reliance</td>
                    <td className="p-4">Check the current FMCSA exemption terms and retain the required proof</td>
                  </tr>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="p-4 font-bold text-slate-950">Interstate CMV driver who is not required to hold a CDL</td>
                    <td className="p-4">Current Medical Examiner&apos;s Certificate, when Part 391 applies</td>
                    <td className="p-4">Verify the examiner&apos;s National Registry status and keep the certificate and any variance in the qualification file</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-5">
              The non-CDL distinction matters. A driver operating a vehicle in
              interstate commerce with a gross vehicle weight rating, gross
              combination weight rating, gross vehicle weight, or gross combination
              weight over 10,000 pounds can be subject to federal medical
              qualification even when the vehicle does not require a CDL. Do not use
              the electronic CDL rule to remove a paper certificate that a non-CDL
              driver&apos;s file still requires.
            </p>
          </section>

          <section className="mt-12 rounded-3xl border border-orange-200 bg-orange-50 p-7">
            <h2 className="text-3xl font-black text-slate-950">
              Eight-step medical-card renewal checklist
            </h2>
            <ol className="mt-6 list-decimal space-y-4 pl-6">
              {renewalChecklist.map((item) => (
                <li key={item} className="pl-2">{item}</li>
              ))}
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              What the driver should do at the examination
            </h2>
            <p className="mt-5">
              Before scheduling, confirm the examiner is active on FMCSA&apos;s{" "}
              <a href="https://nationalregistry.fmcsa.dot.gov/search-medical-examiners" className="font-bold text-orange-600 hover:text-orange-700" target="_blank" rel="noreferrer">
                National Registry search
              </a>
              . Bring the current driver license and make sure the examiner records
              the name, license number, licensing state, and date of birth exactly.
              A mismatch can prevent the electronic result from linking to the State
              record.
            </p>
            <p className="mt-5">
              The medical examiner must report completed examination results to the
              National Registry by midnight local time on the next calendar day.
              Drivers should still request a paper copy of Form MCSA-5876. FMCSA
              recommends that examiners continue giving paper copies until further
              notice because the copy can help troubleshoot errors. For a driver
              licensed outside Alaska, however, that copy does not replace the
              electronic State record as official proof.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              How long is a DOT medical certificate valid?
            </h2>
            <p className="mt-5">
              Federal rules generally require a new examination at least every 24
              months. Two years is a maximum, not a promise. A medical examiner may
              issue a shorter certificate when the driver&apos;s qualification needs
              earlier monitoring. Certain federal standards and variances can also
              require a shorter interval; for example, some qualification pathways
              carry a 12-month examination requirement.
            </p>
            <p className="mt-5">
              Use the expiration date shown on the official driver record. Do not
              calculate two years from the appointment when the examiner issued a
              shorter term. Schedule well before expiration because the carrier must
              verify a valid record before dispatch, and electronic or identity
              errors can take time to resolve.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              The carrier&apos;s driver qualification file
            </h2>
            <p className="mt-5">
              For a CDL or CLP driver, the motor carrier must obtain the CDLIS MVR
              from the current licensing state, verify the driver&apos;s self-certified
              type of operation, and confirm a valid medical certification and any
              required variance before allowing the driver to operate. Under the
              current electronic system, the carrier does not separately verify that
              the paper certificate came from an examiner listed on the National
              Registry; the electronic process performs that control.
            </p>
            <p className="mt-5">
              Retain the qualifying MVR in the driver qualification file. If a
              medical variance, Skill Performance Evaluation certificate, or
              exemption applies, keep the required documentation and check its own
              expiration date. The medical record workflow belongs beside the other
              qualification controls in a carrier&apos;s{" "}
              <Link href="/blog/fmcsa-new-entrant-safety-audit-checklist" className="font-bold text-orange-600 hover:text-orange-700">
                new entrant safety-audit file
              </Link>
              , not in a driver&apos;s personal inbox alone.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Self-certification still matters
            </h2>
            <p className="mt-5">
              Every CDL holder must self-certify the expected type of commercial
              operation to the licensing state: interstate non-excepted, interstate
              excepted, intrastate non-excepted, or intrastate excepted. Most CDL
              drivers operating ordinary for-hire freight across state lines are
              interstate non-excepted and need federal medical certification.
            </p>
            <p className="mt-5">
              “Interstate” is broader than physically crossing a state line. A trip
              entirely within Texas can still be interstate commerce when the cargo
              is part of a continuous movement that began or will end outside Texas.
              A driver who operates in both excepted and non-excepted interstate work
              generally self-certifies as non-excepted. When the operation changes,
              update the licensing state rather than assuming the old category will
              cover the new work.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              What to do when the electronic record is missing or wrong
            </h2>
            <ol className="mt-6 list-decimal space-y-4 pl-6">
              <li className="pl-2">Do not treat the paper copy as official proof if the driver is licensed outside Alaska.</li>
              <li className="pl-2">Compare the paper copy, CDL details, and examination date for a name, license-number, state, or birth-date mismatch.</li>
              <li className="pl-2">Contact the medical examiner&apos;s office and ask it to check the National Registry submission and any assigned error task.</li>
              <li className="pl-2">Contact the current State Driver Licensing Agency if the examiner confirms a correct submission but the CDLIS record is not updated.</li>
              <li className="pl-2">Obtain a new CDLIS MVR after correction and place it in the driver qualification file before dispatch.</li>
            </ol>
            <p className="mt-5">
              A driver may receive a downgrade warning when the State record does not
              show current medical qualification. Fix the underlying transmission or
              matching problem promptly. A screenshot, appointment receipt, verbal
              assurance, or paper card does not change an expired or not-certified
              CDLIS status for a driver subject to the electronic rule.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              A simple calendar for one-truck carriers
            </h2>
            <p className="mt-5">
              Track four dates: the certificate expiration, the planned appointment,
              the date the updated CDLIS MVR was obtained, and any variance
              expiration. Add reminders 90, 60, and 30 days before expiration. After
              the examination, keep the task open until the electronic record is
              verified and filed—not merely until the driver leaves the clinic.
            </p>
            <p className="mt-5">
              This same close-the-loop approach helps with annual Clearinghouse
              queries. Our{" "}
              <Link href="/blog/fmcsa-clearinghouse-annual-query-guide-owner-operators" className="font-bold text-orange-600 hover:text-orange-700">
                FMCSA Clearinghouse annual query guide
              </Link>{" "}
              provides a companion workflow for consent, query dates, and C/TPA
              records.
            </p>
          </section>

          <section className="mt-12 rounded-3xl bg-slate-950 p-8 text-white">
            <h2 className="text-3xl font-black">
              The practical rule: verify the State record before dispatch
            </h2>
            <p className="mt-5 text-slate-300">
              The paper certificate remains useful for troubleshooting, but for a
              Texas CDL driver it is no longer the official proof. Schedule early,
              confirm accurate identifying information, pull the updated CDLIS MVR,
              and keep the record with any variance in the qualification file.
            </p>
            <p className="mt-5 text-slate-300">
              ONENESS TRANSPORT LLC provides dry-van transportation support for
              shippers and brokers. For capacity or dispatch coordination, call{" "}
              <a className="font-bold text-orange-400 hover:text-orange-300" href="tel:+15123633649">512-363-3649</a>{" "}
              or email{" "}
              <a className="font-bold text-orange-400 hover:text-orange-300" href="mailto:dispatch@onenesstransport.com">dispatch@onenesstransport.com</a>.
            </p>
          </section>

          <section className="mt-12 border-t border-slate-200 pt-8 text-base">
            <h2 className="text-2xl font-black text-slate-950">Official sources</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li><a href="https://nationalregistry.fmcsa.dot.gov/nriilearning-center" className="font-bold text-orange-600 hover:text-orange-700" target="_blank" rel="noreferrer">FMCSA National Registry II Learning Center</a></li>
              <li><a href="https://www.fmcsa.dot.gov/regulations/federal-register-documents/2026-20649" className="font-bold text-orange-600 hover:text-orange-700" target="_blank" rel="noreferrer">FMCSA notice: Alaska exemption and October 12, 2026 electronic-proof rule</a></li>
              <li><a href="https://www.fmcsa.dot.gov/newsroom/fmcsa-issues-temporary-exemption-support-nrii-transition" className="font-bold text-orange-600 hover:text-orange-700" target="_blank" rel="noreferrer">FMCSA April 10, 2026 NRII transition bulletin</a></li>
              <li><a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-B/section-391.23" className="font-bold text-orange-600 hover:text-orange-700" target="_blank" rel="noreferrer">49 CFR §391.23 — Carrier investigations and medical-record verification</a></li>
              <li><a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-E/section-391.45" className="font-bold text-orange-600 hover:text-orange-700" target="_blank" rel="noreferrer">49 CFR §391.45 — Medical examination and certification intervals</a></li>
              <li><a href="https://www.fmcsa.dot.gov/faq/how-do-i-determine-which-4-categories-commercial-motor-vehicle-cmv-operation-i-should-self" className="font-bold text-orange-600 hover:text-orange-700" target="_blank" rel="noreferrer">FMCSA CDL self-certification categories</a></li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
