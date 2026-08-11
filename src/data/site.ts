export const firm = {
  name: "Sikka Rastogi & Company",
  shortName: "Sikka Rastogi & Co.",
  tagline: "Chartered Accountants",
  address: "Sector 65, Gurugram, Haryana",
  phones: [
    { display: "+91 95820 61873", href: "+919582061873" },
    { display: "+91 98991 60534", href: "+919899160534" },
  ],
  email: "sikkarastogicompany@gmail.com",
  whatsapp: "https://wa.me/919582061873",
  mapsEmbedSrc:
    "https://maps.google.com/maps?q=Sector%2065%2C%20Gurugram%2C%20Haryana&t=&z=14&ie=UTF8&iwloc=&output=embed",
  mapsLink: "https://maps.google.com/?q=Sector+65,+Gurugram,+Haryana",
  // Approximate coordinates for Sector 65, Gurugram — replace with the
  // exact office location (e.g. from Google Maps "share pin") once finalised.
  geo: { latitude: 28.4020, longitude: 77.0930 },
  // Placeholder hours — confirm actual working days/hours before launch.
  openingHours: ["Mo-Fr 10:00-18:00", "Sa 10:00-14:00"],
  // Add real social profile URLs as they're created; remove entries with none.
  sameAs: [] as string[],
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  points: string[];
  href?: string;
  ctaLabel?: string;
};

export const services: Service[] = [
  {
    slug: "audit-assurance",
    title: "Audit & Assurance",
    summary:
      "Statutory, internal and tax audits conducted to ICAI standards, giving management and stakeholders reliable, decision-ready financial information.",
    points: [
      "Statutory audit under the Companies Act",
      "Tax audit under Section 44AB",
      "Internal & concurrent audit",
      "Stock, bank & branch audits",
    ],
  },
  {
    slug: "income-tax",
    title: "Income Tax Advisory & Filing",
    summary:
      "End-to-end direct tax compliance and planning for individuals, professionals and businesses.",
    points: [
      "Income tax return filing (individuals, firms, companies)",
      "Tax planning & advisory",
      "Assessment, scrutiny & appeal representation",
      "TDS/TCS compliance & returns",
    ],
  },
  {
    slug: "gst",
    title: "GST Compliance & Advisory",
    summary:
      "Registration through to return filing, reconciliation and representation — keeping your GST compliance accurate and on schedule.",
    points: [
      "GST registration & amendments",
      "Monthly/quarterly/annual GST returns",
      "Input tax credit reconciliation",
      "GST audit & departmental representation",
    ],
  },
  {
    slug: "company-registration",
    title: "Company & LLP Incorporation, ROC Compliance",
    summary:
      "Structuring and registering the right entity, then keeping it compliant with the Ministry of Corporate Affairs year after year.",
    points: [
      "Private limited company & LLP incorporation",
      "Partnership & proprietorship setup",
      "Annual ROC filings & compliance calendar",
      "Director/DIN, share transfer & secretarial support",
    ],
  },
  {
    slug: "accounting-bookkeeping",
    title: "Accounting & Bookkeeping",
    summary:
      "Accurate, up-to-date books so you always know where your business stands — on-site, remote or fully outsourced.",
    points: [
      "Monthly/periodic bookkeeping",
      "Financial statement preparation",
      "MIS reporting for management",
      "Accounting software setup & migration",
    ],
  },
  {
    slug: "payroll",
    title: "Payroll & Compliance",
    summary:
      "Payroll processing along with the statutory compliance that comes with it, handled accurately and on time, every cycle.",
    points: [
      "Monthly payroll processing",
      "PF, ESI & professional tax compliance",
      "Form 16 & TDS on salaries",
      "Labour law compliance support",
    ],
  },
  {
    slug: "nri-taxation",
    title: "NRI Taxation & Advisory",
    summary:
      "Specialised support for non-resident Indians on tax residency, property transactions and repatriation of funds.",
    points: [
      "NRI income tax return filing",
      "DTAA advisory & tax residency planning",
      "TDS on property sale (Form 15CA/15CB)",
      "Repatriation & FEMA compliance support",
    ],
  },
  {
    slug: "business-advisory",
    title: "Business Advisory & Financial Planning",
    summary:
      "Practical, numbers-led advice to help owners and management plan, fund and grow the business with confidence.",
    points: [
      "Business & financial planning",
      "Project reports & bank loan/CMA data",
      "Startup & MSME advisory",
      "Valuation & due diligence support",
    ],
  },
  {
    slug: "net-worth-certificate",
    title: "Net Worth Certificate",
    summary:
      "CA-certified statement of your total assets and liabilities — for visa, bank loan, GIFT City investment, tender or immigration purposes.",
    points: [
      "Certified by our partners",
      "Covers domestic and foreign assets",
      "For visa, loan, investment & tender needs",
      "Simple online details submission",
    ],
    href: "/net-worth-certificate",
    ctaLabel: "Fill Details Form",
  },
];

export type Partner = {
  name: string;
  credential: string;
  role: string;
  bio: string;
  initials: string;
  linkedin?: string;
};

export const partners: Partner[] = [
  {
    name: "CA Vaishali Sikka Mahajan",
    credential: "Chartered Accountant, Member of ICAI",
    role: "Partner",
    bio: "Vaishali is a qualified Chartered Accountant with 14+ years of experience spanning corporate finance, banking and direct taxation. Her practice focuses on NRI tax advisory — capital gains, TDS compliance, lower deduction certificates and DTAA applicability — alongside income tax advisory and compliance, capital gains and exemption structuring, and business structuring for proprietorships, LLPs, OPCs and private limited companies. A background in ledger close, FP&A, financial control and process automation within the banking industry brings a practical, detail-oriented perspective to her advisory work, particularly for NRIs navigating India's tax compliance requirements.",
    initials: "VS",
    linkedin: "https://www.linkedin.com/in/ca-vaishali-sikka-9468864b/",
  },
  {
    name: "CA Kopal Rastogi",
    credential: "Chartered Accountant, Member of ICAI",
    role: "Partner",
    bio: "Kopal is a Chartered Accountant with over 15 years of experience in tax and compliance consulting. She specialises in strategic tax planning and litigation support, corporate compliance under the Income Tax Act, GST and the Companies Act, and registration and regulatory compliance for trusts and NGOs. Her practice also covers FEMA compliance, estate and succession planning, and investment advisory, with an emphasis on transparent, practical guidance that helps clients avoid unnecessary litigation and penalties.",
    initials: "KR",
    linkedin: "https://www.linkedin.com/in/kopal-rastogi-3161412a/",
  },
];
