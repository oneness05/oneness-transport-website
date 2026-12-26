import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dry Van Trucking Services in Texas",
  description:
    "53-foot dry van full truckload, regional freight and dedicated transportation from an Austin-based interstate motor carrier.",
  alternates: {
    canonical: "https://www.onenesstransport.com/services",
  },
  openGraph: {
    type: "website",
    url: "https://www.onenesstransport.com/services",
    siteName: "Oneness Transport",
    title: "Dry Van Trucking Services in Texas | Oneness Transport",
    description: "Austin-based 53-foot dry van full truckload transportation for brokers and shippers. Contact dispatch for lane availability.",
    images: [{ url: "/images/texas-dry-van-carrier.webp", alt: "Oneness Transport dry van truck serving Texas freight lanes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dry Van Trucking Services in Texas | Oneness Transport",
    description: "Full truckload dry van service from an Austin-based carrier. Request lane availability.",
    images: ["/images/texas-dry-van-carrier.webp"],
  },
};

const services = [
  {
    title: "Dry Van Full Truckload",
    text: "Dedicated 53-foot dry van capacity for general freight requiring secure, enclosed transportation.",
  },
  {
    title: "Regional Freight",
    text: "Flexible service throughout Texas and surrounding markets with a focus on reliable transit and communication.",
  },
  {
    title: "Broker Freight Support",
    text: "Professional carrier support with timely updates, document availability, and responsive dispatch communication.",
  },
  {
    title: "Dedicated Transportation",
    text: "Consistent capacity solutions for recurring lanes and ongoing shipper or broker relationships.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Services
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black">
            Dry van trucking services in Austin, Texas
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            ONENESS TRANSPORT LLC provides 53-foot dry van full truckload
            transportation for brokers and shippers. Based in Austin, we handle
            Texas and interstate freight inquiries with responsive dispatch.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-lg bg-orange-500 px-6 py-3.5 font-bold text-slate-950 hover:bg-orange-400">
              Request a freight quote
            </Link>
            <Link href="/broker-setup" className="rounded-lg border border-slate-600 px-6 py-3.5 font-bold text-white hover:border-orange-400 hover:text-orange-400">
              Broker setup
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="text-3xl" aria-hidden="true">
                &#128666;
              </div>
              <h2 className="mt-5 text-2xl font-black text-slate-950">
                {service.title}
              </h2>
              <p className="mt-4 leading-8 text-slate-600">{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 px-5 py-16">
        <div className="mx-auto max-w-7xl rounded-3xl bg-slate-950 p-9 text-white">
          <h2 className="text-3xl font-black">Equipment profile</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            <Profile label="Truck" value="2023 Kenworth T680" />
            <Profile label="Trailer" value="53-foot Dry Van" />
            <Profile label="Primary Service" value="Full Truckload" />
          </div>
        </div>
      </section>
      <section id="service-area" className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-700">Service area</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950">Texas regional and interstate freight</h2>
            <p className="mt-5 leading-8 text-slate-600">
              Our home base is Austin, Texas. Contact dispatch about dry van freight
              originating in or delivering to Central Texas, Dallas–Fort Worth,
              Houston, San Antonio, or other interstate markets. Lane availability
              depends on equipment location, load details, delivery timing, and scheduling.
            </p>
            <h3 className="mt-8 text-xl font-bold text-slate-950">What fits a dry van?</h3>
            <p className="mt-3 leading-8 text-slate-600">
              Enclosed dry vans are suited to qualifying non-temperature-controlled
              freight such as palletized merchandise, packaged goods, and general
              commodities. Confirm dimensions, weight, and any handling or special
              requirements with dispatch before booking.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
            <h2 className="text-2xl font-black text-slate-950">What to include in your freight inquiry</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-slate-700">
              <li>Pickup and delivery city, state, and ZIP code</li>
              <li>Commodity, pallet count, dimensions, and total weight</li>
              <li>Pickup and delivery appointments and facility hours</li>
              <li>Loading method, special instructions, and equipment requirements</li>
              <li>Requested rate or quote details and contact information</li>
            </ul>
            <p className="mt-6 leading-7 text-slate-600">For more preparation tips, see our{" "}
              <Link href="/blog/dry-van-shipping-checklist-texas-shippers" className="font-bold text-orange-700 underline underline-offset-4 hover:text-orange-800">Texas dry van shipping checklist</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black text-slate-950">Frequently asked freight questions</h2>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-7">
              <h3 className="text-xl font-bold text-slate-950">How do I request dry van capacity?</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Send your shipment details to dispatch or call 512-363-3649. We can review the lane, timing, load requirements, and availability before confirming a rate.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-7">
              <h3 className="text-xl font-bold text-slate-950">Where can brokers find carrier credentials?</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Visit our <Link href="/broker-setup" className="font-bold text-orange-700 underline underline-offset-4 hover:text-orange-800">broker setup page</Link> for carrier information and document request details.
                Review our <Link href="/blog/how-to-choose-dry-van-carrier-texas" className="font-bold text-orange-700 underline underline-offset-4 hover:text-orange-800">carrier selection guide</Link> for more information.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black">Discuss your next dry van shipment</h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-300">
            Contact ONENESS TRANSPORT LLC for a lane-specific availability and rate inquiry.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-lg bg-orange-500 px-6 py-3.5 font-bold text-slate-950 hover:bg-orange-400">Request a freight quote</Link>
            <a href="tel:+15123633649" className="rounded-lg border border-slate-600 px-6 py-3.5 font-bold text-white hover:border-orange-400 hover:text-orange-400">Call 512-363-3649</a>
          </div>
        </div>
      </section>
    </main>
  );
}

function Profile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-700 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 font-bold">{value}</p>
    </div>
  );
}
