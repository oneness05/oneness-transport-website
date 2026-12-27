import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatPublicationDate, newestArticles } from "@/lib/blog-articles";

export const metadata: Metadata = {
  title: "Trucking News, Freight Resources & Dry Van Insights",
  description:
    "Trucking regulation news and practical dry van transportation resources for drivers, carriers, freight brokers, and shippers.",
  alternates: {
    canonical: "https://www.onenesstransport.com/blog",
  },
  openGraph: {
    type: "website",
    url: "https://www.onenesstransport.com/blog",
    siteName: "Oneness Transport",
    title: "Trucking News, Freight Resources & Dry Van Insights",
    description: "Practical trucking compliance, owner-operator business, and dry van shipping resources from Oneness Transport.",
    images: [{ url: "/images/texas-dry-van-carrier.webp", alt: "Navy tractor and dry van trailer serving Texas freight" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trucking News, Freight Resources & Dry Van Insights",
    description: "Practical resources for drivers, carriers, brokers, and shippers.",
    images: ["/images/texas-dry-van-carrier.webp"],
  },
};

export default function BlogPage() {
  return (
    <main>
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Freight Resources
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black tracking-tight">
            Trucking news and freight insights
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Clear reporting on trucking regulations plus practical resources for
            drivers, carriers, brokers, and shippers.
          </p>
          <Link href="/tools" className="mt-7 inline-flex rounded-lg border border-orange-400 px-5 py-3 font-bold text-orange-300 hover:bg-orange-500 hover:text-slate-950">
            Free trucking tools &amp; calculators
          </Link>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8">
          <section aria-labelledby="shipper-resources" className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 id="shipper-resources" className="text-xl font-bold text-slate-950">Shipping freight in Texas?</h2>
            <p className="mt-2 leading-7 text-slate-600">
              Explore our dry van services and practical guides for planning your next shipment.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-orange-700">
              <li><Link href="/services" className="underline underline-offset-4 hover:text-orange-800">Dry van freight services</Link></li>
              <li><Link href="/blog/dry-van-shipping-checklist-texas-shippers" className="underline underline-offset-4 hover:text-orange-800">Texas shipper checklist</Link></li>
              <li><Link href="/broker-setup" className="underline underline-offset-4 hover:text-orange-800">Broker setup and documents</Link></li>
            </ul>
          </section>
          {newestArticles().map((article, index) => (
            <article key={article.href} className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.95fr_1.05fr]">
              <Link href={article.href} className="relative block min-h-80 overflow-hidden" aria-label={`Read ${article.title}`}>
                <Image src={article.image} alt={article.alt} fill priority={index === 0} sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.02] motion-reduce:transition-none" />
              </Link>
              <div className="p-8 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">{article.category}</span>
                  <time dateTime={article.publishedDate}>{formatPublicationDate(article.publishedDate)}</time>
                  <span aria-hidden="true">&middot;</span><span>{article.readTime}</span>
                </div>
                <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950"><Link href={article.href} className="transition hover:text-orange-700">{article.title}</Link></h2>
                <p className="mt-5 leading-8 text-slate-600">{article.description}</p>
                <Link aria-label={`Read the full article: ${article.title}`} href={article.href} className="mt-7 inline-flex items-center font-bold text-orange-700 hover:text-orange-800">Read the full article <span className="ml-2" aria-hidden="true">&rarr;</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
