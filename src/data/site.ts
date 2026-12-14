export const firm = {
  name: "Sikka Rastogi & Company",
  shortName: "Sikka Rastogi & Co.",
  tagline: "Chartered Accountants",
  address: "Emaar Floors Premier, T 30-201, Sector 65, Gurugram, Haryana 122101",
  streetAddress: "Emaar Floors Premier, T 30-201, Sector 65",
  postalCode: "122101",
  phones: [
    { display: "+91 95820 61873", href: "+919582061873" },
    { display: "+91 98991 60534", href: "+919899160534" },
  ],
  email: "sikkarastogicompany@gmail.com",
  whatsapp: "https://wa.me/919582061873",
  mapsEmbedSrc:
    "https://maps.google.com/maps?q=28.3977003,77.0706724&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsLink: "https://share.google/qo7mAhCDXuSVMxSeA",
  geo: { latitude: 28.3977003, longitude: 77.0706724 },
  openingHours: ["Mo-Sa 10:00-18:00"],
  openingHoursDisplay: "Mon–Sat: 10:00 AM – 6:00 PM (Sun: Closed)",
  linkedin: "https://www.linkedin.com/company/sikka-rastogi-company/",
  sameAs: [
    "https://share.google/qo7mAhCDXuSVMxSeA",
    "https://www.linkedin.com/company/sikka-rastogi-company/",
  ] as string[],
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
  photo?: string;
  linkedin?: string;
};

export const partners: Partner[] = [
  {
    name: "CA Vaishali Sikka Mahajan",
    credential: "Chartered Accountant, Member of ICAI",
    role: "Partner",
    bio: "Vaishali is a qualified Chartered Accountant with 14+ years of experience spanning corporate finance, banking and direct taxation. Her practice focuses on NRI tax advisory — capital gains, TDS compliance, lower deduction certificates and DTAA applicability — alongside income tax advisory and compliance, capital gains and exemption structuring, and business structuring for proprietorships, LLPs, OPCs and private limited companies. A background in ledger close, FP&A, financial control and process automation within the banking industry brings a practical, detail-oriented perspective to her advisory work, particularly for NRIs navigating India's tax compliance requirements.",
    initials: "VS",
    photo: "/partners/vaishali.jpeg",
    linkedin: "https://www.linkedin.com/in/ca-vaishali-sikka-9468864b/",
  },
  {
    name: "CA Kopal Rastogi",
    credential: "Chartered Accountant, Member of ICAI",
    role: "Partner",
    bio: "Kopal is a Chartered Accountant with 17+ years of experience spanning corporate finance, taxation, regulatory compliance, and professional advisory. She brings 9 years of corporate finance experience, including significant experience in the automobile industry, where she handled senior finance responsibilities across financial reporting, consolidation, management reporting, budgeting, financial analysis, and business performance reporting. This experience has given her a strong understanding of business operations, financial management, and the commercial challenges faced by organisations. Building on this corporate foundation, Kopal transitioned into professional practice, where she advises individuals, firms, corporates, trusts, and NGOs on a wide range of taxation and regulatory matters. Her areas of practice include strategic tax planning and litigation support, Income Tax, GST and Companies Act compliance, FEMA compliance, financial advisory, investment planning, and estate and succession planning. She also provides Virtual CFO and financial advisory services, helping businesses strengthen financial reporting and controls, improve decision-making, and develop a more structured approach to financial management. Her combined industry and professional experience enables her to bring a practical, business-oriented perspective to complex financial and regulatory matters. She believes in providing transparent, ethical, and actionable advice that helps clients manage risks, stay ahead of compliance requirements, and avoid unnecessary litigation and penalties. At Sikka Rastogi & Company, her focus is on building long-term client relationships based on trust, integrity, accuracy, and value-driven advice, going beyond compliance to serve as a trusted financial and business advisor.",
    initials: "KR",
    photo: "/partners/kopal.jpeg",
    linkedin: "https://www.linkedin.com/in/kopal-rastogi-3161412a/",
  },
];
