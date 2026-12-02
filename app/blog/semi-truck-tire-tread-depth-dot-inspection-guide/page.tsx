import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "Semi-Truck Tire Tread Depth: DOT Limits and Inspection Guide";
const description =
  "Learn the federal semi-truck tire tread-depth limits, how to measure steer, drive, and trailer tires, and how to build a practical pre-trip tire inspection routine.";
const articleUrl =
  "https://www.onenesstransport.com/blog/semi-truck-tire-tread-depth-dot-inspection-guide";
const image =
  "https://www.onenesstransport.com/images/semi-truck-tire-tread-depth-guide.webp";
const published = "2026-12-02T15:00:00-06:00";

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
        alt: "Technician measuring the tread depth of a semi-truck tire beside a dry van",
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

const tireChecklist = [
  "Measure every steer tire in several major grooves and at several points around the circumference.",
  "Check drive and trailer tires the same way, including the hard-to-see inner duals.",
  "Inspect tread and sidewalls for exposed ply or belt material, cuts, bulges, cracks, and separation.",
  "Listen for air leaks and investigate any tire that loses pressure between checks.",
  "Check cold inflation pressure against the vehicle, tire, and load guidance for that application.",
  "Confirm dual tires are not touching and that nothing is trapped between them.",
  "Look for irregular wear and address its mechanical cause before a replacement tire is damaged.",
  "Record the lowest reading, the tire position, and the repair or replacement decision.",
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

export default function SemiTruckTireTreadDepthGuide() {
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
              Truck Tires &amp; Equipment Compliance
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 text-xl leading-9 text-slate-300">
              Measure steer, drive, and trailer tires correctly, recognize defects,
              and replace tires before a legal minimum becomes a roadside problem.
            </p>
            <p className="mt-6 text-sm text-slate-300">
              By ONENESS TRANSPORT LLC ·{" "}
              <time dateTime="2026-12-02">December 2, 2026</time> · 11 min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pt-10">
          <Image
            src="/images/semi-truck-tire-tread-depth-guide.webp"
            alt="Technician using a tread-depth gauge on a semi-truck tire beside a dark blue tractor and white dry van"
            width={1400}
            height={788}
            priority
            sizes="(min-width: 1024px) 984px, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>

        <div className="mx-auto max-w-4xl px-5 py-14 text-lg leading-8 text-slate-700">
          <p className="text-xl leading-9">
            A tire can look serviceable from a few feet away and still be below the
            federal tread-depth limit in one groove or at one spot around the casing.
            That is why an owner-operator needs a gauge, a consistent inspection
            pattern, and a replacement threshold that leaves room before the legal
            minimum.
          </p>
          <p className="mt-5">
            This guide turns the current federal tire rules into a practical truck
            and dry-van inspection routine. The regulations and official safety
            guidance were reviewed on December 2, 2026. This is general information,
            not legal, mechanical, or tire-manufacturer advice. Always follow the
            vehicle, tire, and wheel manufacturers&apos; specifications for your exact
            equipment and load.
          </p>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Federal semi-truck tire tread-depth limits
            </h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-base">
                <thead>
                  <tr className="bg-slate-950 text-white">
                    <th className="p-4">Tire position</th>
                    <th className="p-4">Federal minimum</th>
                    <th className="p-4">Where to measure</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="p-4 font-bold text-slate-950">Front wheels of a truck or truck tractor</td>
                    <td className="p-4">At least 4/32 inch</td>
                    <td className="p-4">At any point in a major tread groove, excluding tie bars, humps, and fillets</td>
                  </tr>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="p-4 font-bold text-slate-950">Drive, trailer, and other covered positions</td>
                    <td className="p-4">At least 2/32 inch</td>
                    <td className="p-4">In a major tread groove, excluding tie bars, humps, and fillets</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-5">
              These limits come from{" "}
              <a className="font-bold text-orange-600 hover:text-orange-700" href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-G/section-393.75" target="_blank" rel="noreferrer">
                49 CFR §393.75
              </a>
              . The rule says “at any point,” so an average across the tire does not
              rescue a low spot. One compliant groove also does not excuse another
              major groove that falls below the applicable minimum.
            </p>
            <p className="mt-5">
              Treat 4/32 and 2/32 as legal floors, not ideal replacement targets.
              Waiting until a tire is exactly at the minimum leaves no margin for the
              next trip, irregular wear, measurement variation, or road damage. A
              carrier should set an internal replacement trigger with its tire
              professional based on duty cycle, weather, routes, and manufacturer
              guidance.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              How to measure tread depth correctly
            </h2>
            <ol className="mt-6 list-decimal space-y-4 pl-6">
              <li className="pl-2">
                <strong className="text-slate-950">Park and secure the combination.</strong>{" "}
                Use a level, safe area, set the brakes, and make sure you can inspect
                both sides without entering moving traffic.
              </li>
              <li className="pl-2">
                <strong className="text-slate-950">Use a tread-depth gauge marked in 32nds.</strong>{" "}
                Place its base flat against the tread and extend the probe to the
                bottom of a major groove. Do not measure on a wear bar, tie bar, hump,
                or fillet.
              </li>
              <li className="pl-2">
                <strong className="text-slate-950">Sample across the tread.</strong>{" "}
                Measure several major grooves from the inside shoulder to the outside
                shoulder. A single center reading can miss edge wear.
              </li>
              <li className="pl-2">
                <strong className="text-slate-950">Check around the circumference.</strong>{" "}
                Move the truck if needed to expose the contact patch, then repeat at
                several points. Flat spotting, cupping, and localized wear can create
                a failure that one visible section hides.
              </li>
              <li className="pl-2">
                <strong className="text-slate-950">Record the lowest valid reading.</strong>{" "}
                Note the tire position and date. The lowest measurement is the one
                that matters for a go, repair, monitor, or replace decision.
              </li>
            </ol>
            <p className="mt-5">
              A coin test is a rough consumer shortcut. A calibrated tread-depth
              gauge gives a small carrier a repeatable number and a usable maintenance
              record. Keep it with the pressure gauge and replace or verify it if the
              base or probe becomes damaged.
            </p>
          </section>

          <section className="mt-12 rounded-3xl border border-orange-200 bg-orange-50 p-7">
            <h2 className="text-3xl font-black text-slate-950">
              Eight-point pre-trip tire checklist
            </h2>
            <ul className="mt-6 space-y-4">
              {tireChecklist.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-1 font-black text-orange-600">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Tread depth is only one part of the federal rule
            </h2>
            <p className="mt-5">
              Section 393.75 also prohibits operating on a tire with exposed body ply
              or belt material, tread or sidewall separation, a flat condition or
              audible leak, or a cut that exposes ply or belt material. A tire can
              therefore have plenty of tread and still be unfit for service. Bulges,
              fresh impact damage, objects in the casing, and recurring pressure loss
              deserve immediate professional evaluation.
            </p>
            <p className="mt-5">
              Tire load matters too. Federal rules prohibit loading a tire above the
              capacity marked on its sidewall, subject to a narrow permit exception.
              Compare actual axle weights with tire and axle ratings, especially
              after a heavy pickup. Our{" "}
              <Link className="font-bold text-orange-600 hover:text-orange-700" href="/blog/truck-axle-weight-limits-load-distribution-guide">
                truck axle-weight and load-distribution guide
              </Link>{" "}
              explains how a scale ticket fits into that check.
            </p>
            <p className="mt-5">
              Drivers must be satisfied that the vehicle is in safe operating
              condition before driving under{" "}
              <a className="font-bold text-orange-600 hover:text-orange-700" href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/section-396.13" target="_blank" rel="noreferrer">
                49 CFR §396.13
              </a>
              . A quick walk-around does not replace a hands-on look at the inner
              sidewalls, inner duals, and the portions of tread resting on the ground.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              What uneven wear can tell an owner-operator
            </h2>
            <p className="mt-5">
              Wear patterns are clues, not a diagnosis. Excess wear in the center may
              point toward an inflation or application issue. Wear on both shoulders
              may accompany underinflation or overloading. One-sided wear can suggest
              alignment, axle, or suspension problems, while cupping may involve
              balance, shocks, bearings, or other mechanical causes. A qualified tire
              or alignment shop should confirm the cause.
            </p>
            <p className="mt-5">
              Replacing the tire without correcting the cause often damages the next
              tire the same way. Record the position, pressure, tread readings, and
              photos before service. That history helps a shop see whether the issue
              follows a wheel position, axle, trailer, route, or maintenance event.
              It also improves the broader system described in our{" "}
              <Link className="font-bold text-orange-600 hover:text-orange-700" href="/blog/owner-operator-preventive-maintenance-checklist-2026">
                owner-operator preventive maintenance checklist
              </Link>
              .
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Inflation pressure, duals, and heat
            </h2>
            <p className="mt-5">
              There is no single correct PSI for every tractor-trailer tire. Use the
              specifications for the vehicle, tire size, wheel, axle load, and tire
              manufacturer&apos;s load-and-inflation guidance. Check pressure when tires
              are cold whenever possible and use a gauge suitable for commercial
              tire pressures. Do not bleed a warm tire merely because its pressure
              rose during normal operation.
            </p>
            <p className="mt-5">
              On dual assemblies, compare matched tires and inspect the space between
              them. A low inner dual can be difficult to see, yet it shifts load and
              creates heat. Mismatched diameter, insufficient spacing, a trapped
              object, or one tire carrying more of the load calls for correction—not
              just another visual check at the next fuel stop.
            </p>
            <p className="mt-5">
              NHTSA&apos;s{" "}
              <a className="font-bold text-orange-600 hover:text-orange-700" href="https://www.nhtsa.gov/vehicle-safety/tires" target="_blank" rel="noreferrer">
                TireWise safety guidance
              </a>{" "}
              recommends regular pressure, tread, damage, balance, and alignment
              attention. Commercial equipment has different applications than a
              passenger vehicle, but the underlying lesson is useful: pressure and
              physical condition must be checked with tools, not estimated by sight.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Retreads, regrooved tires, age, and recalls
            </h2>
            <p className="mt-5">
              A common oversimplification says federal law bans every retread from a
              truck&apos;s steer axle. Section 393.75 specifically bans regrooved,
              recapped, or retreaded front tires on buses. For trucks and truck
              tractors, it specifically prohibits certain high-capacity regrooved
              tires on the front wheels. The application, casing, markings, and other
              standards still matter, so confirm suitability with a qualified tire
              professional rather than relying on a slogan.
            </p>
            <p className="mt-5">
              Tread depth also does not reveal tire age or recall status. The DOT Tire
              Identification Number on the sidewall identifies the tire; the last
              four digits show the manufacturing week and year. Review the tire
              maker&apos;s service-life guidance and check NHTSA&apos;s{" "}
              <a className="font-bold text-orange-600 hover:text-orange-700" href="https://www.nhtsa.gov/recalls" target="_blank" rel="noreferrer">
                recall search
              </a>{" "}
              for tires and other equipment. Do not assume that usable tread means an
              old, damaged, or recalled tire should remain in service.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-black text-slate-950">
              Build replacement margin into the maintenance budget
            </h2>
            <p className="mt-5">
              Measure on a schedule and trend the readings. If a tire loses 2/32 over
              a known number of miles, the carrier can estimate when it will reach the
              company&apos;s replacement trigger and arrange service near a trusted shop.
              The estimate should be updated because season, axle position, load,
              route surface, pressure, and alignment can change wear rate.
            </p>
            <p className="mt-5">
              Planned replacement is usually easier to price and schedule than a
              roadside tire call. Keep tire purchases, inspections, repairs, pressure
              checks, rotation or position changes, alignments, and disposal records
              together. Photos and position-based readings can also show whether a
              maintenance correction actually fixed the pattern.
            </p>
            <p className="mt-5">
              Roadside data repeatedly show that tires remain an important inspection
              issue. Use the vehicle checks in our{" "}
              <Link className="font-bold text-orange-600 hover:text-orange-700" href="/blog/cvsa-international-roadcheck-results-2026">
                CVSA Roadcheck results guide
              </Link>{" "}
              as a second review before a demanding trip.
            </p>
          </section>

          <section className="mt-12 rounded-3xl bg-slate-950 p-8 text-white">
            <h2 className="text-3xl font-black">
              The practical rule: measure, record, and act early
            </h2>
            <p className="mt-5 text-slate-300">
              Check more than the easiest visible groove. Use the applicable 4/32 or
              2/32 federal minimum, inspect for every other prohibited condition, and
              set a carrier replacement threshold that creates working margin. When a
              reading or defect is questionable, park the equipment and have a
              qualified tire professional make the service decision.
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
              <li><a className="font-bold text-orange-600 hover:text-orange-700" href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-G/section-393.75" target="_blank" rel="noreferrer">49 CFR §393.75 — Tires</a></li>
              <li><a className="font-bold text-orange-600 hover:text-orange-700" href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/section-396.13" target="_blank" rel="noreferrer">49 CFR §396.13 — Driver inspection</a></li>
              <li><a className="font-bold text-orange-600 hover:text-orange-700" href="https://www.nhtsa.gov/vehicle-safety/tires" target="_blank" rel="noreferrer">NHTSA TireWise — Tire safety and maintenance</a></li>
              <li><a className="font-bold text-orange-600 hover:text-orange-700" href="https://www.nhtsa.gov/recalls" target="_blank" rel="noreferrer">NHTSA — Vehicle and equipment recall search</a></li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
