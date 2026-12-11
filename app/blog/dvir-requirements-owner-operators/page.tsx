import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "DVIR Requirements for Owner-Operators and Small Carriers";
const description =
  "Learn when a written DVIR is required, what defects belong on it, who must certify repairs, and how long small trucking companies must keep the record.";
const articleUrl =
  "https://www.onenesstransport.com/blog/dvir-requirements-owner-operators";
const image =
  "https://www.onenesstransport.com/images/dvir-requirements-owner-operators.webp";
const published = "2026-12-11T15:00:00-06:00";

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
        alt: "Driver inspecting a dark blue tractor and white dry van while completing a vehicle inspection report",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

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
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.onenesstransport.com" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.onenesstransport.com/blog" },
        { "@type": "ListItem", position: 3, name: title, item: articleUrl },
      ],
    },
  ],
};

const sourceClass =
  "font-bold text-orange-600 underline decoration-orange-200 underline-offset-4 hover:text-orange-700";

export default function DVIRRequirementsGuide() {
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
              Vehicle Inspection &amp; Carrier Compliance
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{title}</h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">
              Know when a written report is required, how defects move through repair
              certification, and which inspection records belong in the carrier file.
            </p>
            <p className="mt-6 text-sm text-slate-300">
              By ONENESS TRANSPORT LLC · <time dateTime="2026-12-11">December 11, 2026</time> · 11 min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image
            src="/images/dvir-requirements-owner-operators.webp"
            alt="Driver inspecting tractor and trailer lights while completing a driver vehicle inspection report in a truck yard"
            width={1400}
            height={788}
            priority
            sizes="(min-width: 1024px) 984px, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
          <p className="text-xl leading-9">
            A driver vehicle inspection report, or DVIR, is the written handoff between a
            driver who finds a vehicle problem and the carrier responsible for correcting it.
            The federal rule is frequently misunderstood: most property-carrying drivers do
            not have to submit a clean, no-defect report every day. A qualifying defect,
            however, starts a specific reporting, repair, review, and retention process.
          </p>
          <p className="mt-5">
            This guide applies to interstate property-carrying commercial motor vehicles and
            reflects the federal rules current on December 11, 2026. State rules, customer
            requirements, and company policies can be more demanding. It is general compliance
            information, not legal advice or a decision about whether a particular vehicle is safe.
          </p>

          <section className="mt-12 rounded-3xl border border-orange-200 bg-orange-50 p-6 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">The quick answer for a dry-van carrier</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Rule title="No defect found">
                Federal law generally does not require a written no-defect DVIR for a
                property-carrying CMV.
              </Rule>
              <Rule title="Defect found and still known">
                Prepare a written DVIR at the completion of the day&apos;s work when the defect
                could affect safe operation or cause a mechanical breakdown.
              </Rule>
              <Rule title="Before the next dispatch">
                The carrier must address safety-affecting defects and certify that repair was
                completed or was unnecessary.
              </Rule>
              <Rule title="Carrier retention">
                Keep the DVIR, repair certification, and driver-review certification for three
                months from the report date.
              </Rule>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">When is a written DVIR required?</h2>
            <p className="mt-5">
              Under <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/section-396.11">49 CFR §396.11</a>,
              a driver for a motor carrier operating more than one commercial motor vehicle
              must prepare a written report at the completion of the day&apos;s work for each
              vehicle operated when a reportable defect or deficiency was discovered by or
              reported to the driver. The report must identify the vehicle and describe the problem.
            </p>
            <p className="mt-5">
              A property carrier does not need a report merely to say that no defects were found.
              FMCSA&apos;s January 2026 field manual also explains that a property-carrying driver
              need not complete a DVIR when a defect is discovered and repaired before the end
              of the shift. A carrier may still require a clean report as company policy or use
              an electronic inspection workflow; the distinction is whether federal law requires
              that particular no-defect form.
            </p>
            <p className="mt-5">
              Section 396.11 also contains an exception for a motor carrier operating only one
              commercial motor vehicle. FMCSA says the exception turns on the number of registered
              CMVs the carrier operates, not the number of drivers. A carrier operating two CMVs
              is subject to the DVIR requirement even if it has only one driver.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Which defects belong on the report?</h2>
            <p className="mt-5">
              Report defects that would affect safe operation or could cause a mechanical
              breakdown. The federal list covers the following systems and equipment:
            </p>
            <ul className="mt-6 grid gap-3 rounded-2xl border border-slate-200 p-6 sm:grid-cols-2 sm:p-8">
              <Item>Service brakes and trailer brake connections</Item>
              <Item>Parking brake</Item>
              <Item>Steering mechanism</Item>
              <Item>Lights and reflectors</Item>
              <Item>Tires, wheels, and rims</Item>
              <Item>Horn and windshield wipers</Item>
              <Item>Rear-vision mirrors</Item>
              <Item>Coupling devices</Item>
              <Item>Emergency equipment</Item>
            </ul>
            <p className="mt-5">
              Write enough detail for another person to locate and evaluate the problem.
              “Right trailer marker lamp inoperative” or “air leak audible at red emergency-line
              gladhand” is more useful than “lights” or “air.” Identify both the tractor and
              trailer when the problem involves a combination vehicle. If several tractors or
              trailers were operated that day, keep the report tied to the correct equipment.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">What must happen after a defect is reported?</h2>
            <ol className="mt-6 space-y-5">
              <Step number="1" title="Driver submits the report">
                Follow the carrier&apos;s dispatch or maintenance process promptly. On a multi-day
                trip, FMCSA guidance permits the driver to submit required daily reports upon
                returning to the home terminal, but that does not excuse the carrier from arranging
                necessary repairs before the vehicle continues operating.
              </Step>
              <Step number="2" title="Carrier evaluates the defect">
                Before permitting the vehicle to operate again, the carrier must repair any listed
                problem likely to affect safe operation. A non-safety item can still require prompt
                repair under the carrier&apos;s broader maintenance duty in Part 396.
              </Step>
              <Step number="3" title="Carrier certifies the action">
                The carrier or its agent certifies on the DVIR that the defect was repaired or that
                repair was unnecessary. “Repair unnecessary” should reflect a documented evaluation,
                not an automatic way to close the report.
              </Step>
              <Step number="4" title="Next driver reviews it">
                Before driving, <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/section-396.13">49 CFR §396.13</a> requires
                the driver to be satisfied the vehicle is in safe operating condition. When the last
                DVIR listed defects, the driver reviews and signs the repair certification.
              </Step>
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">DVIR, roadside report, and annual inspection are different records</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-base">
                <thead><tr className="bg-slate-950 text-white"><th className="p-4">Record</th><th className="p-4">Trigger</th><th className="p-4">Key carrier action</th><th className="p-4">Federal retention</th></tr></thead>
                <tbody>
                  <Row record="DVIR" trigger="Driver knows of a reportable defect at day’s end" action="Repair/evaluate, certify, and obtain driver review" retention="3 months" />
                  <Row record="Roadside inspection report" trigger="Enforcement officer performs an inspection" action="Correct violations, sign and return report to the issuing agency within 15 days" retention="12 months" />
                  <Row record="Periodic inspection report" trigger="Annual inspection of each CMV unit" action="Keep proof of the most recent inspection on the vehicle" retention="14 months" />
                </tbody>
              </table>
            </div>
            <p className="mt-5">
              A roadside inspection does not replace a driver&apos;s DVIR workflow, and a daily walk-around
              does not replace the annual inspection. Keep each record under the correct retention rule.
              FMCSA&apos;s <a className={sourceClass} href="https://csa.fmcsa.dot.gov/SafetyPlanner/MyFiles/SubSections.aspx?ch=22&sec=65&sub=148">Motor Carrier Safety Planner</a> summarizes
              these inspection categories and timelines.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">A practical small-carrier workflow</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              <Checklist>Use unit numbers for the tractor and trailer.</Checklist>
              <Checklist>Record the date, driver, location, and precise defect.</Checklist>
              <Checklist>Send safety-critical issues to dispatch immediately.</Checklist>
              <Checklist>Link the DVIR to the repair order or receipt.</Checklist>
              <Checklist>Record who decided repair was unnecessary and why.</Checklist>
              <Checklist>Require the next driver&apos;s review before dispatch.</Checklist>
              <Checklist>Store the full report package for at least three months.</Checklist>
              <Checklist>Audit DVIRs against maintenance and roadside records.</Checklist>
            </ol>
            <p className="mt-5">
              Electronic forms are acceptable when they capture the required information and
              certifications. A one-truck owner-operator who falls within the federal DVIR exception
              should still document defects, repairs, and maintenance. The exception removes one daily
              report requirement; it does not remove the duty to keep the vehicle safe and properly maintained.
            </p>
          </section>

          <section className="mt-12 rounded-3xl bg-slate-950 p-7 text-white sm:p-10">
            <h2 className="text-3xl font-black">Build the inspection process before the next defect</h2>
            <p className="mt-5 text-slate-300">
              Decide how drivers report defects, who may release equipment, where repair proof is stored,
              and how the next driver confirms the repair. That closed loop matters more than collecting
              stacks of blank forms. For broader equipment planning, use our <Link className="font-bold text-orange-400 underline underline-offset-4" href="/blog/owner-operator-preventive-maintenance-checklist-2026">preventive maintenance checklist</Link> and <Link className="font-bold text-orange-400 underline underline-offset-4" href="/blog/semi-truck-tire-tread-depth-dot-inspection-guide">tire inspection guide</Link>.
            </p>
            <p className="mt-5 text-slate-300">
              Need dry-van capacity or shipment support? Call ONENESS TRANSPORT LLC dispatch at <a className="font-bold text-orange-400" href="tel:+15123633649">512-363-3649</a> or email <a className="font-bold text-orange-400" href="mailto:dispatch@onenesstransport.com">dispatch@onenesstransport.com</a>.
            </p>
          </section>

          <section className="mt-12 border-t border-slate-200 pt-8 text-base leading-7 text-slate-600">
            <h2 className="text-xl font-black text-slate-950">Primary sources</h2>
            <ul className="mt-4 space-y-2">
              <li><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/section-396.11">49 CFR §396.11 — Driver vehicle inspection reports</a></li>
              <li><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/section-396.13">49 CFR §396.13 — Driver inspection</a></li>
              <li><a className={sourceClass} href="https://csa.fmcsa.dot.gov/SafetyPlanner/MyFiles/SubSections.aspx?ch=22&sec=65&sub=148">FMCSA Motor Carrier Safety Planner — Vehicle inspections</a></li>
              <li><a className={sourceClass} href="https://www.fmcsa.dot.gov/sites/fmcsa.dot.gov/files/2026-01/Consolidated%20Electronic%20Field%20Operations%20Training%20Manual%20%28eFOTM%29%20version%209.9.pdf">FMCSA Electronic Field Operations Training Manual, version 9.9 (January 13, 2026)</a></li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}

function Rule({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-2xl bg-white p-5 shadow-sm"><h3 className="font-black text-slate-950">{title}</h3><p className="mt-2 text-base leading-7">{children}</p></div>;
}

function Item({ children }: { children: React.ReactNode }) {
  return <li className="flex gap-3"><span className="font-black text-orange-600">✓</span><span>{children}</span></li>;
}

function Step({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <li className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-black text-orange-700">{number}</span><div><h3 className="font-black text-slate-950">{title}</h3><p className="mt-2">{children}</p></div></li>;
}

function Row({ record, trigger, action, retention }: { record: string; trigger: string; action: string; retention: string }) {
  return <tr className="border-b border-slate-200 align-top"><th className="p-4 font-black text-slate-950">{record}</th><td className="p-4">{trigger}</td><td className="p-4">{action}</td><td className="p-4 font-bold">{retention}</td></tr>;
}

function Checklist({ children }: { children: React.ReactNode }) {
  return <li className="rounded-2xl border border-slate-200 p-5"><span className="mr-3 font-black text-orange-600">✓</span>{children}</li>;
}
