import type { MetadataRoute } from "next";
import { dataQsDraft, newestArticles } from "@/lib/blog-articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.onenesstransport.com";
  const lastModified = new Date("2026-12-21T15:00:00-06:00");

  const taxGuidePublished = new Date("2026-12-23T15:00:00-06:00");

  const brokerGuidePublished = new Date("2026-12-25T15:00:00-06:00");
  const editorialRefresh = new Date("2026-12-28T00:00:00-06:00");

  const homeRedesign = new Date("2026-12-27T00:00:00-06:00");
  const latestArticle = newestArticles()[0];
  const latestPublished = latestArticle ? new Date(latestArticle.publishedDate + "T00:00:00-06:00") : homeRedesign;
  const homeLastModified = new Date(Math.max(homeRedesign.getTime(), latestPublished.getTime()));

  // Keep the candidate out of the sitemap until it is in the published catalog.
  const dataQs = newestArticles().find((article) => article.href === dataQsDraft.href);

  return [
    ...(dataQs ? [{ url: baseUrl + dataQs.href, lastModified: new Date(dataQs.publishedDate + "T00:00:00-06:00") }] : []),
    { url: baseUrl, lastModified: homeLastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/broker-setup`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: editorialRefresh, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/diesel-prices`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/tools`, lastModified: new Date("2026-12-27T00:00:00-06:00"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/tools/trucking-cost-per-mile-calculator`, lastModified: new Date("2026-12-27T00:00:00-06:00"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/tools/trucking-trip-profit-calculator`, lastModified: new Date("2026-12-27T00:00:00-06:00"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/tools/fuel-surcharge-calculator`, lastModified: new Date("2026-12-27T00:00:00-06:00"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/tools/deadhead-cost-calculator`, lastModified: new Date("2026-12-27T00:00:00-06:00"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/tools/trucking-fuel-cost-calculator`, lastModified: new Date("2026-12-27T00:00:00-06:00"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/tools/truck-payment-calculator`, lastModified: new Date("2026-12-27T00:00:00-06:00"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog/fmcsa-broker-transparency-proposed-rule`, lastModified: brokerGuidePublished, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/blog/trucking-tax-records-checklist-owner-operators`, lastModified: taxGuidePublished, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${baseUrl}/blog/fmcsa-revoked-10-elds-february-2027-deadline`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/mcs-150-biennial-update-guide-owner-operators`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/driver-qualification-file-checklist-owner-operators`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/cargo-securement-rules-dry-van-loads`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/dvir-requirements-owner-operators`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/fmcsa-accident-register-post-crash-testing-checklist`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/2027-ucr-registration-fees-guide`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/dot-medical-card-rules-cdl-drivers-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/semi-truck-tire-tread-depth-dot-inspection-guide`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/fmcsa-clearinghouse-annual-query-guide-owner-operators`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/dry-van-shipping-checklist-texas-shippers`,
      lastModified: new Date("2026-11-29T08:00:00-06:00"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/how-to-calculate-trucking-fuel-surcharge`,
      lastModified: editorialRefresh,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/truck-axle-weight-limits-load-distribution-guide`,
      lastModified: editorialRefresh,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/truck-parking-planning-guide-owner-operators-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/proof-of-delivery-freight-invoice-checklist-carriers`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/national-truck-driver-appreciation-week-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/trucking-accessorial-fees-detention-layover-tonu-guide`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/fmcsa-hours-of-service-guide-property-drivers-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/how-to-verify-freight-broker-before-booking-load-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/motive-vs-samsara-vs-garmin-eld-comparison-2026`,
      lastModified: editorialRefresh,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/owner-operator-preventive-maintenance-checklist-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/texas-ifta-filing-recordkeeping-guide-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/cvsa-international-roadcheck-results-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/how-to-calculate-trucking-cost-per-mile-owner-operators`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/freight-factoring-comparison-owner-operators-2026`,
      lastModified: editorialRefresh,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/trucking-insurance-coverage-comparison-owner-operators`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/fmcsa-cdl-training-provider-audit-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/freight-broker-packet-checklist-new-carriers`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/owner-operator-fuel-card-comparison-2026`,
      lastModified: editorialRefresh,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/fmcsa-new-entrant-safety-audit-checklist`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/cvsa-brake-safety-week-2026-checklist`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/fmcsa-revoked-elds-october-2026-deadline`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/california-non-domiciled-cdl-crash-data`,
      lastModified: editorialRefresh,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/how-to-choose-dry-van-carrier-texas`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];
}
