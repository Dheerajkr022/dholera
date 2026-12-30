export type ProjectStatus =
  | "Operational"
  | "Under construction"
  | "Approved / in development"
  | "Proposed / planned"
  | "Announced — status to be verified";

export interface InfrastructureStory {
  id: string;
  code: string;
  name: string;
  heading: string;
  summary: string;
  regionalContext: string;
  status: ProjectStatus;
  statusDate: string;
  sourceLabel: string;
  sourceUrl: string;
  image?: string;
  imageAlt: string;
  imageCaption: string;
  isIllustrative: boolean;
  layout: "hero-split" | "wide-band" | "side-by-side" | "compact-row";
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category:
    | "Dholera region"
    | "Site & approach roads"
    | "Nearby infrastructure"
    | "Plot layout & ground view";
  caption: string;
  locationNote: string;
  isIllustrative: boolean;
  span?: "wide" | "tall" | "standard";
}

export interface MediaFeature {
  id: string;
  publication: string;
  headline: string;
  date: string;
  url: string;
  screenshotSrc?: string;
  excerpt: string;
}

export interface MicroMarket {
  name: string;
  classification: "Focus locality" | "Named area / project (to confirm)";
  summary: string;
  focus?: boolean;
  pinLabel?: string;
  coordinates?: { x: number; y: number };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  /**
   * Advertiser identity — replace placeholders with verified legal entity
   * details before publishing.
   */
  brandName: "Saksham Realtors",
  legalName: "[Advertiser / Developer Legal Name — To Be Confirmed]",
  registeredAddress: "[Registered Office Address, Gujarat — To Be Confirmed]",
  /**
   * Leave empty until verified phone / WhatsApp numbers are supplied.
   * When empty, click-to-call and WhatsApp links are gracefully omitted.
   */
  verifiedPhone: "",
  verifiedPhoneDisplay: "",
  verifiedWhatsAppNumber: "",
  contactEmail: "",
  privacyPolicyHref: "/privacy-policy",
  termsHref: "/terms",
  disclaimerHref: "/disclaimer",
  canonicalUrl: "https://example.com/dholera",
  lastUpdated: "December 2026",

  /**
   * Advertiser-supplied draft plot offer.
   * Update only with written confirmation from the seller/developer.
   */
  offer: {
    startingSizeSqYd: 180,
    ratePerSqYdINR: 15000,
    isConfirmed: false,
    rateNote:
      "Indicative advertised rate supplied as draft information. Confirm whether this is base land rate or all-inclusive.",
    availabilityNote:
      "Availability, exact plot dimensions, and final price are subject to written confirmation.",
    projectSchemeName: "[Exact Project / Scheme Name — To Be Confirmed]",
    villageSurvey: "[Village & Survey / Khasra Details — To Be Confirmed]",
    roadWidth: "[Plot Dimensions & Road Width — To Be Confirmed]",
    landUse: "[Land-Use Classification — To Be Confirmed]",
    titleStatus: "[Title & Ownership Documents — For Legal Review]",
    approvals: "[Approval / Authority Document Numbers — To Be Confirmed]",
    paymentTerms: "[Payment Schedule & Refund Terms — To Be Confirmed]",
  },

  /**
   * Optional hero video paths. Leave empty to render the optimized editorial
   * hero poster image without wasting mobile bandwidth.
   */
  heroVideo: {
    desktopSrc: "",
    mobileSrc: "",
    posterSrc: "/images/hero-dholera.jpg",
    posterAlt:
      "Illustrative aerial view of a wide straight expressway corridor crossing flat coastal plains in Gujarat",
    isIllustrative: true,
  },
} as const;

export const NAV_LINKS = [
  { label: "Why Dholera", href: "/#why-dholera" },
  { label: "Infrastructure", href: "/#infrastructure" },
  { label: "Plot Details", href: "/#plot-offer" },
  { label: "Location", href: "/#location" },
  { label: "FAQs", href: "/#faqs" },
] as const;

export const POLICY_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;

export const INFRASTRUCTURE_STORIES: InfrastructureStory[] = [
  {
    id: "expressway",
    code: "01",
    name: "Ahmedabad–Dholera Expressway",
    heading: "Road connectivity between Ahmedabad and Dholera",
    summary:
      "A multi-lane access corridor designed to strengthen road linkage between Ahmedabad and Dholera.",
    regionalContext:
      "Check the latest National Highways Authority updates for section-wise opening status before factoring travel time into your decision.",
    status: "Under construction",
    statusDate: "Verify latest NHAI status",
    sourceLabel: "PIB / DPIIT Dholera Status Reference",
    sourceUrl:
      "https://www.dpiit.gov.in/static/uploads/2026/06/2eb9500020074cc3c620581ac987788f.pdf",
    image: "/images/hero-dholera.jpg",
    imageAlt:
      "Illustrative aerial photograph of a wide straight highway corridor across Gujarat plains",
    imageCaption: "Illustrative regional corridor visual — not a dated progress photo.",
    isIllustrative: true,
    layout: "hero-split",
  },
  {
    id: "airport",
    code: "02",
    name: "Dholera International Airport",
    heading: "Planned aviation connectivity for the region",
    summary:
      "A greenfield international airport planned near Dholera to serve future cargo and passenger demand across central Gujarat.",
    regionalContext:
      "Long-term aviation access is part of the wider development narrative; verify official DGCA / AAI updates for current commissioning status.",
    status: "Under construction",
    statusDate: "Verify latest AAI status",
    sourceLabel: "PIB — Dholera Overview (Nov 2026)",
    sourceUrl:
      "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10400_20261106_19520601.pdf",
    image: "/images/infra-airport.jpg",
    imageAlt:
      "Illustrative photograph of modern airport runway and terminal infrastructure in daylight",
    imageCaption: "Illustrative aviation visual — confirm operational status officially.",
    isIllustrative: true,
    layout: "side-by-side",
  },
  {
    id: "semiconductor",
    code: "03",
    name: "Semiconductor ecosystem",
    heading: "Semiconductor manufacturing in the Dholera development story",
    summary:
      "Industrial semiconductor manufacturing has become a focal point of Dholera’s investment narrative. Buyers should review official project announcements to confirm construction stages and timelines.",
    regionalContext:
      "Mentioned strictly for regional context; no affiliation, partnership, or endorsement with any corporate group is implied.",
    status: "Approved / in development",
    statusDate: "Verify primary announcements",
    sourceLabel: "PIB — Integrated Industrial City Brief",
    sourceUrl:
      "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10400_20261106_19520601.pdf",
    image: "/images/infra-semiconductor.jpg",
    imageAlt:
      "Illustrative image of an advanced industrial manufacturing facility exterior",
    imageCaption: "Illustrative industrial image — not the specific plant site.",
    isIllustrative: true,
    layout: "wide-band",
  },
  {
    id: "abcd-building",
    code: "04",
    name: "ABCD Building",
    heading: "A civic centre associated with Dholera’s administration",
    summary:
      "The Administrative and Business Centre for Dholera (ABCD) serves as a hub associated with Dholera’s administration and development coordination.",
    regionalContext:
      "Confirm which public offices or investor services are currently operating before planning an in-person visit.",
    status: "Operational",
    statusDate: "Confirm current services",
    sourceLabel: "DPIIT Activation Area Reference",
    sourceUrl:
      "https://www.dpiit.gov.in/static/uploads/2026/06/2eb9500020074cc3c620581ac987788f.pdf",
    image: "/images/infra-civic.jpg",
    imageAlt:
      "Illustrative modern glass and concrete administrative building in soft daylight",
    imageCaption: "Illustrative civic architecture image — replace with official photo.",
    isIllustrative: true,
    layout: "side-by-side",
  },
  {
    id: "rail-corridor",
    code: "05",
    name: "Semi high-speed rail corridor",
    heading: "A proposed rail link in the wider connectivity plan",
    summary:
      "The Ahmedabad (Sarkhej)–Dholera Semi High-Speed Double Line project has received official railway documentation as part of the regional rail plan.",
    regionalContext:
      "Verify the approved alignment, station locations, and execution schedule directly from Ministry of Railways releases.",
    status: "Approved / in development",
    statusDate: "Ref. May 2026",
    sourceLabel: "Ministry of Railways Project Approval Doc",
    sourceUrl:
      "https://indianrailways.gov.in/public/cms/downloadCmsDoc?filePath=%2Fopt%2Fmount%2FIndianRailways%2FuploadedFile%2F17805574484693.pdf",
    imageAlt: "Proposed rail link between Sarkhej and Dholera",
    imageCaption: "",
    isIllustrative: true,
    layout: "compact-row",
  },
  {
    id: "data-centre",
    code: "06",
    name: "Data centre proposals",
    heading: "Data infrastructure and the region’s digital ambitions",
    summary:
      "Data-centre capacity is periodically discussed within the broader investment outlook for Dholera. Confirm exact project name, land parcel, developer involvement, and status from primary sources.",
    regionalContext:
      "Included as context only. No private developer endorsement or confirmed commissioning date is claimed.",
    status: "Announced — status to be verified",
    statusDate: "Requires primary confirmation",
    sourceLabel: "Dholera Official Portal (verify directly)",
    sourceUrl: "https://dholera.gujarat.gov.in/",
    imageAlt: "Digital infrastructure context",
    imageCaption: "",
    isIllustrative: true,
    layout: "compact-row",
  },
  {
    id: "aerospace",
    code: "07",
    name: "Aerospace / defence ecosystem",
    heading: "Aerospace opportunity — verify exact project location",
    summary:
      "Public commentary sometimes groups Gujarat aerospace manufacturing together with Dholera. Buyers should verify whether any specific facility is located inside Dholera or elsewhere in Gujarat before relying on it.",
    regionalContext:
      "This page does not claim an Airbus manufacturing plant operates in Dholera.",
    status: "Announced — status to be verified",
    statusDate: "Verify facility location",
    sourceLabel: "Dholera Official Portal (verify directly)",
    sourceUrl: "https://dholera.gujarat.gov.in/",
    imageAlt: "Aerospace context note",
    imageCaption: "",
    isIllustrative: true,
    layout: "compact-row",
  },
  {
    id: "kalpasar",
    code: "08",
    name: "Kalpasar Dam / sea link",
    heading: "A long-term regional infrastructure proposal",
    summary:
      "The Kalpasar Project is a broad Gulf of Khambhat coastal infrastructure concept. Treat it as a long-term proposal unless and until statutory clearances and execution plans confirm direct timelines.",
    regionalContext:
      "Evaluate plots on verified current access and parcel documentation rather than distant proposals.",
    status: "Proposed / planned",
    statusDate: "Long-term proposal",
    sourceLabel: "Government of Gujarat — verify latest plan",
    sourceUrl: "https://dholera.gujarat.gov.in/",
    imageAlt: "Coastal infrastructure proposal note",
    imageCaption: "",
    isIllustrative: true,
    layout: "compact-row",
  },
];

/**
 * Per brief rule: "If there are no verified clippings, hide the section until
 * genuine material is supplied." Populate this array with verified news links
 * and permitted screenshots to display the Media Features section.
 */
export const VERIFIED_MEDIA_FEATURES: MediaFeature[] = [];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    src: "/images/gallery/dholera-103.jpg",
    alt: "Aerial view of the Administrative and Business Centre for Dholera (ABCD) building surrounded by planned roads and plains",
    category: "Nearby infrastructure",
    caption: "Administrative & Business Centre for Dholera (ABCD)",
    locationNote: "Source: dholera.gujarat.gov.in",
    isIllustrative: false,
    span: "wide",
  },
  {
    id: "gal-2",
    src: "/images/gallery/dholera-68.jpg",
    alt: "City Integrated Operations Centre (CIOC) command and monitoring hall inside Dholera",
    category: "Nearby infrastructure",
    caption: "City Integrated Operations Centre (CIOC)",
    locationNote: "Source: dholera.gujarat.gov.in",
    isIllustrative: false,
    span: "standard",
  },
  {
    id: "gal-3",
    src: "/images/gallery/dholera-105.jpg",
    alt: "High-voltage electrical substation and wide internal roads in Dholera Activation Area",
    category: "Nearby infrastructure",
    caption: "High-voltage power substation & smart road grid",
    locationNote: "Source: dholera.gujarat.gov.in",
    isIllustrative: false,
    span: "standard",
  },
  {
    id: "gal-4",
    src: "/images/gallery/dholera-69.jpg",
    alt: "Wide planned internal road junction with transmission towers in Dholera",
    category: "Site & approach roads",
    caption: "Internal arterial road junction in the Activation Area",
    locationNote: "Source: dholera.gujarat.gov.in",
    isIllustrative: false,
    span: "wide",
  },
  {
    id: "gal-5",
    src: "/images/gallery/dholera-73.jpg",
    alt: "Aerial view of utility-scale solar power arrays in the Dholera region",
    category: "Dholera region",
    caption: "Large-scale solar energy corridor in Dholera region",
    locationNote: "Source: dholera.gujarat.gov.in",
    isIllustrative: false,
    span: "standard",
  },
  {
    id: "gal-6",
    src: "/images/gallery/dholera-66.jpg",
    alt: "Aerial view of water and effluent treatment plant tanks in Dholera",
    category: "Nearby infrastructure",
    caption: "Water & effluent treatment plant infrastructure",
    locationNote: "Source: dholera.gujarat.gov.in",
    isIllustrative: false,
    span: "standard",
  },
  {
    id: "gal-7",
    src: "/images/gallery/dholera-64.jpg",
    alt: "Canal front shaded promenade and paved walkway in Dholera",
    category: "Dholera region",
    caption: "Canal front public promenade & walkway",
    locationNote: "Source: dholera.gujarat.gov.in",
    isIllustrative: false,
    span: "standard",
  },
  {
    id: "gal-8",
    src: "/images/gallery/dholera-74.jpg",
    alt: "Aerial view of water treatment tanks alongside lined canal road in Dholera",
    category: "Site & approach roads",
    caption: "Treatment facility & canal-side road corridor",
    locationNote: "Source: dholera.gujarat.gov.in",
    isIllustrative: false,
    span: "standard",
  },
];

export const MICRO_MARKETS: MicroMarket[] = [
  {
    name: "Adhelai",
    classification: "Focus locality",
    focus: true,
    summary:
      "Primary enquiry locality. Request the exact village pin, survey boundary, approach road width, and available plot layout before visiting.",
    pinLabel: "Adhelai (Focus)",
    coordinates: { x: 46, y: 63 },
  },
  {
    name: "Pipli",
    classification: "Focus locality",
    focus: true,
    summary:
      "Primary enquiry locality. Confirm parcel-specific title documents, land-use status, and distance measured from a verified point.",
    pinLabel: "Pipli (Focus)",
    coordinates: { x: 58, y: 44 },
  },
  {
    name: "Presarena",
    classification: "Named area / project (to confirm)",
    summary: "Verify official spelling, boundary, and whether it represents a separate project brand.",
  },
  {
    name: "Deep City",
    classification: "Named area / project (to confirm)",
    summary: "Project-brand reference supplied in brief. Confirm relationship to any offered parcel.",
  },
  {
    name: "Sky City",
    classification: "Named area / project (to confirm)",
    summary: "Project-brand reference supplied in brief. Confirm developer ownership and approvals.",
  },
  {
    name: "Aakru",
    classification: "Named area / project (to confirm)",
    summary: "Locality reference; verify official village map spelling and distance from offered land.",
  },
  {
    name: "Kanatalav",
    classification: "Named area / project (to confirm)",
    summary: "Locality reference; verify official village map spelling and access route.",
  },
];

export const LEAD_FORM_OPTIONS = {
  locations: ["Adhelai", "Pipli", "Other / Not sure"] as const,
  budgets: [
    "Under ₹30 Lakh",
    "₹30 – ₹50 Lakh",
    "₹50 Lakh – ₹1 Crore",
    "₹1 Crore+",
    "Prefer not to say",
  ] as const,
  plotSizes: [
    "180–300 sq. yd.",
    "300–500 sq. yd.",
    "500+ sq. yd.",
    "Not sure",
  ] as const,
  timelines: [
    "Immediately",
    "Within 3 months",
    "3–6 months",
    "Just researching",
  ] as const,
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-where",
    question: "Where is Dholera located?",
    answer:
      "Dholera is located in Gujarat, India, southwest of Ahmedabad. Request a verified map pin and official reference to review the exact parcel location.",
  },
  {
    id: "faq-sizes",
    question: "What plot sizes are available?",
    answer:
      "The current advertised starting size supplied in draft information is 180 sq. yd. Actual plot dimensions, inventory availability, and configurations should be confirmed directly with the sales team.",
  },
  {
    id: "faq-price",
    question: "What is the advertised price per square yard?",
    answer:
      "The supplied indicative rate is ₹15,000 per sq. yd. Always request a current written cost sheet to confirm the final rate and whether development, statutory, or registration charges apply separately.",
  },
  {
    id: "faq-total",
    question: "What is the approximate basic price of a 180 sq. yd. plot?",
    answer:
      "At ₹15,000 per sq. yd., the basic land calculation is ₹27,00,000 (₹27 lakh). This excludes taxes, stamp duty, registration, development charges, maintenance, brokerage, or other applicable costs unless confirmed in writing.",
  },
  {
    id: "faq-locations",
    question: "Which locations should I enquire about?",
    answer:
      "The primary focus areas are Adhelai and Pipli. Ask for the exact project name, village survey details, site pin, and approved layout for the specific inventory you are considering.",
  },
  {
    id: "faq-approved",
    question: "Is the land approved?",
    answer:
      "Approval status depends strictly on the individual land parcel and scheme. Request the relevant land-use classification, layout approvals, issuing authority details, and document numbers—do not rely on a general claim about Dholera.",
  },
  {
    id: "faq-freehold",
    question: "Is the plot freehold?",
    answer:
      "Ownership nature must be confirmed from the parcel’s title chain and draft sale agreement. Ask the sales team for documentary proof and have it reviewed by an independent property lawyer.",
  },
  {
    id: "faq-infra",
    question: "Are the airport and expressway operational?",
    answer:
      "Major infrastructure projects around Dholera are at different stages of development. Review the latest official status and source date for each project individually rather than assuming any planned project is operational.",
  },
  {
    id: "faq-visit",
    question: "Can I visit the site?",
    answer:
      "If site visits are offered for the specific inventory you select, the team can coordinate a visit after confirming the exact location pin and schedule.",
  },
  {
    id: "faq-docs",
    question: "What documents should I check before buying?",
    answer:
      "Review the complete title chain, ownership proof, encumbrance details, land-use classification, layout approvals, road access rights, applicable registrations (including RERA if applicable), agreement terms, and written cost sheet with an independent lawyer.",
  },
  {
    id: "faq-returns",
    question: "Are returns guaranteed?",
    answer:
      "No property appreciation, resale value, or rental return is guaranteed. Real estate values can rise or fall depending on market conditions, infrastructure delivery, and parcel-specific factors.",
  },
  {
    id: "faq-loan",
    question: "Are loan options available if I need financing?",
    answer:
      "Yes, loan assistance is available for eligible buyers and qualifying plots. Our team can help you explore financing options; final loan approval, interest rate, tenure and down-payment requirements depend strictly on the lender’s policies and parcel documentation.",
  },
  {
    id: "faq-receive",
    question: "How can I receive the location and price details?",
    answer:
      "Submit the enquiry form on this page with your mobile number and preferred location. The team will follow up to share current availability, location pins, and relevant documents.",
  },
];

export const DISCLAIMER_TEXT =
  "Information on this page is for general information and enquiry purposes. Infrastructure status, project timelines, plot availability, pricing and approvals may change and must be independently verified. Images may be illustrative unless specifically identified as actual site photographs. The advertised rate and plot size are subject to written confirmation and applicable charges. Nothing on this page is a guarantee of returns or property appreciation. Buyers should verify title, approvals, land use and all transaction documents with qualified independent professionals before making a purchase.";

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
