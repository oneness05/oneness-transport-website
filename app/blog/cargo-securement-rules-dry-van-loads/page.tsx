import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "DOT Cargo Securement Rules for Dry Van Loads: Driver Checklist";
const description =
  "Understand federal cargo securement rules for dry vans, including driver inspections, sealed loads, load bars, dunnage, tiedown limits, and en-route checks.";
const articleUrl =
  "https://www.onenesstransport.com/blog/cargo-securement-rules-dry-van-loads";
const image =
  "https://www.onenesstransport.com/images/cargo-securement-rules-dry-van-loads.webp";
const published = "2026-12-14T15:00:00-06:00";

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
        alt: "Driver checking palletized freight secured inside a white dry van with load bars, a web strap, and dunnage bags",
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

export default function CargoSecurementDryVanGuide() {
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
              Dry Van Safety &amp; Cargo Compliance
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{title}</h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">
              Secure enclosed freight correctly, understand the sealed-load exception,
              and make every required en-route inspection on time.
            </p>
            <p className="mt-6 text-sm text-slate-300">
              By ONENESS TRANSPORT LLC · <time dateTime="2026-12-14">December 14, 2026</time> · 12 min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image
            src="/images/cargo-securement-rules-dry-van-loads.webp"
            alt="Driver inspecting palletized freight secured with load bars, a web strap, corner protection, and dunnage bags inside a white dry van"
            width={1400}
            height={788}
            priority
            sizes="(min-width: 1024px) 984px, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
          <p className="text-xl leading-9">
            A dry van&apos;s walls and doors do not automatically make every load secure.
            Pallets can walk, cartons can collapse, drums can roll, and a concentrated load
            can change how the tractor-trailer handles. Federal cargo rules apply inside
            enclosed trailers, and the driver and carrier remain responsible for compliance
            even when a shipper loaded the freight.
          </p>
          <p className="mt-5">
            This guide covers interstate dry-van operations under the federal rules current
            on December 14, 2026. It is general safety and compliance information, not legal
            advice or a load-specific engineering plan. Commodity-specific rules, hazardous-
            materials requirements, state law, shipper instructions, and equipment ratings
            may impose additional duties.
          </p>

          <section className="mt-12 rounded-3xl border border-orange-200 bg-orange-50 p-6 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">The five rules to remember</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              <Rule number="1" title="Enclosed freight is covered">Cargo inside a dry van must be contained, immobilized, or secured against unsafe movement.</Rule>
              <Rule number="2" title="Check before moving">The driver must be satisfied that cargo distribution, securement, doors, and operating equipment are safe.</Rule>
              <Rule number="3" title="Stop within 50 miles">When inspection is practicable, inspect the cargo and securement devices within the first 50 miles.</Rule>
              <Rule number="4" title="Recheck during the trip">Reinspect after a duty-status change, three hours, or 150 miles, whichever happens first.</Rule>
              <Rule number="5" title="Use sound equipment">Damaged straps, weak anchor points, defective load bars, and compromised dunnage cannot be trusted as securement.</Rule>
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Do cargo securement rules apply inside a dry van?</h2>
            <p className="mt-5">
              Yes. <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.100">49 CFR §393.100</a> applies
              the cargo securement standards to trucks, truck tractors, semitrailers, and full
              trailers. A vehicle carrying cargo on a public road must prevent cargo from leaking,
              spilling, blowing, or falling. It must also prevent shifting that adversely affects
              the vehicle&apos;s stability or maneuverability.
            </p>
            <p className="mt-5">
              FMCSA specifically confirms that enclosed cargo areas are covered. A dry van may use
              strong trailer structures, close placement, blocking, bracing, dunnage, dunnage bags,
              shoring bars, tiedowns, or a combination. The method must actually immobilize the
              freight under transportation forces; merely closing the doors is not a universal plan.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Who is responsible when the shipper loads the trailer?</h2>
            <p className="mt-5">
              FMCSA guidance says the motor carrier and driver are responsible for ensuring that
              cargo aboard the vehicle is properly loaded and secured. The driver does not have to
              personally place every pallet, strap, or load bar, but must understand securement
              methods and may have to require adjustments before departure or during the trip.
            </p>
            <p className="mt-5">
              Before accepting the load, compare the bill of lading and rate confirmation with what
              is visible, confirm the gross and axle weights, inspect pallet condition, look for open
              gaps, check that rolling articles cannot move, and verify the securement equipment is
              compatible with the trailer&apos;s anchor system. Photograph the final arrangement when
              the facility permits it. A clean seal proves that the doors stayed closed; it does not
              prove that the freight was properly secured at origin.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">What counts as adequate dry-van securement?</h2>
            <p className="mt-5">
              Under <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.106">49 CFR §393.106</a>,
              cargo must be firmly immobilized or secured by adequate vehicle structures, dunnage,
              dunnage bags, shoring bars, tiedowns, or a combination. The correct solution depends
              on cargo weight, dimensions, packaging, center of gravity, friction, void space, and
              the strength of every component used.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-base">
                <thead><tr className="bg-slate-950 text-white"><th className="p-4">Method</th><th className="p-4">Useful for</th><th className="p-4">What to verify</th></tr></thead>
                <tbody>
                  <Row method="Tight loading or blocking" use="Stable palletized freight placed against adequate structures" verify="No movement path; walls, bulkheads, and blocking are strong and undamaged" />
                  <Row method="Dunnage or dunnage bags" use="Filling voids between compatible freight and trailer structures" verify="Correct size and pressure; no sharp edges, leaks, or unsupported gaps" />
                  <Row method="Load or shoring bars" use="Restraining suitable freight against fore-aft movement" verify="Rated for the application; secure engagement; sound tracks, ends, and trailer walls" />
                  <Row method="Web straps or other tiedowns" use="Direct or indirect restraint when anchor points are available" verify="Adequate working load limit; no cuts, knots, damaged hardware, or unprotected sharp edges" />
                  <Row method="Chocks, wedges, or cradles" use="Drums, reels, cylinders, or other articles likely to roll" verify="Cannot loosen or become unintentionally unfastened in transit" />
                </tbody>
              </table>
            </div>
            <p className="mt-5">
              Do not assume that a cargo bar, E-track fitting, strap, trailer wall, or rear door has
              a particular capacity. Use manufacturer ratings and the lowest-rated component in the
              system. <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.104">Section 393.104</a> requires
              securement components, floors, walls, anchor points, blocking, and bracing materials to
              be in proper working order without damage that compromises performance.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Working load limits and minimum tiedowns</h2>
            <p className="mt-5">
              When tiedowns secure an article or group of articles against movement, their aggregate
              working load limit must be at least one-half the weight of the cargo being restrained.
              The calculation depends on how each tiedown connects to the vehicle and cargo. The
              working load limit of a tiedown is controlled by its weakest component or attachment.
            </p>
            <p className="mt-5">
              For an article not blocked or positioned to prevent forward movement, <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.110">49 CFR §393.110</a> generally
              requires one tiedown for an article 5 feet or shorter and 1,100 pounds or lighter; two
              for an article 5 feet or shorter and over 1,100 pounds, or longer than 5 feet but no
              longer than 10 feet; and two for the first 10 feet plus one additional tiedown for each
              additional 10 feet or fraction when the article is longer than 10 feet. The tiedown
              count and aggregate working load limit are separate tests—both must pass.
            </p>
            <p className="mt-5">
              These formulas do not mean every dry-van pallet needs the same number of straps.
              Adequate containment, tight loading, blocking, bracing, or dunnage may be the governing
              system. Use the method that fits the cargo and satisfies both the general performance
              rule and any applicable commodity-specific section.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">The required inspection schedule</h2>
            <p className="mt-5">
              <a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-392/subpart-A/section-392.9">49 CFR §392.9</a> places the
              inspection duty on the driver of a truck or truck tractor when the cargo can be
              inspected. Build these checkpoints into the trip plan:
            </p>
            <ol className="mt-6 space-y-4">
              <Step number="1" title="Before driving">Confirm proper distribution and securement; secure doors, spare tire, and other operating equipment; and ensure cargo does not interfere with the driver or emergency access.</Step>
              <Step number="2" title="Within the first 50 miles">Inspect the cargo and its securement devices. Tighten, replace, or add devices as necessary.</Step>
              <Step number="3" title="After a duty-status change">Reexamine the cargo and devices when the driver changes duty status.</Step>
              <Step number="4" title="At three hours or 150 miles">Reinspect when either limit is reached, whichever occurs first, and repeat through the trip.</Step>
            </ol>
            <p className="mt-5">
              Choose a safe, legal place for the 50-mile check before leaving the shipper. Look for
              leaning stacks, collapsed packaging, shifted pallets, loose bars, deflated dunnage,
              strap slack, damaged tracks, and pressure against the doors. If opening the doors could
              release shifted freight, stop and arrange a controlled inspection rather than standing
              in the fall zone.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">How does the sealed-load exception work?</h2>
            <p className="mt-5">
              The en-route inspection requirements in §392.9(b) do not apply when a driver has been
              ordered not to open a sealed commercial motor vehicle or when the loading makes cargo
              inspection impracticable. That is limited relief from opening and examining the cargo;
              it does not erase the general requirement that the vehicle be safely loaded and secured.
            </p>
            <p className="mt-5">
              Record the seal number, who applied it, any instruction not to break it, and visible
              exterior conditions. Inspect door hardware, hinges, latches, seal integrity, tires,
              suspension posture, and signs of load movement or unusual lean. If vehicle handling,
              noise, bulging panels, damaged doors, or weight information suggests a safety problem,
              contact dispatch and the shipper before continuing.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">Check for commodity-specific rules</h2>
            <p className="mt-5">
              Some dry-van freight can trigger additional rules in §§393.116–393.136. Examples include
              paper rolls, metal coils, dressed lumber and similar building products, intermodal
              containers, vehicles, heavy equipment, and certain large objects. Commodity-specific
              requirements take precedence when they add detail to the general rules. Do not treat a
              boxed trailer as an exemption from the cargo&apos;s specific securement method.
            </p>
          </section>

          <section className="mt-12 rounded-3xl bg-slate-950 p-7 text-white sm:p-10">
            <h2 className="text-3xl font-black">Dry-van departure checklist</h2>
            <ul className="mt-6 grid gap-3 text-slate-200 sm:grid-cols-2">
              <Check>Match freight, weight, and handling notes to the shipping documents.</Check>
              <Check>Check pallet, packaging, floor, wall, track, and anchor condition.</Check>
              <Check>Remove unsafe voids with rated blocking, bracing, or dunnage.</Check>
              <Check>Restrain rolling, tall, top-heavy, or concentrated cargo correctly.</Check>
              <Check>Inspect straps, bars, fittings, and edge protection before use.</Check>
              <Check>Close and secure both doors; record the seal when applicable.</Check>
              <Check>Plan the first safe inspection stop within 50 miles.</Check>
              <Check>Document adjustments and notify dispatch about unresolved defects.</Check>
            </ul>
            <p className="mt-6 text-slate-300">
              Pair this checklist with our <Link className="font-bold text-orange-400 underline underline-offset-4" href="/blog/truck-axle-weight-limits-load-distribution-guide">axle-weight and load-distribution guide</Link> and <Link className="font-bold text-orange-400 underline underline-offset-4" href="/blog/dvir-requirements-owner-operators">DVIR requirements guide</Link>.
            </p>
            <p className="mt-5 text-slate-300">
              For dry-van shipment support, call ONENESS TRANSPORT LLC dispatch at <a className="font-bold text-orange-400" href="tel:+15123633649">512-363-3649</a> or email <a className="font-bold text-orange-400" href="mailto:dispatch@onenesstransport.com">dispatch@onenesstransport.com</a>.
            </p>
          </section>

          <section className="mt-12 border-t border-slate-200 pt-8 text-base leading-7 text-slate-600">
            <h2 className="text-xl font-black text-slate-950">Primary sources</h2>
            <ul className="mt-4 space-y-2">
              <li><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-392/subpart-A/section-392.9">49 CFR §392.9 — Cargo and securement inspections</a></li>
              <li><a className={sourceClass} href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I">49 CFR Part 393, Subpart I — Protection against shifting and falling cargo</a></li>
              <li><a className={sourceClass} href="https://www.fmcsa.dot.gov/regulations/cargo-securement/cargo-securement-rules">FMCSA — Cargo Securement Rules</a></li>
              <li><a className={sourceClass} href="https://www.fmcsa.dot.gov/safety/do-rules-protection-against-shifting-or-falling-cargo-apply-cmvs-enclosed-cargo-areas">FMCSA guidance — Enclosed cargo areas</a></li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}

function Rule({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <li className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 font-black text-orange-700">{number}</span><h3 className="font-black text-slate-950">{title}</h3></div><p className="mt-3 text-base leading-7">{children}</p></li>;
}

function Row({ method, use, verify }: { method: string; use: string; verify: string }) {
  return <tr className="border-b border-slate-200 align-top"><th className="p-4 font-black text-slate-950">{method}</th><td className="p-4">{use}</td><td className="p-4">{verify}</td></tr>;
}

function Step({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <li className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-black text-orange-700">{number}</span><div><h3 className="font-black text-slate-950">{title}</h3><p className="mt-2">{children}</p></div></li>;
}

function Check({ children }: { children: React.ReactNode }) {
  return <li className="flex gap-3"><span className="font-black text-orange-400">✓</span><span>{children}</span></li>;
}
