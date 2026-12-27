import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Truck } from "lucide-react";
import TruckingToolsGrid, { availableTools, truckingTools } from "@/components/TruckingToolsGrid";
import { formatPublicationDate, newestArticles } from "@/lib/blog-articles";

const siteUrl = "https://www.onenesstransport.com";
const title = "Trucking Calculators, News & Austin Dry Van Carrier";
const description = "Use free trucking calculators, explore the latest trucking news and owner-operator guides, and connect with ONENESS TRANSPORT LLC, an Austin, Texas dry van freight carrier.";
const image = "/images/texas-dry-van-carrier.webp";
const latestArticles = newestArticles().slice(0, 8);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Oneness Transport",
    url: siteUrl,
    title: title + " | Oneness Transport",
    description,
    images: [{ url: image, width: 1400, height: 788, alt: "Illustration of a navy tractor and white dry van serving Texas freight lanes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: title + " | Oneness Transport",
    description,
    images: [image],
  },
};

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "ONENESS TRANSPORT LLC",
      alternateName: "Oneness Transport",
      legalName: "ONENESS TRANSPORT LLC",
      url: siteUrl,
      logo: `${siteUrl}/logos/logo-header.png`,
      image: `${siteUrl}/images/texas-dry-van-carrier.webp`,
      description:
        "Austin-based interstate motor carrier providing 53-foot dry van full truckload transportation for brokers and shippers.",
      telephone: "+1-512-363-3649",
      email: "dispatch@onenesstransport.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Austin",
        addressRegion: "TX",
        addressCountry: "US",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "dispatch",
        telephone: "+1-512-363-3649",
        email: "dispatch@onenesstransport.com",
        areaServed: "US",
        availableLanguage: "English",
      },
      identifier: [
        {
          "@type": "PropertyValue",
          propertyID: "USDOT",
          value: "4853711",
        },
        {
          "@type": "PropertyValue",
          propertyID: "MC",
          value: "91452779",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Oneness Transport",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "WebPage",
      "@id": siteUrl + "/#homepage",
      url: siteUrl,
      name: title,
      description,
      isPartOf: { "@id": siteUrl + "/#website" },
      about: { "@id": siteUrl + "/#organization" },
      inLanguage: "en-US",
      mainEntity: [
        {
          "@type": "ItemList",
          name: "Available trucking calculators",
          numberOfItems: availableTools.length,
          itemListElement: availableTools.map((tool, index) => ({
            "@type": "ListItem", position: index + 1, name: tool.name,
            url: siteUrl + tool.href,
          })),
        },
        {
          "@type": "ItemList",
          name: "Latest trucking articles",
          numberOfItems: latestArticles.length,
          itemListElement: latestArticles.map((article, index) => ({
            "@type": "ListItem", position: index + 1, name: article.title,
            url: siteUrl + article.href,
          })),
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#dry-van-service`,
      name: "Dry Van Full Truckload Transportation",
      serviceType: "53-foot dry van full truckload freight transportation",
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd).replace(/</g, "\\u003c") }} />

      <section aria-labelledby="home-heading" className="relative overflow-hidden bg-slate-950 px-4 pb-9 pt-8 text-white sm:px-6 sm:pb-14 sm:pt-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.15),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <h1 id="home-heading" className="max-w-4xl text-[clamp(1.875rem,5vw,3.5rem)] font-black leading-tight tracking-tight">
                Trucking tools, <span className="text-orange-400">news &amp; resources</span>
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 sm:text-lg sm:leading-8">
                Free calculators and practical freight insights for owner-operators, drivers, dispatchers and small carriers. From ONENESS TRANSPORT LLC, Austin, Texas.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-end justify-between gap-2 sm:mt-9">
            <div>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Free trucking calculators</h2>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">{availableTools.length} available{truckingTools.length > availableTools.length ? ` · ${truckingTools.length - availableTools.length} coming soon` : ""} · No signup</p>
            </div>
            <Link href="/tools" className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-orange-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300">
              All tools <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-4 sm:mt-5"><TruckingToolsGrid /></div>
        </div>
      </section>

      <section aria-labelledby="latest-articles-heading" className="bg-slate-50 px-4 py-10 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="latest-articles-heading" className="text-2xl font-black tracking-tight text-slate-950 sm:text-4xl">Latest trucking news &amp; guides</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">Regulatory updates, compliance checklists and practical owner-operator business advice.</p>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-orange-800 transition hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 sm:px-5">
              View all articles <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {latestArticles.map((article) => (
              <article key={article.href} className="min-w-0">
                <Link href={article.href} className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 sm:rounded-2xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                    <Image src={article.image} alt={article.alt} fill loading="lazy" sizes="(min-width: 1280px) 300px, (min-width: 1024px) 24vw, (min-width: 360px) 48vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none" />
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <p className="break-words text-[10px] font-bold leading-4 text-orange-800 sm:text-xs">{article.category}</p>
                    <h3 className="mt-1.5 break-words text-[14px] font-bold leading-snug tracking-tight text-slate-950 group-hover:text-orange-800 sm:mt-2 sm:text-lg">{article.title}</h3>
                    <p className="mt-2 hidden text-sm leading-6 text-slate-600 sm:block">{article.description}</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-1.5 pt-3 text-[11px] leading-4 text-slate-500 sm:text-xs">
                      <time dateTime={article.publishedDate}>{formatPublicationDate(article.publishedDate)}</time>
                      <span className="inline-flex items-center gap-1 font-semibold text-orange-800">Read <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" /></span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500">Article images are illustrative. See the individual guides for their sources, publication dates and editorial notes.</p>
        </div>
      </section>

      <section aria-labelledby="company-heading" className="bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[.8fr_1.2fr]">
          <div className="relative aspect-[16/9] overflow-hidden bg-slate-900 lg:aspect-auto lg:min-h-64">
            <Image src={image} alt="Illustration of a navy tractor and white dry van in Texas" fill loading="lazy" sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="p-5 sm:p-8">
            <h2 id="company-heading" className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Austin dry van freight carrier</h2>
            <p className="mt-2 font-bold text-orange-800">Driven by Integrity. Delivered with Excellence.</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              ONENESS TRANSPORT LLC provides 53-foot dry van full truckload service for brokers and shippers throughout Texas and interstate lanes.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5"><MapPin aria-hidden="true" className="h-4 w-4 text-orange-700" /> Austin, TX</span>
              <span className="inline-flex items-center gap-1.5"><Truck aria-hidden="true" className="h-4 w-4 text-orange-700" /> 53-foot dry van</span>
              <span>MC 91452779</span><span>USDOT 4853711</span>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href="/broker-setup" className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">Broker setup</Link>
              <Link href="/services" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">Freight services</Link>
              <Link href="/about" className="py-2.5 text-sm font-bold text-orange-800 underline-offset-4 hover:underline">About us</Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-slate-700">
              <a href="tel:+15123633649" className="hover:text-orange-800">512-363-3649</a>
              <a href="mailto:dispatch@onenesstransport.com" className="break-all hover:text-orange-800">dispatch@onenesstransport.com</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
