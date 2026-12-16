import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "Driver Qualification File Checklist for Owner-Operators";
const description =
  "Build an FMCSA-compliant driver qualification file with the application, MVRs, road-test proof, medical records, annual review, retention rules, and owner-operator checklist.";
const articleUrl =
  "https://www.onenesstransport.com/blog/driver-qualification-file-checklist-owner-operators";
const image =
  "https://www.onenesstransport.com/images/driver-qualification-file-checklist-owner-operators.webp";
const published = "2026-12-16T15:00:00-06:00";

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
    images: [{
      url: image,
      width: 1400,
      height: 788,
      alt: "Owner-operator organizing driver qualification records at a desk with a tractor-trailer outside",
    }],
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
      author: { "@type": "Organization", name: "ONENESS TRANSPORT LLC", url: "https://www.onenesstransport.com" },
      publisher: {
        "@type": "Organization",
        name: "ONENESS TRANSPORT LLC",
        logo: { "@type": "ImageObject", url: "https://www.onenesstransport.com/logos/logo-header.png" },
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

const sourceClass = "font-bold text-orange-600 underline decoration-orange-200 underline-offset-4 hover:text-orange-700";

export default function DriverQualificationFileGuide() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <article>
        <header className="bg-slate-950 px-5 py-16 text-white">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-300"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link></nav>
            <p className="mt-8 text-sm font-bold uppercase tracking-widest text-orange-400">Driver Qualification &amp; Carrier Compliance</p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{title}</h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">Organize every required hiring, licensing, medical, road-test, and annual-review record before an audit finds the gap.</p>
            <p className="mt-6 text-sm text-slate-300">By ONENESS TRANSPORT LLC · <time dateTime="2026-12-16">December 16, 2026</time> · 12 min read</p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image src="/images/driver-qualification-file-checklist-owner-operators.webp" alt="Owner-operator reviewing organized driver qualification records in a trucking office with a navy tractor and white dry van outside" width={1400} height={788} priority sizes="(min-width: 1024px) 984px, 100vw" className="h-auto w-full rounded-3xl" />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
          <p className="text-xl leading-9">A one-truck carrier still needs a driver qualification file. The same person may sign as the driver and maintain the records as the motor carrier, but operating under your own authority does not remove either role. A complete file proves that the driver was qualified before driving and that the carrier kept checking qualification afterward.</p>
          <p className="mt-5">This guide covers the federal interstate rules current on December 16, 2026. It is general compliance information, not legal advice. Intrastate rules, passenger operations, hazardous materials, insurance contracts, and customer requirements may add records.</p>

          <section className="mt-12 rounded-3xl border border-orange-200 bg-orange-50 p-6 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">Quick DQ file checklist</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Signed employment application",
                "Initial three-year MVR from each licensing authority",
                "Prior DOT-employer safety-performance investigation",
                "Road-test certificate or permitted equivalent",
                "Current medical qualification evidence",
                "Medical variance or SPE certificate, when applicable",
                "Annual MVR and signed review note",
                "Documented follow-up and retention calendar",
              ].map((item) => <li key={item} className="rounded-2xl bg-white p-4 font-semibold text-slate-900">✓ {item}</li>)}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Who needs a driver qualification file?</h2>
            <p className="mt-5"><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-F/section-391.51">49 CFR §391.51</a> requires each motor carrier to maintain a qualification file for every driver it employs. FMCSA&apos;s <a className={sourceClass} href="https://csa.fmcsa.dot.gov/safetyplanner/MyFiles/Sections.aspx?ch=23&amp;sec=66">Motor Carrier Safety Planner</a> explains that an owner-operator operating under their own USDOT number must comply with the rules that apply to both the carrier and the self-employed driver.</p>
            <p className="mt-5">That means the owner-driver should create a file for themselves, not leave the folder empty because there was no traditional hiring interview. Mechanics, managers, and family members who drive a covered CMV on public roads also need qualification records when Part 391 applies. Keep the DQ file distinct from drug-and-alcohol testing records, which have separate access and confidentiality requirements.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">What belongs in the file?</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-base">
                <thead><tr className="bg-slate-950 text-white"><th className="p-4">Record</th><th className="p-4">When to obtain it</th><th className="p-4">Practical check</th></tr></thead>
                <tbody>
                  <Row record="Employment application" timing="Before the driver operates" check="Signed, dated, and complete; CDL applicants include required 10-year CMV-employer history" />
                  <Row record="Initial MVRs" timing="Within 30 days after employment begins" check="Every licensing authority from the preceding three years; document good-faith attempts if a record is unavailable" />
                  <Row record="Safety-performance investigation" timing="Within 30 days after employment begins" check="Contact DOT-regulated employers from the preceding three years and preserve replies or good-faith attempts" />
                  <Row record="Road-test proof" timing="Before unsupervised operation" check="Road-test certificate, accepted CDL equivalent, or another specifically permitted record" />
                  <Row record="Medical qualification" timing="Before driving and at renewal" check="Correct current record for CDL or non-CDL status, plus any required variance" />
                  <Row record="Annual MVR and review note" timing="At least every 12 months" check="MVR covers at least the preceding 12 months; reviewer name and review date are recorded" />
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">1. Start with a compliant application</h2>
            <p className="mt-5">Under <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-C/section-391.21">49 CFR §391.21</a>, a person may not drive a CMV until they complete and provide the carrier a signed application. It is more detailed than a résumé. It includes identity and address information, license details, equipment experience, three years of crashes and non-parking convictions, license suspensions or revocations, and employment history.</p>
            <p className="mt-5">An applicant must generally list employers from the preceding three years. A driver who will operate a vehicle requiring a CDL must also list employers for whom the applicant operated a CMV during the preceding ten years. An owner-operator should complete the same form and identify the carrier as the employer. Use the FMCSA checklist as a cross-check, but compare any template with the current regulation before relying on it.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">2. Complete the initial investigations within 30 days</h2>
            <p className="mt-5"><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-C/section-391.23">Section 391.23</a> requires an MVR inquiry to each licensing authority where the driver held a license or permit during the preceding three years. The inquiry, record, and any documented good-faith effort belong in the carrier&apos;s records within 30 days after employment begins.</p>
            <p className="mt-5">The carrier must also investigate safety-performance history with DOT-regulated employers from the preceding three years. Replies—or documentation showing a good-faith effort—go into a driver investigation history file. That material has restricted access under §391.23 and should not be treated as a general personnel document. The inquiry should cover employment and crash information, and the drug-and-alcohol questions that remain applicable under the current rules and Clearinghouse framework.</p>
            <p className="mt-5">A <Link className={sourceClass} href="/blog/fmcsa-clearinghouse-annual-query-guide-owner-operators">Clearinghouse query</Link> does not replace the MVR, employment, and safety-history steps. Treat each as a separate hiring gate.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">3. Keep road-test or equivalent-license proof</h2>
            <p className="mt-5">The carrier must ensure the driver can safely operate the vehicle and normally must administer the road test described in <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-D/section-391.31">§391.31</a>. The test covers pretrip inspection, coupling and uncoupling when applicable, placing the vehicle in operation, vehicle controls, traffic operation, turning, braking, backing, and parking. The examiner signs a certificate that belongs in the DQ file.</p>
            <p className="mt-5"><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-D/section-391.33">Section 391.33</a> permits specific licenses or certificates to substitute for the road test, including a qualifying CDL issued by a State that tests the relevant vehicle class. Do not assume every license is equivalent for every vehicle or endorsement. Keep a copy of the document the carrier accepted and record the decision.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">4. File the correct medical evidence</h2>
            <p className="mt-5">Medical recordkeeping depends on whether the driver holds a CDL or CLP and on the current electronic medical-certification process. Section 391.51 requires the applicable medical certificate or CDLIS MVR evidence, plus any FMCSA medical variance, Skill Performance Evaluation certificate, or exemption that applies.</p>
            <p className="mt-5">For CDL and CLP drivers, verify medical status through the licensing record as required; do not build the workflow around the expired 15-day paper-certificate grace provision that ended June 22, 2025. Non-CDL interstate drivers still have separate certificate and National Registry verification duties. Our <Link className={sourceClass} href="/blog/dot-medical-card-rules-cdl-drivers-2026">DOT medical card guide</Link> explains the current electronic process and Alaska exception in detail.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">5. Run the annual MVR review on a rolling deadline</h2>
            <p className="mt-5"><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-C/section-391.25">49 CFR §391.25</a> requires the carrier, at least once every 12 months, to obtain an MVR covering at least the preceding 12 months from each applicable licensing authority. The carrier must review the record for disqualification and safety concerns, considering crashes, violations, and evidence of disregard for public safety.</p>
            <p className="mt-5">Place the MVR in the DQ file and add a note with the reviewer&apos;s name and review date. Do not add an obsolete annual driver-certified list of violations: FMCSA eliminated that duplicative requirement effective May 9, 2022. Drivers still have separate duties to report certain convictions and license suspensions under other rules, so the annual MVR should not be the carrier&apos;s only alert system.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">How long should records be retained?</h2>
            <p className="mt-5">The general rule in §391.51 is to retain the DQ file for the entire time the driver works for the carrier and for three years afterward. Some renewable records may be removed three years after execution, including annual MVRs, annual-review notes, medical qualification evidence, variances, and National Registry verification notes.</p>
            <p className="mt-5">Use a retention index rather than deleting the whole folder on one date. Permanent hiring records such as the application and original road-test proof follow the employment-plus-three-years rule. Investigation-history records have their own access and retention provisions. A simple spreadsheet should show the document name, driver, effective date, expiration or next-review date, and destruction date.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">A practical audit routine for small carriers</h2>
            <ol className="mt-6 space-y-4">
              <Step number="1" title="Separate the record sets">Create a DQ folder, a restricted investigation-history folder, and separate drug-and-alcohol records.</Step>
              <Step number="2" title="Index every required item">Mark each record present, missing, expired, or not applicable and cite the reason for any N/A decision.</Step>
              <Step number="3" title="Calendar rolling deadlines">Track medical expiration, license expiration, annual MVR review, Clearinghouse query, and any variance expiration.</Step>
              <Step number="4" title="Verify source documents">Compare names, license numbers, dates, vehicle class, endorsements, medical status, and State records for inconsistencies.</Step>
              <Step number="5" title="Document follow-up">Save inquiry confirmations, replies, good-faith attempts, review notes, and corrective actions—not just the final certificate.</Step>
              <Step number="6" title="Audit quarterly">A short quarterly review catches expiring records before a roadside event, customer audit, or FMCSA review.</Step>
            </ol>
          </section>

          <section className="mt-12 rounded-3xl bg-slate-950 p-7 text-white sm:p-9">
            <h2 className="text-3xl font-black">The owner-operator takeaway</h2>
            <p className="mt-5 text-slate-200">Your DQ file should tell a clear story: the driver applied, the carrier checked the driving and safety history, the driver proved competence and medical qualification, and the carrier repeated the required reviews on time. For a one-truck company, that means documenting your own qualification with the same care you would use for a newly hired driver.</p>
            <p className="mt-5 text-slate-200">Preparing for a broader review? Pair this checklist with our <Link className="font-bold text-orange-400 underline" href="/blog/fmcsa-new-entrant-safety-audit-checklist">FMCSA new entrant safety audit checklist</Link>.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Primary sources</h2>
            <ul className="mt-5 list-disc space-y-3 pl-6">
              <li><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-F/section-391.51">49 CFR §391.51 — Driver qualification files</a></li>
              <li><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-C/section-391.23">49 CFR §391.23 — Investigations and inquiries</a></li>
              <li><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-C/section-391.25">49 CFR §391.25 — Annual MVR inquiry and review</a></li>
              <li><a className={sourceClass} href="https://csa.fmcsa.dot.gov/safetyplanner/MyFiles/SubSections.aspx?ch=23&amp;eta=9127&amp;sec=66&amp;sub=152">FMCSA Motor Carrier Safety Planner — Driver qualification file</a></li>
              <li><a className={sourceClass} href="https://www.fmcsa.dot.gov/registration/commercial-drivers-license/record-violations-87-fed-reg-13192-march-9-2022">FMCSA — Record of Violations final rule</a></li>
            </ul>
          </section>

          <aside className="mt-12 border-t border-slate-200 pt-8 text-base text-slate-600">ONENESS TRANSPORT LLC provides this article for general educational purposes. Regulations and agency guidance can change; verify current federal and state requirements for your operation. For dry-van dispatch questions, call <a className={sourceClass} href="tel:+15123633649">512-363-3649</a> or email <a className={sourceClass} href="mailto:dispatch@onenesstransport.com">dispatch@onenesstransport.com</a>.</aside>
        </div>
      </article>
    </main>
  );
}

function Row({ record, timing, check }: { record: string; timing: string; check: string }) {
  return <tr className="border-b border-slate-200"><th scope="row" className="p-4 font-bold text-slate-950">{record}</th><td className="p-4">{timing}</td><td className="p-4">{check}</td></tr>;
}

function Step({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <li className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-600 font-black text-white">{number}</span><div><h3 className="font-black text-slate-950">{title}</h3><p className="mt-1">{children}</p></div></li>;
}
