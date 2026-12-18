import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "MCS-150 Biennial Update: 2027 Owner-Operator Guide";
const description = "Calculate your MCS-150 biennial update deadline, understand FMCSA's temporary enforcement suspension, file through the correct channel, and verify your USDOT record.";
const articleUrl = "https://www.onenesstransport.com/blog/mcs-150-biennial-update-guide-owner-operators";
const image = "https://www.onenesstransport.com/images/mcs-150-biennial-update-guide-owner-operators.webp";
const published = "2026-12-18T15:00:00-06:00";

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
    images: [{ url: image, width: 1400, height: 788, alt: "Owner-operator reviewing a USDOT company-record update beside a parked dry van" }],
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

export default function Mcs150BiennialUpdateGuide() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <article>
        <header className="bg-slate-950 px-5 py-16 text-white">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-300"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link></nav>
            <p className="mt-8 text-sm font-bold uppercase tracking-widest text-orange-400">USDOT Registration &amp; Owner-Operator Compliance</p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{title}</h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">Know your filing month and year, understand the current Motus transition relief, and keep the public carrier record accurate.</p>
            <p className="mt-6 text-sm text-slate-300">By ONENESS TRANSPORT LLC · <time dateTime="2026-12-18">December 18, 2026</time> · 11 min read</p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image src="/images/mcs-150-biennial-update-guide-owner-operators.webp" alt="Owner-operator reviewing a company registration update on a laptop in a trucking office with a navy tractor and white dry van outside" width={1400} height={788} priority sizes="(min-width: 1024px) 984px, 100vw" className="h-auto w-full rounded-3xl" />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
          <p className="text-xl leading-9">The MCS-150 biennial update is a free federal filing that keeps a carrier&apos;s USDOT record current. It is required every two years even when nothing changed. In 2026, however, the rollout of FMCSA&apos;s Motus registration system created an unusual situation: the filing requirement remains, while FMCSA has temporarily paused enforcement and USDOT-number inactivation for certain overdue updates.</p>
          <p className="mt-5">This guide explains the standard deadline formula, the temporary relief current on December 18, 2026, and the safest workflow for a small carrier. It is general compliance information, not legal advice. Verify the latest FMCSA instructions before submitting.</p>

          <section className="mt-12 rounded-3xl border border-orange-200 bg-orange-50 p-6 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">What changed in 2026?</h2>
            <p className="mt-4">FMCSA launched Motus, its new USDOT Registration System, on May 19, 2026. On September 10, 2026, the agency updated its notice stating that it had temporarily suspended enforcement of biennial updates and the inactivation of USDOT numbers during Motus recovery and stabilization.</p>
            <p className="mt-4">The relief applies to registrants whose biennial update was due on or after June 1, 2026. FMCSA says those registrants will receive additional time and will not have their USDOT number inactivated for failing to submit the update during the temporary suspension. The notice does not erase the underlying filing requirement or authorize carriers to leave inaccurate company information unchanged.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">What is an MCS-150 update?</h2>
            <p className="mt-5">Form MCS-150 is the Motor Carrier Identification Report. Existing motor carriers use the MCS-150 series to update the company information connected to a USDOT number. The record includes the legal name and DBA, addresses, contact information, operation classification, cargo classifications, number of power units, driver count, and mileage.</p>
            <p className="mt-5">FMCSA requires an update every 24 months, even if the information is unchanged, the company stopped interstate operations, or the business is no longer operating and never notified the agency. A routine change such as a new address, phone number, email, or power-unit count should be reported when it occurs rather than waiting for the biennial month.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">How to calculate your deadline</h2>
            <p className="mt-5">The last two digits of the USDOT number control the normal schedule. The final digit determines the month. The next-to-last digit determines whether the filing year is odd or even.</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-base">
                <thead><tr className="bg-slate-950 text-white"><th className="p-4">Final USDOT digit</th><th className="p-4">Filing month</th><th className="p-4">Deadline</th></tr></thead>
                <tbody>
                  <MonthRow digits="1 or 2" months="January or February" />
                  <MonthRow digits="3 or 4" months="March or April" />
                  <MonthRow digits="5 or 6" months="May or June" />
                  <MonthRow digits="7 or 8" months="July or August" />
                  <MonthRow digits="9 or 0" months="September or October" />
                </tbody>
              </table>
            </div>
            <p className="mt-5">If the next-to-last digit is odd, file in odd-numbered years. If it is even, file in even-numbered years. The ordinary deadline is the last day of the assigned month.</p>
            <div className="mt-6 rounded-2xl bg-slate-100 p-6">
              <h3 className="font-black text-slate-950">Example: USDOT 4853711</h3>
              <p className="mt-2">The final digit is 1, so the assigned month is January. The next-to-last digit is also 1, so the normal cycle uses odd-numbered years. The next scheduled month would therefore be January 2027. A qualifying update completed during the preceding 12 months may already satisfy that cycle, so verify the last-update date in the public record or company account before filing again.</p>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Does the temporary suspension mean you should wait?</h2>
            <p className="mt-5">Not automatically. The September notice protects affected registrants from biennial-update enforcement and USDOT inactivation while FMCSA stabilizes Motus. It does not say that outdated addresses, ownership details, operation classifications, vehicle counts, or contact information may remain wrong.</p>
            <p className="mt-5">An accurate public record matters beyond the filing deadline. Brokers, insurers, State agencies, customers, and compliance vendors may compare onboarding documents with FMCSA data. A mismatch can delay setup or trigger extra verification. If the record is inaccurate or the company is approaching its normal filing month, prepare the update now and use the current FMCSA filing channel that fits the change.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Where to file in December 2026</h2>
            <p className="mt-5">FMCSA&apos;s registration forms page, last updated December 3, 2026, says a biennial MCS-150 update may be completed online through the FMCSA Portal using a Login.gov email account. A carrier may also submit a ticket with the appropriate signed form and supporting documents. The filing itself has no processing fee.</p>
            <p className="mt-5">Use <a className={sourceClass} href="https://www.fmcsa.dot.gov/registration/registration-forms">FMCSA&apos;s current Registration Forms Guide</a> as the routing source because registration systems and menu names have changed. A standard property motor carrier normally uses MCS-150. A motor carrier with a Hazardous Materials Safety Permit uses MCS-150B, while an intermodal equipment provider uses MCS-150C.</p>
            <p className="mt-5">Some changes cannot be completed as a simple online biennial update. The December guide routes changes to company operation type, EIN/SSN, out-of-business requests, and certain reactivation actions through an online support ticket. Legal-name and operating-authority changes may require additional forms, documents, or fees. Do not pay an outside service merely because a solicitation makes the free biennial filing look mandatory through that vendor.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">What to review before submitting</h2>
            <ol className="mt-6 space-y-4">
              <Step number="1" title="Legal identity">Match the legal business name, DBA, entity type, and address to current formation and tax records.</Step>
              <Step number="2" title="Contact information">Use a monitored business email and phone number. Remember that public registration data may be visible to others.</Step>
              <Step number="3" title="Operation classification">Confirm interstate or intrastate status, for-hire or private operation, and any exempt or passenger classification that actually applies.</Step>
              <Step number="4" title="Cargo classifications">Select commodities the carrier actually transports. Avoid checking every category as a shortcut.</Step>
              <Step number="5" title="Equipment and drivers">Update owned, term-leased, and trip-leased power units plus interstate and intrastate driver counts.</Step>
              <Step number="6" title="Mileage and year">Use the requested mileage period consistently and preserve the source used to calculate it.</Step>
              <Step number="7" title="Authorized signature">The proper company official must certify that the report is complete and correct.</Step>
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">After filing: verify the public record</h2>
            <p className="mt-5">Save the submission confirmation, a copy of the completed form or online summary, supporting documents, and any ticket number. Then check the company record through the public Motus search or <a className={sourceClass} href="https://safer.fmcsa.dot.gov/CompanySnapshot.aspx">SAFER Company Snapshot</a>. Confirm the MCS-150 date, mileage year, address, phone number, power units, driver count, and operating status.</p>
            <p className="mt-5">Do not assume a submitted ticket changed the record immediately. FMCSA&apos;s December 3 guidance warns that forms submitted through the contact center may require a minimum of eight business days for review and processing. Follow up on the existing ticket rather than creating duplicates.</p>
          </section>

          <section className="mt-12 rounded-3xl bg-slate-950 p-7 text-white sm:p-9">
            <h2 className="text-3xl font-black">Small-carrier action plan</h2>
            <ul className="mt-5 space-y-3 text-slate-200">
              <li>1. Calculate the normal month and odd/even year from the USDOT number.</li>
              <li>2. Check the last MCS-150 update date and the current public company record.</li>
              <li>3. Correct material changes now; do not rely on the temporary pause to excuse inaccurate data.</li>
              <li>4. Use the current FMCSA Registration Forms Guide to choose the Portal or ticket workflow.</li>
              <li>5. Save proof and verify the updated record after processing.</li>
            </ul>
            <p className="mt-5 text-slate-200">Also review the related <Link className="font-bold text-orange-400 underline" href="/blog/2027-ucr-registration-fees-guide">2027 UCR registration guide</Link> and <Link className="font-bold text-orange-400 underline" href="/blog/fmcsa-new-entrant-safety-audit-checklist">new entrant safety audit checklist</Link>.</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Official sources</h2>
            <ul className="mt-5 list-disc space-y-3 pl-6">
              <li><a className={sourceClass} href="https://www.fmcsa.dot.gov/registration/temporary-suspension-biennial-update-requirement">FMCSA — Temporary Suspension of the Biennial Update Requirement, updated September 10, 2026</a></li>
              <li><a className={sourceClass} href="https://www.fmcsa.dot.gov/registration/registration-forms">FMCSA Registration Forms Guide, updated December 3, 2026</a></li>
              <li><a className={sourceClass} href="https://www.fmcsa.dot.gov/faq/when-am-i-required-file-biennial-update">FMCSA — When am I required to file a biennial update?</a></li>
              <li><a className={sourceClass} href="https://www.fmcsa.dot.gov/faq/entity-required-file-biennial-update-if-there-no-change-its-information">FMCSA — Filing when no information changed</a></li>
              <li><a className={sourceClass} href="https://www.fmcsa.dot.gov/registration/form-mcs-150-and-instructions-motor-carrier-identification-report">FMCSA — Form MCS-150 and instructions</a></li>
            </ul>
          </section>

          <aside className="mt-12 border-t border-slate-200 pt-8 text-base text-slate-600">ONENESS TRANSPORT LLC provides this article for general educational purposes. Registration systems, temporary relief, deadlines, and agency instructions may change. Confirm the current requirements directly with FMCSA. For dry-van dispatch, call <a className={sourceClass} href="tel:+15123633649">512-363-3649</a> or email <a className={sourceClass} href="mailto:dispatch@onenesstransport.com">dispatch@onenesstransport.com</a>.</aside>
        </div>
      </article>
    </main>
  );
}

function MonthRow({ digits, months }: { digits: string; months: string }) {
  return <tr className="border-b border-slate-200"><th scope="row" className="p-4 font-bold text-slate-950">{digits}</th><td className="p-4">{months}</td><td className="p-4">Last day of the assigned month</td></tr>;
}

function Step({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <li className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-600 font-black text-white">{number}</span><div><h3 className="font-black text-slate-950">{title}</h3><p className="mt-1">{children}</p></div></li>;
}
