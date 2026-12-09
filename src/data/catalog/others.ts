import type { CatalogCategory, CatalogService } from "./types";

export const othersCategory: CatalogCategory = {
  slug: "others",
  label: "Others",
  heading: "Valuation & CA Certification Services",
  description:
    "Specialised Chartered Accountant valuation and certification services — including business and share valuations for Companies Act, Income Tax and FEMA compliance, and CA-certified Net Worth Certificates.",
  dropdownColumns: 1,
  faqs: [
    {
      question: "When is a formal Valuation Report legally required in India?",
      answer:
        "Formal valuations are required when issuing or transferring unlisted shares (under Companies Act Section 62, Income Tax Rule 11UA and FEMA pricing guidelines), raising equity funding, issuing ESOPs, or executing mergers, acquisitions and family settlements.",
    },
    {
      question: "How quickly can I obtain a CA-certified Net Worth Certificate?",
      answer:
        "Once you submit your asset and liability details along with supporting proofs through our online Net Worth Certificate form, our partners verify the figures and typically issue the UDIN-certified certificate within 2 to 3 working days.",
    },
  ],
};

export const othersServices: CatalogService[] = [
  {
    slug: "valuation",
    title: "Valuation",
    categorySlug: "others",
    tagline:
      "Defensible business, startup and share valuations aligned with Companies Act, Income Tax Rule 11UA, FEMA pricing guidelines and commercial fundraising needs.",
    overview:
      "Whether you are raising seed or institutional equity, transferring shares between residents and non-residents, granting ESOPs, restructuring a family business or settling a shareholder exit, a rigorous, defensible valuation protects you from regulatory scrutiny and commercial mispricing. We handle financial modelling, methodology selection (DCF, NAV, Market Multiples) and coordinate IBBI Registered Valuer / Merchant Banker sign-offs where statutorily required.",
    overviewParagraphs: [
      "In India, business and share valuations are not just commercial negotiation tools — they are strict statutory prerequisites across three intersecting laws: the Companies Act, 2013 (Sections 62 & 247 for preferential/private placements), the Income Tax Act (Rule 11UA & Section 56(2)(x) for unlisted share transfers and ESOP perquisite valuation), and RBI FEMA (Pricing Guidelines for cross-border FDI allotments, FC-TRS transfers and ODI investments).",
      "Using the wrong valuer category or an unsupported DCF projection can trigger AD Bank rejections on RBI FIRMS, Income Tax additions under Section 56(2)(x) or MCA scrutiny. Our team handles financial modelling, assumption benchmarking and seamless coordination with IBBI Registered Valuers and SEBI Category-I Merchant Bankers so one unified, defensible valuation satisfies every applicable regulator."
    ],
    authority: "Companies Act (IBBI Registered Valuer), Income Tax (Rule 11UA) & RBI (FEMA)",
    timeline: "5–10 working days",
    benefits: [
      "Statutorily compliant valuation reports under Companies Act, Income Tax Rule 11UA and FEMA",
      "Sound financial modelling using DCF (Discounted Cash Flow), NAV and Comparable Multiples",
      "Defensible assumptions built to withstand Income Tax scrutiny, RBI AD Bank review and investor diligence",
      "End-to-end coordination with IBBI Registered Valuers and SEBI Category-I Merchant Bankers where mandated",
      "Clear commercial advisory for fundraising negotiations, ESOP pricing, M&A and family buyouts",
    ],
    eligibility: [
      "Startups and Private Limited Companies issuing fresh equity, CCPS, CCDs or ESOPs",
      "Shareholders executing domestic or cross-border (NRI / foreign investor) share transfers",
      "Businesses undergoing mergers, demergers, slump sales, acquisitions or partner exits",
    ],
    documents: [
      "Audited financial statements for the last 2–3 years and provisional balance sheet as on valuation date",
      "3-to-5-year financial projections with key business assumptions (for DCF valuation)",
      "Current cap table, shareholding pattern, MOA/AOA and terms of instruments (CCPS/CCD/ESOP)",
      "Purpose of valuation (FDI/ODI, Rule 11UA, Companies Act Section 62, commercial negotiation)",
    ],
    process: [
      {
        step: "Regulatory & Purpose Scoping",
        detail: "Identify the exact statutory framework (Companies Act, Rule 11UA, FEMA or commercial) and required signatory.",
      },
      {
        step: "Financial & Projection Review",
        detail: "Review historical financials, cap table and management projections for realism and consistency.",
      },
      {
        step: "Valuation Modelling & Methodology",
        detail: "Apply appropriate valuation methodologies (DCF, NAV, Multiples) and compute fair value per share.",
      },
      {
        step: "Draft Review & Signed Valuation Report",
        detail: "Walk you through the valuation range and deliver the final signed, compliance-ready Valuation Report.",
      },
    ],
    keyConsiderations: [
      {
        title: "90-Day Valuation Validity Window",
        detail: "Under FEMA Pricing Guidelines and Rule 11UA, a valuation report is generally valid for 90 days prior to the date of share allotment or transfer — time your valuation closely with closing."
      },
      {
        title: "Multiple Regulators = Single Coordinated Exercise",
        detail: "A foreign VC investing in an Indian Private Limited Company triggers BOTH Companies Act (IBBI Registered Valuer) AND FEMA (CA / Merchant Banker) valuation rules — we coordinate both simultaneously so per-share values align."
      }
    ],
    customSections: [
      {
        heading: "Who Must Sign Your Valuation Report? (Indian Regulatory Matrix)",
        bullets: [
          { label: "Companies Act, 2013 (Sec 62 / Preferential Allotment)", text: "Must be signed by an IBBI-registered Valuer (Securities or Financial Assets)." },
          { label: "RBI FEMA (FDI FC-GPR / FC-TRS & ODI)", text: "Must be signed by a Practising Chartered Accountant, SEBI-registered Category-I Merchant Banker or Practising Cost Accountant." },
          { label: "Income Tax (Rule 11UA / ESOP Perquisite)", text: "NAV valuations can be certified by a CA; DCF valuations and ESOP FMV certificates require a SEBI-registered Category-I Merchant Banker." }
        ]
      },
      {
        heading: "Common Valuation Methodologies Used",
        bullets: [
          { label: "Discounted Cash Flow (DCF)", text: "Projects future free cash flows discounted at WACC — preferred for growth startups, SaaS and high-margin service companies." },
          { label: "Net Asset Value (NAV)", text: "Values fair market value of assets minus liabilities — commonly used for holding companies, real estate entities and asset-heavy businesses." },
          { label: "Comparable Company / Transaction Multiples", text: "Benchmarks EV/EBITDA, EV/Revenue or P/E multiples against listed peers and recent industry deals." }
        ]
      }
    ],
    postCompliance: [
      "Attach to Statutory Filings: File the Valuation Report with MCA (PAS-3 / MGT-14) and RBI FIRMS (FC-GPR / FC-TRS) within statutory windows."
    ],
    faqs: [
      {
        question: "Who is authorised to sign a Valuation Report in India?",
        answer:
          "It depends on the law: Companies Act share allotments require an IBBI Registered Valuer; Income Tax Rule 11UA DCF valuations and ESOP FMV certificates require a SEBI-registered Category-I Merchant Banker (while NAV can be certified by a CA); and FEMA FDI/ODI valuations can be certified by a Practising CA, Cost Accountant or Merchant Banker.",
      },
      {
        question: "Which valuation method is best for an early-stage startup?",
        answer:
          "Early-stage growth startups typically use the Discounted Cash Flow (DCF) method based on structured 5-year revenue and cash-flow projections, as historical asset book value rarely captures future growth potential.",
      },
      {
        question: "How long is a Valuation Report valid for share allotment or transfer?",
        answer:
          "Under FEMA and Income Tax Rule 11UA norms, the valuation date should generally not be more than 90 days prior to the date of share allotment or transfer.",
      },
    ],
  },
  {
    slug: "net-worth-certificate",
    title: "Net Worth Certificate",
    categorySlug: "others",
    tagline:
      "UDIN-verified CA-certified statement of your total assets and liabilities — for visa, bank loan, GIFT City investment, tender or immigration needs.",
    overview:
      "A Net Worth Certificate certified by a Practising Chartered Accountant summarises your total assets (immovable property, bank balances, shares, mutual funds, FDs, gold and overseas assets) minus total liabilities as on a specific date. Submit your details directly through our guided online Net Worth Certificate form.",
    authority: "ICAI Practising Chartered Accountants (UDIN Verified)",
    timeline: "2–3 working days",
    benefits: [
      "Certified by our ICAI Practising Chartered Accountant partners with UDIN",
      "Covers both domestic Indian assets and foreign assets in your preferred currency",
      "Accepted for embassies/visas, bank loans, GIFT City onboarding, tenders and immigration",
      "Simple guided online form to submit your asset and liability details",
    ],
    eligibility: [
      "Resident individuals, NRIs, business owners, HUF members and visa/immigration applicants",
    ],
    documents: [
      "PAN, Aadhaar / Passport copy",
      "Latest bank statements, FD receipts, demat/mutual fund statements and property valuation/purchase proofs",
      "Loan outstanding statements and credit liabilities as on the valuation date",
    ],
    process: [
      {
        step: "Submit Details Online",
        detail: "Fill in your asset and liability details through our dedicated online Net Worth Certificate form.",
      },
      {
        step: "Document Verification",
        detail: "Our team verifies supporting statements and reconciles net worth calculations.",
      },
      {
        step: "UDIN Certification & Delivery",
        detail: "Receive your signed, UDIN-verified CA Net Worth Certificate.",
      },
    ],
    faqs: [
      {
        question: "Can foreign assets be included in my Net Worth Certificate?",
        answer:
          "Yes. Our online form supports both Indian and foreign assets/liabilities across multiple currencies.",
      },
    ],
    customRoute: true,
  },
  {
    slug: "cma-data",
    title: "CMA Data (Credit Monitoring Arrangement)",
    categorySlug: "others",
    tagline:
      "Bank-compliant 7-statement CMA Data & financial projections for working-capital CC/OD limits, term loans, MSME credit and annual bank renewals.",
    overview:
      "Credit Monitoring Arrangement (CMA) Data is a standardised set of financial statements and multi-year projections mandated by Indian banks and NBFCs (following RBI guidelines) before sanctioning or renewing Cash Credit (CC), Overdraft (OD), working-capital limits or term loans. We prepare realistic, ratio-tested CMA Data reconciled cleanly with your audited accounts and GST returns.",
    overviewParagraphs: [
      "Whenever a business approaches a public-sector bank, private bank or NBFC in India for a fresh Term Loan, Cash Credit (CC) / Overdraft (OD) working-capital limit, machinery finance, CGTMSE MSME loan or annual renewal/enhancement of existing credit facilities, the bank credit appraisal team mandates a structured Credit Monitoring Arrangement (CMA) Report.",
      "Prepared in the RBI-standardised 7-statement format, CMA Data bridges your past 2–3 years of audited performance with 3–5 years of realistic financial projections — demonstrating fund flow, Maximum Permissible Bank Finance (MPBF), working-capital cycle and debt-repayment capacity (DSCR) so your loan proposal clears credit committee scrutiny smoothly."
    ],
    authority: "Commercial Banks, NBFCs & RBI Lending Assessment Norms",
    timeline: "3–7 working days",
    benefits: [
      "RBI-compliant 7-statement CMA report structured specifically for Indian bank credit appraisal teams",
      "Optimised working-capital & MPBF assessment (Turnover Method / Tandon Committee Method II) aligned with your actual cash cycle",
      "Pre-checks critical banking benchmarks — Current Ratio, DSCR, TOL/TNW and Interest Coverage Ratio",
      "Reconciled against audited Balance Sheets, ITRs and GSTR-1/3B turnover to prevent bank query rejections",
      "Can be paired seamlessly with a Detailed Project Report (DPR) for greenfield/expansion term loans"
    ],
    eligibility: [
      "Proprietorships, Partnership Firms, LLPs, Private Limited Companies and MSMEs applying for bank loans or CC/OD limits",
      "Existing borrowers undergoing annual working-capital renewal or limit enhancement"
    ],
    documents: [
      "Audited Financial Statements (Balance Sheet, P&L, Schedules & Tax Audit Report) for the last 2–3 years",
      "Provisional financials / Trial Balance for the current financial year to date",
      "Last 12 months' GSTR-1 / GSTR-3B turnover summary and bank statements",
      "Existing loan sanction letters, repayment schedules and collateral details (if any)",
      "Proposed loan amount, interest rate assumption, capex quotations and revenue growth plans"
    ],
    process: [
      {
        step: "Historical Financial & GST Reconciliation",
        detail: "Verify past 2–3 years' audited accounts, existing debt schedules and GST turnover consistency."
      },
      {
        step: "Projection & Working-Capital Modelling",
        detail: "Model realistic 3–5 year sales, margins, debtor/creditor/inventory holding days and capex schedules."
      },
      {
        step: "7-Statement CMA Compilation & Ratio Check",
        detail: "Generate all 7 RBI-format CMA statements and stress-test Current Ratio, DSCR and TOL/TNW ratios."
      },
      {
        step: "Bank Submission & Credit-Team Query Support",
        detail: "Deliver CA-certified CMA Data (with editable Excel + PDF pack) and assist with bank appraisal clarifications."
      }
    ],
    keyConsiderations: [
      {
        title: "Key Ratios Every Bank Credit Manager Checks",
        detail: "Banks closely track Current Ratio (ideally ≥ 1.33), Debt Service Coverage Ratio (DSCR ≥ 1.50 for term loans), Total Outside Liabilities to Tangible Net Worth (TOL/TNW ≤ 3:1) and realistic debtor/inventory days."
      },
      {
        title: "GST Turnover Must Align With Projected Base Year",
        detail: "Bank credit teams routinely cross-verify your provisional current-year sales in CMA Data against filed GSTR-1 and GSTR-3B returns — unexplained gaps delay sanctioning."
      }
    ],
    customSections: [
      {
        heading: "The 7 Mandatory Statements Included in a Standard CMA Report",
        bullets: [
          { label: "Form I — Particulars of Existing & Proposed Limits", text: "Summary of current fund-based/non-fund-based limits and proposed fresh/enhanced facilities." },
          { label: "Form II — Operating Statement (P&L)", text: "Historical, provisional and projected revenue, cost of goods sold, EBITDA, interest, depreciation and net profit." },
          { label: "Form III — Analysis of Balance Sheet", text: "Year-wise classification of net worth, term liabilities, current liabilities, fixed assets and current assets." },
          { label: "Form IV — Comparative Statement of Current Assets & Liabilities", text: "Detailed working-capital holding norms (raw material, WIP, finished goods, receivables and payables days)." },
          { label: "Form V — Computation of Maximum Permissible Bank Finance (MPBF)", text: "Determines eligible working-capital drawing limit under Nayak Committee (Turnover Method) or Tandon Committee norms." },
          { label: "Form VI — Fund Flow Statement", text: "Tracks long-term vs short-term sources and uses of funds to confirm no diversion of short-term funds into long-term assets." },
          { label: "Form VII — Key Financial Ratio Analysis", text: "Current Ratio, Quick Ratio, DSCR, Debt-Equity, TOL/TNW, Net Profit Margin and Interest Coverage Ratio." }
        ]
      }
    ],
    postCompliance: [
      "Annual Renewal Readiness: Refresh CMA Data alongside your finalised annual accounts each year to ensure uninterrupted CC/OD limit renewals."
    ],
    faqs: [
      {
        question: "When is CMA Data mandatory for a bank loan?",
        answer:
          "Almost all Indian banks and NBFCs require CMA Data for working-capital CC/OD limits, MSME term loans, limit enhancements and annual credit renewals (especially for proposals above ₹25 lakh–₹50 lakh, though many banks request it even for smaller MSME facilities)."
      },
      {
        question: "What is the difference between CMA Data and a Project Report (DPR)?",
        answer:
          "CMA Data is the standardised 7-sheet numerical financial appraisal package focused on ratios and MPBF, whereas a Detailed Project Report (DPR) adds narrative business background, promoter profile, market analysis, technical feasibility and project implementation timeline alongside the CMA sheets."
      },
      {
        question: "Can a newly started business without 2 years of audited financials get CMA Data prepared?",
        answer:
          "Yes. For a new venture or greenfield unit, CMA Data is prepared using the opening capital/project cost structure and realistic 5-year projections backed by capex quotes and business assumptions."
      },
      {
        question: "Will you support us if the bank asks for minor adjustments in CMA assumptions?",
        answer:
          "Yes. Bank credit officers occasionally request tweaks to interest rates, moratorium periods or holding days during appraisal — we handle those revisions promptly."
      }
    ]
  },
];
