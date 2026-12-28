// Shared published-article catalog. Add an entry here only as part of an approved editorial PR.
// Homepage and /blog use this same catalog; keep the route, image and sitemap in sync.
export type BlogArticle = {
  href: string;
  title: string;
  description: string;
  category: string;
  publishedDate: string;
  readTime: string;
  image: string;
  alt: string;
};

// Editorial candidate. Set the actual publication date and move into blogArticles only after review.
export const dataQsDraft: BlogArticle = {
  "href": "/blog/fmcsa-dataqs-roadside-inspection-correction",
  "title": "FMCSA DataQs: How to Request a Roadside Inspection Correction",
  "description": "Learn how to identify a roadside inspection error, build a DataQs evidence packet and track state review and appeal deadlines.",
  "category": "Roadside Inspection Records",
  "publishedDate": "",
  "readTime": "6 min read",
  "image": "/images/fmcsa-dataqs-roadside-inspection-correction.webp",
  "alt": "Illustration of a dispatcher comparing inspection records with a parked tractor and dry van outside"
};

export const blogArticles: readonly BlogArticle[] = [
  {
    "href": "/blog/fmcsa-broker-transparency-proposed-rule",
    "title": "FMCSA Broker Transparency Proposal: What Carriers Can Request",
    "description": "Compare the proposed five-business-day response period with today's rule and see what to document when a freight payment comes up short.",
    "category": "Freight Broker Regulation",
    "publishedDate": "2026-12-25",
    "readTime": "7 min read",
    "image": "/images/fmcsa-broker-transparency-proposed-rule.webp",
    "alt": "Driver and dispatcher reviewing shipment paperwork beside a navy tractor and white dry van at a warehouse"
  },
  {
    "href": "/blog/trucking-tax-records-checklist-owner-operators",
    "title": "2026 Trucking Tax Records Checklist for Owner-Operators",
    "description": "Match freight invoices to deposits, organize fuel and equipment records, and document qualifying travel before filing your 2026 taxes.",
    "category": "Owner-Operator Business & Bookkeeping",
    "publishedDate": "2026-12-23",
    "readTime": "7 min read",
    "image": "/images/trucking-tax-records-checklist-owner-operators.webp",
    "alt": "Owner-operator sorting receipts beside a ledger and calculator, with a navy tractor and white dry van outside"
  },
  {
    "href": "/blog/fmcsa-revoked-10-elds-february-2027-deadline",
    "title": "FMCSA Revoked 10 ELDs: February 2027 Replacement Guide",
    "description": "Check the affected models and identifiers, protect six months of records, use paper logs correctly, and complete the ELD replacement before February 14.",
    "category": "ELD & Compliance News",
    "publishedDate": "2026-12-21",
    "readTime": "11 min read",
    "image": "/images/fmcsa-revoked-10-elds-february-2027.webp",
    "alt": "Parked owner-operator reviewing an electronic log and paper logbook before replacing a revoked ELD"
  },
  {
    "href": "/blog/mcs-150-biennial-update-guide-owner-operators",
    "title": "MCS-150 Biennial Update: 2027 Owner-Operator Guide",
    "description": "Calculate the filing month and odd/even year, understand FMCSA's temporary Motus transition relief, choose the current filing route, and verify the public USDOT record.",
    "category": "USDOT Registration & Owner-Operator Compliance",
    "publishedDate": "2026-12-18",
    "readTime": "11 min read",
    "image": "/images/mcs-150-biennial-update-guide-owner-operators.webp",
    "alt": "Owner-operator reviewing a USDOT company-record update with a navy tractor and white dry van outside"
  },
  {
    "href": "/blog/driver-qualification-file-checklist-owner-operators",
    "title": "Driver Qualification File Checklist for Owner-Operators",
    "description": "Organize the application, MVRs, safety-history investigation, road-test proof, medical records, annual review, and retention calendar required under FMCSA rules.",
    "category": "Driver Qualification & Carrier Compliance",
    "publishedDate": "2026-12-16",
    "readTime": "12 min read",
    "image": "/images/driver-qualification-file-checklist-owner-operators.webp",
    "alt": "Owner-operator organizing driver qualification records with a navy tractor and white dry van outside"
  },
  {
    "href": "/blog/cargo-securement-rules-dry-van-loads",
    "title": "DOT Cargo Securement Rules for Dry Van Loads",
    "description": "Understand enclosed-trailer securement, shipper-loaded freight, sealed-load limits, working load limits, and the first-50-mile and en-route inspection schedule.",
    "category": "Dry Van Safety & Cargo Compliance",
    "publishedDate": "2026-12-14",
    "readTime": "12 min read",
    "image": "/images/cargo-securement-rules-dry-van-loads.webp",
    "alt": "Driver checking palletized freight secured inside a white dry van with load bars, a web strap, and dunnage bags"
  },
  {
    "href": "/blog/dvir-requirements-owner-operators",
    "title": "DVIR Requirements for Owner-Operators and Small Carriers",
    "description": "Learn when a written DVIR is required, which defects belong on it, how repairs must be certified, and which federal exception applies to a one-CMV carrier.",
    "category": "Vehicle Inspection & Carrier Compliance",
    "publishedDate": "2026-12-11",
    "readTime": "11 min read",
    "image": "/images/dvir-requirements-owner-operators.webp",
    "alt": "Driver inspecting a dark blue tractor and white dry van while completing a vehicle inspection report"
  },
  {
    "href": "/blog/fmcsa-accident-register-post-crash-testing-checklist",
    "title": "FMCSA Accident Register and Post-Crash Testing Checklist",
    "description": "Know which crashes belong on the three-year accident register, when DOT drug and alcohol tests are required, and how to protect the 2-, 8-, and 32-hour clocks.",
    "category": "Crash Response & Carrier Compliance",
    "publishedDate": "2026-12-09",
    "readTime": "12 min read",
    "image": "/images/fmcsa-accident-register-post-crash-testing.webp",
    "alt": "Owner-operator documenting a roadside incident beside a dark blue tractor and white dry van"
  },
  {
    "href": "/blog/2027-ucr-registration-fees-guide",
    "title": "2027 UCR Registration: Fees, Deadline and Owner-Operator Guide",
    "description": "See the new $55 one-truck fee, full 2027 fee table, January 1 enforcement date, vehicle-count rules, Texas filing steps, and compliance checklist.",
    "category": "Interstate Registration & Owner-Operator Compliance",
    "publishedDate": "2026-12-07",
    "readTime": "10 min read",
    "image": "/images/2027-ucr-registration-fees-guide.webp",
    "alt": "Owner-operator reviewing a fleet registration checklist beside a dark blue tractor and white dry van"
  },
  {
    "href": "/blog/dot-medical-card-rules-cdl-drivers-2026",
    "title": "DOT Medical Card Rules for CDL Drivers: 2026 Guide",
    "description": "Learn how electronic CDL medical certification works, which record counts as official proof, what carriers must file, and how to correct a missing result before dispatch.",
    "category": "Driver Qualification & Medical Compliance",
    "publishedDate": "2026-12-04",
    "readTime": "11 min read",
    "image": "/images/dot-medical-card-electronic-filing-2026.webp",
    "alt": "Commercial driver reviewing a DOT medical certificate copy and electronic certification confirmation beside a dark blue dry van truck"
  },
  {
    "href": "/blog/semi-truck-tire-tread-depth-dot-inspection-guide",
    "title": "Semi-Truck Tire Tread Depth: DOT Limits and Inspection Guide",
    "description": "Measure steer, drive, and trailer tires correctly, recognize prohibited defects and uneven wear, and replace tires before the federal minimum becomes a roadside problem.",
    "category": "Truck Tires & Equipment Compliance",
    "publishedDate": "2026-12-02",
    "readTime": "11 min read",
    "image": "/images/semi-truck-tire-tread-depth-guide.webp",
    "alt": "Technician using a tread-depth gauge on a semi-truck tire beside a dark blue tractor and white dry van"
  },
  {
    "href": "/blog/fmcsa-clearinghouse-annual-query-guide-owner-operators",
    "title": "FMCSA Clearinghouse Annual Query Guide for Owner-Operators",
    "description": "Track the rolling 365-day deadline, choose the correct query, manage consent and C/TPA access, understand current query fees, and keep audit-ready records.",
    "category": "Drug & Alcohol Compliance",
    "publishedDate": "2026-11-30",
    "readTime": "10 min read",
    "image": "/images/fmcsa-clearinghouse-annual-query-guide.webp",
    "alt": "Owner-operator reviewing an annual Clearinghouse compliance checklist beside a dark blue tractor and white dry van"
  },
  {
    "href": "/blog/dry-van-shipping-checklist-texas-shippers",
    "title": "Dry Van Shipping Checklist for Texas Shippers",
    "description": "Prepare freight details, confirm trailer fit, coordinate appointments, agree on service terms, and organize shipping and delivery records.",
    "category": "Texas Freight & Shipper Resources",
    "publishedDate": "2026-11-29",
    "readTime": "7 min read",
    "image": "/images/texas-dry-van-carrier.webp",
    "alt": "Navy semi-truck with a dry van trailer near Austin, Texas"
  },
  {
    "href": "/blog/how-to-calculate-trucking-fuel-surcharge",
    "title": "How to Calculate Fuel Surcharge per Mile: Trucking Formula",
    "description": "Calculate a trucking fuel surcharge per mile and per load, with formula examples, contract inputs, our free calculator and weekly diesel tracker.",
    "category": "Owner-Operator Rates & Fuel Costs",
    "publishedDate": "2026-09-17",
    "readTime": "12 min read",
    "image": "/images/trucking-fuel-surcharge-calculator-2026.webp",
    "alt": "Owner-operator reviewing a fuel receipt and tablet beside a dark blue tractor and white dry van at a diesel island"
  },
  {
    "href": "/blog/truck-axle-weight-limits-load-distribution-guide",
    "title": "Truck Axle Weight Limits: Steer, Drive & Trailer Axles",
    "description": "Check federal Interstate single, tandem and gross limits; read a scale ticket, calculate payload and account for equipment ratings and Bridge Formula limits.",
    "category": "Dry Van Equipment & Compliance",
    "publishedDate": "2026-09-16",
    "readTime": "12 min read",
    "image": "/images/truck-axle-weight-limits-load-distribution-2026.webp",
    "alt": "Dark blue sleeper tractor and white dry van positioned on a multi-platform truck scale with axle-group graphics"
  },
  {
    "href": "/blog/truck-parking-planning-guide-owner-operators-2026",
    "title": "Truck Parking Planning Guide for Owner-Operators",
    "description": "Build parking into every load plan with realistic HOS buffers, three legal stop options, personal-conveyance limits, and a safe shutdown workflow.",
    "category": "Trip Planning & Driver Safety",
    "publishedDate": "2026-09-15",
    "readTime": "11 min read",
    "image": "/images/truck-parking-planning-guide-owner-operators-2026.webp",
    "alt": "Dark blue sleeper tractor and white dry van entering a well-lit truck parking facility at dusk"
  },
  {
    "href": "/blog/proof-of-delivery-freight-invoice-checklist-carriers",
    "title": "Proof of Delivery and Freight Invoice Checklist",
    "description": "Build a complete billing packet with the final rate confirmation, BOL, POD, invoice, receipts, accessorial proof, and submission record.",
    "category": "Carrier Billing & Documentation",
    "publishedDate": "2026-09-14",
    "readTime": "11 min read",
    "image": "/images/proof-of-delivery-freight-invoice-checklist-2026.webp",
    "alt": "Driver and dispatcher reviewing proof-of-delivery and freight billing documents beside a dry van"
  },
  {
    "href": "/blog/national-truck-driver-appreciation-week-2026",
    "title": "National Truck Driver Appreciation Week 2026",
    "description": "Turn September 13–19 recognition into safer schedules, better facilities, accurate information, and year-round professional respect.",
    "category": "Industry Recognition & Driver Support",
    "publishedDate": "2026-09-13",
    "readTime": "10 min read",
    "image": "/images/national-truck-driver-appreciation-week-2026.webp",
    "alt": "Professional dry van truck driver beside a dark blue tractor and white trailer at sunrise"
  },
  {
    "href": "/blog/trucking-accessorial-fees-detention-layover-tonu-guide",
    "title": "Trucking Accessorial Fees: Detention, Layover, TONU and Lumper Guide",
    "description": "Define, document, and invoice the extra work and delay that can turn a profitable load into a loss.",
    "category": "Carrier Revenue & Load Operations",
    "publishedDate": "2026-09-12",
    "readTime": "12 min read",
    "image": "/images/trucking-accessorial-fees-guide-2026.webp",
    "alt": "Dry van at a loading dock with visual symbols for detention, layover, cancellation, extra stops, and receipts"
  },
  {
    "href": "/blog/fmcsa-hours-of-service-guide-property-drivers-2026",
    "title": "FMCSA Hours of Service Guide for Property-Carrying Drivers",
    "description": "Plan the 11-hour, 14-hour, break, weekly cycle, restart, sleeper-berth, adverse-driving, and short-haul rules correctly.",
    "category": "Hours of Service & Trip Planning",
    "publishedDate": "2026-09-11",
    "readTime": "11 min read",
    "image": "/images/fmcsa-hours-of-service-guide-property-drivers-2026.webp",
    "alt": "Dry van driver planning an electronic log timeline beside a dark blue truck at sunrise"
  },
  {
    "href": "/blog/how-to-verify-freight-broker-before-booking-load-2026",
    "title": "How to Verify a Freight Broker Before Booking a Load",
    "description": "Verify authority, bond or trust, contact identity, payment risk, and every rate-confirmation term before your truck moves.",
    "category": "Broker Verification & Carrier Risk",
    "publishedDate": "2026-09-10",
    "readTime": "11 min read",
    "image": "/images/how-to-verify-freight-broker-2026.webp",
    "alt": "Owner-operator comparing a broker profile and document checklist beside a dark blue dry van truck"
  },
  {
    "href": "/blog/motive-vs-samsara-vs-garmin-eld-comparison-2026",
    "title": "Samsara ELD vs Motive (KeepTruckin) vs Garmin eLog",
    "description": "Compare Samsara ELD with Motive (formerly KeepTruckin) and Garmin eLog, including roadside transfer, device IDs, quote-based pricing and total cost.",
    "category": "ELD & Carrier Technology",
    "publishedDate": "2026-09-09",
    "readTime": "12 min read",
    "image": "/images/motive-samsara-garmin-eld-comparison-2026.webp",
    "alt": "Dry van truck with generic ELD adapter, driver logbook phone, fleet tablet, USB cable, and Bluetooth symbols"
  },
  {
    "href": "/blog/owner-operator-preventive-maintenance-checklist-2026",
    "title": "Owner-Operator Preventive Maintenance Checklist",
    "description": "Build a repeatable truck-and-trailer maintenance system with daily observations, correct service triggers, defect follow-up, annual inspections, and usable records.",
    "category": "Maintenance & Owner-Operator Operations",
    "publishedDate": "2026-09-08",
    "readTime": "12 min read",
    "image": "/images/owner-operator-preventive-maintenance-checklist-2026.webp",
    "alt": "Dark blue semi truck and white dry van trailer in a maintenance bay with tire, brake, fluid, light, battery, and service-record symbols"
  },
  {
    "href": "/blog/texas-ifta-filing-recordkeeping-guide-2026",
    "title": "Texas IFTA Filing Guide: Q3 2026 Deadline and Records",
    "description": "Track jurisdiction miles, protect fuel-tax credits, reconcile monthly, meet the November 2 deadline, and keep an audit-ready carrier file.",
    "category": "Texas Carrier Compliance",
    "publishedDate": "2026-09-05",
    "readTime": "11 min read",
    "image": "/images/texas-ifta-filing-guide-2026.webp",
    "alt": "Texas dry van truck beside an IFTA mileage map, fuel receipt, and quarterly filing checklist"
  },
  {
    "href": "/blog/cvsa-international-roadcheck-results-2026",
    "title": "2026 CVSA Roadcheck Results: What Carriers Should Fix",
    "description": "See the newest vehicle and driver out-of-service results, cargo-securement and ELD findings, and a practical dry-van preparation checklist.",
    "category": "Inspection & Compliance News",
    "publishedDate": "2026-09-04",
    "readTime": "11 min read",
    "image": "/images/cvsa-roadcheck-results-2026.webp",
    "alt": "Dry van truck undergoing a professional roadside safety inspection with brake, tire, light, medical-card, and ELD symbols"
  },
  {
    "href": "/blog/how-to-calculate-trucking-cost-per-mile-owner-operators",
    "title": "How to Calculate Trucking Cost Per Mile",
    "description": "Calculate fixed and variable costs, deadhead, owner pay, reserves, loaded-mile break-even, and the minimum rate your truck needs.",
    "category": "Owner-Operator Business",
    "publishedDate": "2026-09-03",
    "readTime": "12 min read",
    "image": "/images/trucking-cost-per-mile-owner-operator-2026.webp",
    "alt": "Dry van truck beside a calculator and operating-cost worksheet for cost-per-mile planning"
  },
  {
    "href": "/blog/freight-factoring-comparison-owner-operators-2026",
    "title": "Triumph vs Outgo vs RTS vs OTR: Freight Factoring Comparison",
    "description": "Compare Triumph, Outgo, RTS and OTR factoring terms, invoice funding, transfer costs and the difference between freight audit, payments and factoring.",
    "category": "Factoring & Carrier Cash Flow",
    "publishedDate": "2026-09-02",
    "readTime": "11 min read",
    "image": "/images/freight-factoring-comparison-2026.webp",
    "alt": "Dry van carrier comparing four unlabeled freight factoring offers, funding timelines, and invoice costs"
  },
  {
    "href": "/blog/trucking-insurance-coverage-comparison-owner-operators",
    "title": "Trucking Insurance Coverage Comparison for Owner-Operators",
    "description": "Compare primary liability, cargo, physical damage, bobtail, non-trucking liability, general liability, and trailer interchange—plus the gaps to review before binding.",
    "category": "Insurance & Owner-Operator Business",
    "publishedDate": "2026-09-01",
    "readTime": "11 min read",
    "image": "/images/trucking-insurance-coverage-comparison-2026.webp",
    "alt": "Dry van truck surrounded by symbols for liability, cargo, equipment, trailer, and off-duty insurance protection"
  },
  {
    "href": "/blog/fmcsa-cdl-training-provider-audit-2026",
    "title": "FMCSA CDL Training Crackdown: What Carriers Should Know",
    "description": "Understand the 110 emergency school removals, 160-plus proposed removals, nationwide skills-tester audit, and the verification steps drivers can take now.",
    "category": "CDL Training & Compliance News",
    "publishedDate": "2026-08-31",
    "readTime": "10 min read",
    "image": "/images/fmcsa-cdl-training-audit-2026.webp",
    "alt": "Dry van truck, CDL card, compliance checklist, and nationwide training-provider audit map"
  },
  {
    "href": "/blog/freight-broker-packet-checklist-new-carriers",
    "title": "Freight Broker Packet Checklist for New Carriers",
    "description": "Organize authority, insurance, W-9, payment, equipment, and contact records—then verify the broker before sharing sensitive documents.",
    "category": "Broker Onboarding & Carrier Operations",
    "publishedDate": "2026-08-25",
    "readTime": "10 min read",
    "image": "/images/freight-broker-packet-checklist-2026.webp",
    "alt": "Owner-operator organizing a freight broker onboarding packet in a trucking office"
  },
  {
    "href": "/blog/owner-operator-fuel-card-comparison-2026",
    "title": "AtoB vs RTS vs Mudflap: Fuel Cards for Owner-Operators",
    "description": "Compare AtoB Flex and Unlimited, RTS network acceptance and Mudflap fees. See what new carriers should ask before applying and compare actual fill-up costs.",
    "category": "Fuel Cards & Owner-Operator Costs",
    "publishedDate": "2026-08-24",
    "readTime": "10 min read",
    "image": "/images/owner-operator-fuel-card-comparison-2026.webp",
    "alt": "Owner-operator comparing three unbranded fuel-card options beside a dry van truck"
  },
  {
    "href": "/blog/fmcsa-new-entrant-safety-audit-checklist",
    "title": "FMCSA New Entrant Safety Audit Checklist for Small Carriers",
    "description": "Organize driver, ELD, vehicle, insurance, drug-testing, and accident records before FMCSA requests them—and understand the automatic- failure risks.",
    "category": "Owner-Operator Compliance",
    "publishedDate": "2026-08-23",
    "readTime": "10 min read",
    "image": "/images/fmcsa-new-entrant-safety-audit-2026.webp",
    "alt": "Owner-operator organizing truck compliance records for a new entrant safety audit"
  },
  {
    "href": "/blog/cvsa-brake-safety-week-2026-checklist",
    "title": "CVSA Brake Safety Week 2026: A Practical Inspection Checklist",
    "description": "Prepare for the August 23-29 inspection initiative with the 2026 drum-and-rotor focus, tractor-trailer checks, repair documentation, and roadside report deadlines.",
    "category": "Maintenance & Compliance News",
    "publishedDate": "2026-08-22",
    "readTime": "9 min read",
    "image": "/images/cvsa-brake-safety-week-2026.webp",
    "alt": "Diesel technician inspecting a heavy-truck brake rotor before Brake Safety Week"
  },
  {
    "href": "/blog/fmcsa-revoked-elds-october-2026-deadline",
    "title": "FMCSA Revoked Five ELDs—What Carriers Must Do Before October 6",
    "description": "Check the five affected devices, the October 6 replacement deadline, enforcement timeline, and practical steps for preserving driver logs and completing a compliant cutover.",
    "category": "ELD & Compliance News",
    "publishedDate": "2026-08-21",
    "readTime": "8 min read",
    "image": "/images/fmcsa-revoked-elds-2026.webp",
    "alt": "Dry van truck with an electronic logging device warning and compliance calendar"
  },
  {
    "href": "/blog/california-non-domiciled-cdl-crash-data",
    "title": "California Non-Domiciled CDL Crash Data (2022–2024) Explained",
    "description": "Explore California’s reported 2022–2024 crash figures, what they do and do not establish, and the FMCSA dispute as reported in August 2026.",
    "category": "Trucking Regulation News",
    "publishedDate": "2026-08-16",
    "readTime": "9 min read",
    "image": "/images/california-non-domiciled-cdl-court-case.png",
    "alt": "Editorial illustration of a dry van truck, California, crash data, a CDL card, and courthouse scales"
  },
  {
    "href": "/blog/how-to-choose-dry-van-carrier-texas",
    "title": "How to Choose a Reliable Dry Van Carrier in Texas",
    "description": "Seven important checks for evaluating a carrier's authority, insurance, equipment, safety practices, schedule, and communication before tendering a load.",
    "category": "Carrier Selection",
    "publishedDate": "2026-08-16",
    "readTime": "7 min read",
    "image": "/images/texas-dry-van-carrier.webp",
    "alt": "Modern navy semi-truck pulling a 53-foot dry van near Austin, Texas"
  }
];

export function newestArticles(articles: readonly BlogArticle[] = blogArticles): BlogArticle[] {
  return [...articles].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
}

export function formatPublicationDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
}
