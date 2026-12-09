import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "FMCSA Accident Register and Post-Crash Testing Checklist";
const description =
  "Know when a trucking crash belongs on the FMCSA accident register, when DOT drug and alcohol testing is required, and what records a small carrier must keep.";
const articleUrl =
  "https://www.onenesstransport.com/blog/fmcsa-accident-register-post-crash-testing-checklist";
const image =
  "https://www.onenesstransport.com/images/fmcsa-accident-register-post-crash-testing.webp";
const published = "2026-12-09T15:00:00-06:00";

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
        alt: "Owner-operator documenting a roadside incident beside a dark blue tractor and white dry van",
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

export default function AccidentRegisterPostCrashTestingGuide() {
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
              Crash Response &amp; Carrier Compliance
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{title}</h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">
              Separate the accident-register decision from the DOT testing decision,
              protect the testing clock, and build a complete carrier file.
            </p>
            <p className="mt-6 text-sm text-slate-300">
              By ONENESS TRANSPORT LLC ·{" "}
              <time dateTime="2026-12-09">December 9, 2026</time> · 12 min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image
            src="/images/fmcsa-accident-register-post-crash-testing.webp"
            alt="Owner-operator documenting a roadside incident with forms and a stopwatch beside a dark blue tractor and white dry van"
            width={1400}
            height={788}
            priority
            sizes="(min-width: 1024px) 984px, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
          <p className="text-xl leading-9">
            A crash creates several separate obligations for a motor carrier. One event
            may belong on the FMCSA accident register but not require a DOT post-accident
            drug or alcohol test. Another may start testing deadlines immediately. The
            safest workflow is to answer each regulatory question separately and document
            the facts while they are still available.
          </p>
          <p className="mt-5">
            This guide uses the federal rules current on December 9, 2026. It is general
            compliance information, not legal advice, insurance advice, or a determination
            for a particular crash. Protect people first, follow law-enforcement directions,
            notify the insurer, and contact the carrier&apos;s drug-and-alcohol program manager
            or legal adviser when the facts are uncertain.
          </p>

          <section className="mt-12 rounded-3xl border border-orange-200 bg-orange-50 p-6 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">The two-question rule</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-black text-slate-950">1. Accident register</h3>
                <p className="mt-2 text-base leading-7">
                  Does the occurrence meet the Part 390 accident definition? If yes, add it
                  to the carrier&apos;s register and retain the required reports for three years.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-black text-slate-950">2. DOT testing</h3>
                <p className="mt-2 text-base leading-7">
                  Is the driver covered by Part 382, and does the fatality, injury, tow-away,
                  and citation combination require alcohol and controlled-substance tests?
                </p>
              </div>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">What counts as an FMCSA-recordable accident?</h2>
            <p className="mt-5">
              Under 49 CFR 390.5, an accident involves a commercial motor vehicle operating
              on a highway in interstate or intrastate commerce and results in at least one
              of three outcomes: a fatality; bodily injury followed by immediate medical
              treatment away from the scene; or disabling damage that requires a motor
              vehicle to be transported away by a tow truck or another motor vehicle.
            </p>
            <p className="mt-5">
              The definition excludes occurrences involving only boarding or leaving a
              stationary vehicle and occurrences involving only cargo loading or unloading.
              A minor bump is not automatically recordable merely because the parties exchange
              insurance information. Conversely, the vehicle that is towed does not have to be
              the carrier&apos;s truck; qualifying disabling damage to any involved motor vehicle
              can satisfy the tow-away element.
            </p>
            <p className="mt-5">
              FMCSA defines disabling damage as damage that prevents a vehicle from leaving
              in its usual manner in daylight after simple repairs. Damage that can be fixed
              temporarily at the scene without special tools or parts is excluded. Tire-only
              disablement, headlamp or taillight damage, and damage limited to turn signals,
              the horn, or windshield wipers are also specifically excluded from that
              disabling-damage definition.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">What belongs in the accident register?</h2>
            <p className="mt-5">
              Section 390.15 requires the motor carrier to keep the register for three years
              after each qualifying accident. At minimum, record the following information:
            </p>
            <ul className="mt-6 grid gap-4 rounded-2xl border border-slate-200 p-6 sm:grid-cols-2 sm:p-8">
              <Item>Date of the accident.</Item>
              <Item>Nearest city or town and the state.</Item>
              <Item>Driver&apos;s name.</Item>
              <Item>Number of injuries.</Item>
              <Item>Number of fatalities.</Item>
              <Item>Whether hazardous materials other than fuel from the vehicle&apos;s tanks were released.</Item>
            </ul>
            <p className="mt-5">
              Keep copies of accident reports required by a state, another governmental entity,
              or an insurer. A practical carrier file may also include photos, dash-camera
              preservation notes, the police incident number, tow and repair records, medical-
              treatment facts, the citation status, drug-and-alcohol testing decisions, insurer
              correspondence, and a short timeline. These extra documents help explain the
              carrier&apos;s decision; they do not replace the required register fields.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">When is DOT post-accident testing required?</h2>
            <p className="mt-5">
              The Part 382 rule applies to covered drivers performing safety-sensitive work
              with a commercial motor vehicle on a public road in commerce. Use the federal
              decision table below rather than ordering a DOT test after every incident.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-base">
                <thead>
                  <tr className="bg-slate-950 text-white">
                    <th className="p-4">Crash outcome</th>
                    <th className="p-4">Citation to CMV driver?</th>
                    <th className="p-4">DOT alcohol test</th>
                    <th className="p-4">DOT drug test</th>
                  </tr>
                </thead>
                <tbody>
                  <DecisionRow outcome="Human fatality" citation="Yes or no" alcohol="Required" drug="Required" />
                  <DecisionRow outcome="Immediate treatment away from scene" citation="Within 8 hours" alcohol="Required" drug="Depends on 32-hour citation status" />
                  <DecisionRow outcome="Immediate treatment away from scene" citation="Within 32 hours, but after hour 8" alcohol="Not triggered by that late citation" drug="Required" />
                  <DecisionRow outcome="Immediate treatment away from scene" citation="No qualifying citation" alcohol="Not federally required" drug="Not federally required" />
                  <DecisionRow outcome="Disabling damage requiring tow-away" citation="Within 8 hours" alcohol="Required" drug="Depends on 32-hour citation status" />
                  <DecisionRow outcome="Disabling damage requiring tow-away" citation="Within 32 hours, but after hour 8" alcohol="Not triggered by that late citation" drug="Required" />
                  <DecisionRow outcome="Disabling damage requiring tow-away" citation="No qualifying citation" alcohol="Not federally required" drug="Not federally required" />
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-base leading-7 text-slate-600">
              The citation must be for a moving traffic violation arising from the crash.
              Company policy, an insurer, or state law may impose other steps, but do not label
              a non-DOT test as a DOT test. Confirm the collection order and testing authority
              with the consortium/third-party administrator or program manager.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Protect the 2-, 8-, and 32-hour clocks</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Clock number="2 hours" text="If a required alcohol test is not completed, document why it was not promptly administered and continue trying." />
              <Clock number="8 hours" text="Stop attempting the required alcohol test and document the reason it was not completed." />
              <Clock number="32 hours" text="Stop attempting the required controlled-substance test and document the reason it was not completed." />
            </div>
            <p className="mt-5">
              Testing is required as soon as practicable; the outer limits are not appointment
              targets. A covered driver who is subject to testing must remain readily available,
              although necessary medical care and obtaining emergency assistance take priority.
              A driver required to take a post-accident alcohol test may not use alcohol for
              eight hours after the accident or until the test occurs, whichever comes first.
            </p>
            <p className="mt-5">
              Law-enforcement alcohol or controlled-substance results can sometimes satisfy the
              federal requirement when the government test has independent authority, follows
              the applicable standards, and the employer obtains the results. Do not assume a
              hospital screen or ordinary police interaction automatically qualifies; verify the
              test type and obtain the official result.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">First-hour carrier response checklist</h2>
            <ol className="mt-6 space-y-5 rounded-2xl border border-slate-200 p-6 sm:p-8">
              <Step number="1" title="Protect life and the scene">Call emergency services, follow law-enforcement instructions, and arrange necessary medical attention. Do not delay care to preserve a testing deadline.</Step>
              <Step number="2" title="Start one accurate timeline">Record the crash time, location, vehicles, injuries, treatment, tow status, officer information, citations, and every call or testing attempt.</Step>
              <Step number="3" title="Notify the carrier contacts">Call the insurer, safety contact, C/TPA or testing program manager, and counsel when warranted. Give factual information without guessing fault.</Step>
              <Step number="4" title="Make both federal decisions">Determine whether the event belongs on the Part 390 register and separately whether Part 382 testing is required.</Step>
              <Step number="5" title="Preserve evidence">Secure dash-camera footage, ELD data, bills of lading, dispatch messages, photos, inspection records, tow paperwork, and contact details.</Step>
              <Step number="6" title="Track citation changes">An injury or tow-away crash can produce different alcohol and drug obligations because the citation windows are different.</Step>
              <Step number="7" title="Document unsuccessful testing">Record the facilities contacted, names, times, travel barriers, and other reasons a required test could not be promptly completed.</Step>
              <Step number="8" title="Complete the carrier file">Add the event to the accident register when required and retain the governmental and insurer reports for the full three-year period.</Step>
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Common mistakes small carriers can prevent</h2>
            <ul className="mt-6 space-y-4 rounded-2xl bg-slate-100 p-6 sm:p-8">
              <Item>Assuming every police-reported crash requires a DOT test.</Item>
              <Item>Assuming no test is required because the truck driver was not at fault.</Item>
              <Item>Counting any tow as disabling damage without checking why the vehicle was transported.</Item>
              <Item>Waiting for the final crash report while the testing clock is running.</Item>
              <Item>Missing a drug-test requirement because a citation arrived after the eight-hour alcohol window but within 32 hours.</Item>
              <Item>Ordering the wrong test panel or using a collection site that cannot perform a federal DOT test.</Item>
              <Item>Failing to document why a required test was delayed or could not be completed.</Item>
              <Item>Keeping the accident register for only one year instead of three years.</Item>
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Build the procedure before the next load</h2>
            <p className="mt-5">
              Put a one-page crash card in the truck and the driver&apos;s phone. It should list
              emergency priorities, the insurer, the carrier&apos;s safety contact, the C/TPA or
              testing program manager, and the instruction to remain available for testing.
              Pre-identify 24-hour collection options, but verify availability when an event
              occurs. Provide the required post-accident instructions before the driver operates.
            </p>
            <p className="mt-5">
              Pair the procedure with a current vehicle file and inspection program. The
              <Link href="/blog/owner-operator-preventive-maintenance-checklist-2026" className={sourceClass}> owner-operator preventive maintenance checklist</Link>{" "}
              can help organize repair and inspection records, while the
              <Link href="/blog/fmcsa-clearinghouse-annual-query-guide-owner-operators" className={sourceClass}> Clearinghouse annual-query guide</Link>{" "}
              covers a different recurring drug-and-alcohol responsibility.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">A defensible file starts with facts and time</h2>
            <p className="mt-5">
              After a crash, record facts before conclusions. Decide accident-register status,
              DOT testing, insurance reporting, and evidence preservation as separate tasks.
              A simple timeline, the correct testing decision, and a complete three-year record
              give a small carrier a far stronger response than reconstructing the event during
              an audit months later.
            </p>
            <p className="mt-5">
              ONENESS TRANSPORT LLC provides dry-van transportation support for shippers and
              brokers. For capacity or dispatch coordination, call{" "}
              <a href="tel:+15123633649" className={sourceClass}>512-363-3649</a>{" "}
              or email{" "}
              <a href="mailto:dispatch@onenesstransport.com" className={sourceClass}>dispatch@onenesstransport.com</a>.
            </p>
          </section>

          <section className="mt-12 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-black text-slate-950">Official sources</h2>
            <ul className="mt-5 space-y-3 text-base leading-7">
              <li><a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390/subpart-B/section-390.15" target="_blank" rel="noreferrer" className={sourceClass}>49 CFR 390.15 — accident register and three-year retention</a></li>
              <li><a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390/subpart-A/section-390.5" target="_blank" rel="noreferrer" className={sourceClass}>49 CFR 390.5 — accident and disabling-damage definitions</a></li>
              <li><a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-382/subpart-C/section-382.303" target="_blank" rel="noreferrer" className={sourceClass}>49 CFR 382.303 — post-accident testing</a></li>
              <li><a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-382/subpart-B/section-382.209" target="_blank" rel="noreferrer" className={sourceClass}>49 CFR 382.209 — alcohol use following an accident</a></li>
              <li><a href="https://csa.fmcsa.dot.gov/safetyplanner/myfiles/SubSections.aspx?ch=21&sec=62&sub=127" target="_blank" rel="noreferrer" className={sourceClass}>FMCSA Safety Planner — accident recordkeeping</a></li>
              <li><a href="https://www.fmcsa.dot.gov/regulations/drug-alcohol-testing/what-tests-are-required-and-when-does-testing-occur" target="_blank" rel="noreferrer" className={sourceClass}>FMCSA — post-accident testing decision chart</a></li>
            </ul>
            <p className="mt-5 text-sm leading-6 text-slate-500">
              Sources reviewed December 9, 2026. Rules, state requirements, insurance
              instructions, and crash facts can differ. Verify the current regulations and
              obtain professional advice for the specific event.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}

function Item({ children }: { children: React.ReactNode }) {
  return <li className="flex gap-3"><span className="mt-1 font-black text-orange-600" aria-hidden="true">✓</span><span>{children}</span></li>;
}

function DecisionRow({ outcome, citation, alcohol, drug }: { outcome: string; citation: string; alcohol: string; drug: string }) {
  return <tr className="border-b border-slate-200 align-top"><td className="p-4 font-semibold text-slate-950">{outcome}</td><td className="p-4">{citation}</td><td className="p-4">{alcohol}</td><td className="p-4">{drug}</td></tr>;
}

function Clock({ number, text }: { number: string; text: string }) {
  return <div className="rounded-2xl bg-slate-950 p-5 text-white"><p className="text-2xl font-black text-orange-400">{number}</p><p className="mt-3 text-base leading-7 text-slate-300">{text}</p></div>;
}

function Step({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <li className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500 font-black text-slate-950">{number}</span><div><h3 className="font-black text-slate-950">{title}</h3><p className="mt-1 text-slate-600">{children}</p></div></li>;
}
