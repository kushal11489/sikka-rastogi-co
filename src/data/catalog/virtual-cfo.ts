import type { CatalogCategory, CatalogService } from "./types";

export const virtualCfoCategory: CatalogCategory = {
  slug: "virtual-cfo",
  label: "Virtual CFO",
  heading: "Virtual CFO & Financial Advisory Services",
  description:
    "Senior Chartered Accountant-led financial leadership for growing businesses — covering bookkeeping and accounting, monthly MIS reporting, strategic planning, business advisory and fundraising support without the overhead of a full-time CFO.",
  dropdownColumns: 1,
  faqs: [
    {
      question: "When should a business hire a Virtual CFO?",
      answer:
        "Growing startups, MSMEs and family businesses benefit from a Virtual CFO once monthly transactions scale up, cash-flow visibility becomes critical, or management is preparing for bank credit, investor fundraising or multi-location expansion.",
    },
    {
      question: "How is a Virtual CFO different from routine bookkeeping?",
      answer:
        "Bookkeeping records historical transactions accurately, whereas a Virtual CFO turns those numbers into forward-looking decisions — cash-flow forecasting, unit economics, budgeting, internal controls, investor reporting and strategic planning.",
    },
    {
      question: "Can we combine Bookkeeping, MIS Reporting and Virtual CFO advisory under one engagement?",
      answer:
        "Yes. Combining day-to-day accounting with monthly MIS and partner-level CFO reviews ensures your financial data is clean, timely and directly decision-ready.",
    },
  ],
};

export const virtualCfoServices: CatalogService[] = [
  {
    slug: "bookkeeping-and-accounting",
    title: "Book Keeping and Accounting",
    categorySlug: "virtual-cfo",
    tagline:
      "Accurate, audit-ready day-to-day bookkeeping, ledger reconciliations and financial statement preparation on Tally, Zoho Books or QuickBooks.",
    overview:
      "Clean, up-to-date books of accounts form the backbone of every compliant and well-managed business. Our team manages voucher entry, bank and payment-gateway reconciliations, accounts payable/receivable tracking, GST/TDS ledger matching and periodic trial balance closures so you always have an accurate picture of your financial position.",
    overviewParagraphs: [
      "Under Section 128 of the Companies Act, 2013 and Section 44AA of the Income Tax Act, 1961, companies, LLPs and businesses above statutory thresholds must maintain accurate, accrual-based books of accounts with an unbroken audit trail (MCA Audit Trail / Edit Log mandate for companies). Beyond statutory compliance, clean monthly bookkeeping is what enables real-time profitability visibility, clean GST/TDS reconciliations and frictionless statutory audits.",
      "Our Chartered Accountancy team runs disciplined monthly closing cycles — reconciling every bank account, credit card, Razorpay/Stripe/marketplace payout, vendor ledger, customer receivable and statutory GST/TDS account — so your Trial Balance is audit-ready every single month, not scrambled together in September."
    ],
    authority: "ICAI Accounting Standards (AS / Ind AS), Companies Act Sec 128 & Income Tax Sec 44AA",
    timeline: "Ongoing (Weekly / Monthly closing cycles)",
    benefits: [
      "Audit-ready monthly books reconciled with banks, payment gateways, GSTN and TRACES",
      "MCA-compliant Edit Log / Audit Trail configuration on TallyPrime, Zoho Books or QuickBooks",
      "Clear receivables and payables ageing preventing overdue customer leakage and MSME Section 43B(h) disallowances",
      "Eliminates year-end audit surprises, unadjusted suspense accounts and costly restatements",
      "Partner-level CA review ensuring accurate capitalisation, depreciation, accruals and revenue recognition"
    ],
    eligibility: [
      "Startups, SaaS companies, D2C/e-commerce brands, agencies and service firms",
      "Private Limited Companies, OPCs, LLPs, Partnership Firms and Proprietorships",
      "Indian Subsidiaries of foreign companies requiring structured monthly/quarterly group close"
    ],
    documents: [
      "Monthly bank statements, corporate credit card statements and payment gateway / marketplace settlement reports",
      "Sales invoices, credit notes, vendor purchase bills, expense claims and payroll registers",
      "Filed GST returns, TDS challans, loan amortisation schedules and fixed-asset invoices",
      "Existing Tally / Zoho Books / QuickBooks backup and prior-year audited Trial Balance (if migrating)"
    ],
    process: [
      {
        step: "Chart of Accounts & Edit-Log Setup",
        detail: "Design a clean, management-friendly Chart of Accounts with MCA Audit Trail compliance and cloud document workflows."
      },
      {
        step: "Transaction Recording & Multi-Channel Reconciliations",
        detail: "Record vouchers accurately and reconcile bank feeds, gateways (Razorpay/Stripe/Amazon), AR/AP and GST/TDS ledgers."
      },
      {
        step: "Monthly Close & Accruals",
        detail: "Book monthly provisions, prepaid amortisations, depreciation and payroll entries by the 10th of each month."
      },
      {
        step: "Partner Review & Financial Pack",
        detail: "Deliver clean monthly Trial Balance, Balance Sheet and Profit & Loss ready for MIS and statutory/tax audits."
      }
    ],
    keyConsiderations: [
      {
        title: "MCA Audit Trail (Edit Log) Mandate for Companies",
        detail: "Every company using accounting software must use software with an active, non-editable Audit Trail (Edit Log) recording every creation, edit or deletion — statutory auditors must report on this in their Audit Report."
      },
      {
        title: "MSME Vendor Tagging for Section 43B(h)",
        detail: "Tagging Micro & Small Udyam vendors inside your accounting software lets you track the 15/45-day payment window proactively so year-end tax disallowances never happen."
      }
    ],
    customSections: [
      {
        heading: "What Clean Monthly Bookkeeping Covers vs Year-End Catch-Up",
        bullets: [
          { label: "Monthly Disciplined Close", text: "Real-time cash visibility, zero GSTR-2B ITC mismatches, timely TDS deduction before payment, clean AR collections and smooth statutory audits." },
          { label: "Year-End Catch-Up Risks", text: "Missed TDS (30% expense disallowance under Sec 40(a)(ia)), unreconciled GSTR-2B notices, overdue MSME payables (Sec 43B(h)) and delayed bank loan renewals." },
          { label: "Software Platforms Supported", text: "TallyPrime (with Edit Log), Zoho Books, QuickBooks Online, Xero and Busy — including clean migration from spreadsheets or legacy systems." }
        ]
      }
    ],
    postCompliance: [
      "8-Year Record Retention: Companies must preserve books of accounts and supporting vouchers for at least 8 financial years under Section 128(5) of the Companies Act (and 6–8 years under GST/Income Tax)."
    ],
    faqs: [
      {
        question: "Which accounting software platforms do you work with?",
        answer:
          "We work across TallyPrime (with Edit Log), Zoho Books, QuickBooks, Xero and Busy, and help you select or migrate to the right platform for your business."
      },
      {
        question: "Can bookkeeping be handled completely remotely?",
        answer:
          "Yes. Clients share invoices and bank statements digitally via cloud folders or software access, and we run structured monthly close reviews over video call."
      },
      {
        question: "Do you handle e-commerce marketplace reconciliations (Amazon, Flipkart, Razorpay)?",
        answer:
          "Yes. We reconcile order-level sales, TCS/TDS deductions, marketplace commissions, returns and bank settlements cleanly against GST returns."
      },
      {
        question: "Can you clean up messy backlog books from earlier quarters or financial years?",
        answer:
          "Yes. We routinely perform backlog accounting cleanup, ledger scrutiny and GST/TDS/bank reconciliation before taking over regular monthly bookkeeping."
      }
    ]
  },
  {
    slug: "mis-reporting",
    title: "MIS Reporting",
    categorySlug: "virtual-cfo",
    tagline:
      "Decision-ready monthly Management Information System (MIS) dashboards, cash-flow forecasts, variance analysis and board packs.",
    overview:
      "Standard statutory accounts tell you what happened months ago; structured MIS Reporting tells leadership what is happening right now. Drawing on our partners' corporate FP&A and banking experience, we build monthly P&L, cash-flow, margin, budget-vs-actual and KPI reports tailored to how founders, management and investors make decisions.",
    overviewParagraphs: [
      "Statutory financial statements are built for tax authorities and ROC — not for running a business week to week. Management Information System (MIS) Reporting transforms raw accounting and operational data into clear, visual monthly intelligence showing where cash is going, which products or clients actually generate margin, and how performance tracks against your annual budget.",
      "Drawing directly on our partners' corporate finance, FP&A and banking industry experience, we design customised MIS packs — from SaaS ARR/burn/runway dashboards and D2C unit-economics reports to multi-branch manufacturing/trading P&Ls — delivered consistently within 7–10 days of every month-end."
    ],
    authority: "Executive Management, Board of Directors & Investor Reporting",
    timeline: "Monthly / Quarterly (delivered within 7–10 days of month-end)",
    benefits: [
      "Clear monthly visibility into revenue growth, gross margins, EBITDA and cash runway",
      "Budget vs Actual variance analysis highlighting cost overruns before they erode profits",
      "Rolling 13-week / 12-month cash-flow forecasting to eliminate surprise liquidity crunches",
      "Segment-wise profitability by product line, service vertical, branch or key client",
      "Credible, institutional-grade monthly board and investor update packs"
    ],
    eligibility: [
      "Scaling startups and funded companies reporting monthly KPIs to boards, angels or VCs",
      "MSMEs, manufacturers, agencies and multi-unit family businesses seeking professional financial visibility",
      "Businesses preparing for bank credit limits, private equity or strategic exits"
    ],
    documents: [
      "Monthly closed Trial Balance and ledger extracts from accounting software",
      "Operational KPI data (sales pipeline, inventory levels, headcount, utilisation or orders)",
      "Annual operating budget / targets (or we help construct your baseline budget)"
    ],
    process: [
      {
        step: "KPI & Cost-Centre Architecture",
        detail: "Identify the 8–12 financial and operational metrics that truly drive your business model and configure cost centres."
      },
      {
        step: "Automated Data Pipeline",
        detail: "Standardise monthly data extraction from Tally / Zoho Books and operational trackers so reporting is repeatable."
      },
      {
        step: "Monthly MIS & Commentary Pack",
        detail: "Compile executive summary, P&L vs Budget, Cash Flow, AR/AP ageing, unit economics and CA variance commentary."
      },
      {
        step: "Monthly Leadership Review",
        detail: "Conduct a focused partner review call walking founders/promoters through insights, risks and next-month actions."
      }
    ],
    keyConsiderations: [
      {
        title: "Accrual Discipline Makes MIS Reliable",
        detail: "Cash-basis numbers distort monthly margins whenever annual expenses or quarterly bills hit in a single month. Proper monthly accruals and revenue recognition make MIS comparisons genuinely meaningful."
      },
      {
        title: "Working Along With In-House Accountants",
        detail: "Even if you already employ an internal accountant, our partner-led MIS review adds independent scrutiny, FP&A depth and executive-ready presentation."
      }
    ],
    customSections: [
      {
        heading: "What a Typical Monthly MIS Pack Includes",
        bullets: [
          { label: "Executive Dashboard", text: "One-page snapshot of Revenue, Gross Margin, EBITDA, Net Cash Balance, Burn/Runway and Top Red Flags." },
          { label: "Monthly & YTD P&L vs Budget", text: "Line-by-line comparison against budget and prior year with root-cause variance commentary." },
          { label: "Cash Flow & Working Capital", text: "Operating vs investing/financing cash flows, Debtor Days (DSO), Creditor Days (DPO) and Inventory Days." },
          { label: "Receivables & Payables Ageing", text: "Overdue customer collections tracker and MSME vendor payment alerts (Section 43B(h))." },
          { label: "Industry-Specific KPIs", text: "SaaS (MRR/ARR, CAC, LTV, Churn), D2C (Contribution Margin, ROAS, RTO%), or Services (Billable Utilisation & Client Margins)." }
        ]
      }
    ],
    postCompliance: [
      "Quarterly Re-Forecasting: Refresh full-year projections every quarter based on YTD actuals and updated hiring/capex plans."
    ],
    faqs: [
      {
        question: "What does a typical monthly MIS pack include?",
        answer:
          "An Executive Summary, Monthly & YTD P&L vs Budget, Cash Flow & Runway Statement, Receivables/Payables Ageing, Segment/Unit Economics and Key Action Items."
      },
      {
        question: "Can you build MIS reports if our books are maintained by an in-house accountant?",
        answer:
          "Yes. We work smoothly alongside your in-house accounting staff, reviewing their monthly close and transforming the Trial Balance into an executive MIS pack."
      },
      {
        question: "How soon after month-end is the MIS report delivered?",
        answer:
          "Once monthly closing routines are established, MIS packs are typically delivered within 7 to 10 working days after month-end."
      },
      {
        question: "Can MIS packs be formatted for our angel investors or VC board?",
        answer:
          "Yes. We tailor investor-ready monthly/quarterly packs matching standard VC/board reporting formats."
      }
    ]
  },
  {
    slug: "strategic-planning",
    title: "Strategic Planning",
    categorySlug: "virtual-cfo",
    tagline:
      "Annual operating budgets, 3-to-5-year financial models, scenario planning and capital allocation strategy led by senior CAs.",
    overview:
      "Sustainable growth requires aligning commercial ambitions with financial reality. We partner with founders and promoters to build structured annual budgets, multi-year financial projections, pricing and margin models, working-capital plans and expansion feasibility assessments so every strategic move is backed by solid numbers.",
    overviewParagraphs: [
      "Growing businesses rarely fail from lack of ambition — they stumble when rapid hiring, capital expenditure, credit sales or new product launches outpace working-capital reality. Strategic financial planning translates your business vision into concrete, driver-based budgets and multi-year financial models.",
      "We work closely with founders and promoters to test assumptions before money is spent: evaluating pricing elasticity, unit economics, break-even timelines, debt vs equity trade-offs and expansion ROI across best-case, base-case and downside scenarios."
    ],
    authority: "Executive Management & Board Advisory",
    timeline: "2–4 weeks (initial annual/3-year plan) + quarterly recalibration",
    benefits: [
      "Integrated 3-statement (P&L, Balance Sheet, Cash Flow) driver-based financial models",
      "Best-case, base-case and downside sensitivity testing before committing capital or headcount",
      "Clear break-even, payback period and IRR/NPV evaluation for new projects, branches or capex",
      "Department-wise annual operating budgets with quarterly accountability reviews"
    ],
    eligibility: [
      "Promoters and founders planning new verticals, geographic expansion, capex or restructuring",
      "Family businesses shifting from intuition-led decisions to budget-driven corporate management",
      "Startups mapping 18–36 month cash runway, hiring milestones and profitability paths"
    ],
    documents: [
      "Historical financial statements (last 2–3 years, if available) and current Trial Balance",
      "Current pricing structure, unit cost breakdowns and customer acquisition/sales assumptions",
      "Planned hiring roadmap, capital expenditure and credit/inventory cycles"
    ],
    process: [
      {
        step: "Commercial & Unit-Economics Discovery",
        detail: "Deep-dive into revenue drivers, margin leaks, working-capital bottlenecks and competitive positioning."
      },
      {
        step: "Integrated Model & Annual Budget Build",
        detail: "Construct linked P&L, Balance Sheet and Cash Flow models with transparent driver assumptions."
      },
      {
        step: "Scenario & Cash-Runway Stress Testing",
        detail: "Model downside revenue delays, margin compression or interest-rate shifts to protect liquidity."
      },
      {
        step: "Execution Targets & Quarterly Reviews",
        detail: "Roll out department targets and review actuals vs plan every quarter."
      }
    ],
    keyConsiderations: [
      {
        title: "Profitability vs Cash Flow Trap",
        detail: "Fast-growing B2B businesses can show strong P&L profits while running out of cash due to 90-day customer credit or inventory build-up. Linking Balance Sheet working-capital drivers into your budget prevents cash crunches."
      }
    ],
    customSections: [
      {
        heading: "Key Strategic Decisions We Help Model",
        bullets: [
          { label: "New Vertical / Branch Feasibility", text: "Capex, ramp-up burn, break-even point and payback period before signing leases or hiring teams." },
          { label: "Pricing & Margin Restructuring", text: "Quantifying how discounting, SKU mix or vendor renegotiation impacts bottom-line EBITDA." },
          { label: "Capital Allocation (Debt vs Equity)", text: "Evaluating working-capital CC/OD limits, term loans vs equity dilution and Debt Service Coverage Ratio (DSCR)." }
        ]
      }
    ],
    postCompliance: [
      "Quarterly Plan-vs-Actual Review: Recalibrate budgets every quarter so strategic plans stay live and actionable all year."
    ],
    faqs: [
      {
        question: "How is Strategic Planning useful for an already profitable MSME?",
        answer:
          "Even profitable businesses face cash traps during expansion, inventory build-up or credit sales. Strategic planning optimises working capital, tax efficiency and return on capital employed (ROCE)."
      },
      {
        question: "Can the financial model we build also be used for bank loans or investors?",
        answer:
          "Yes. Because our models are fully integrated 3-statement models grounded in historical actuals, they adapt seamlessly into investor decks or bank CMA projections."
      },
      {
        question: "How often should a business update its strategic financial plan?",
        answer:
          "We recommend building a comprehensive Annual Operating Plan before each financial year (February–March) and conducting structured quarterly recalibration reviews."
      }
    ]
  },
  {
    slug: "business-advisory",
    title: "Business Advisory",
    categorySlug: "virtual-cfo",
    tagline:
      "Practical, numbers-led CA advisory on entity structuring, internal controls, cost optimisation, profitability and commercial decisions.",
    overview:
      "Beyond compliance, businesses face high-stakes operational and structural decisions every quarter — from redesigning internal financial controls and vendor contracts to evaluating entity restructuring, pricing changes, working-capital optimisation or pre-transaction due diligence. Our partners bring combined corporate industry and CA practice experience to deliver candid, actionable business advice.",
    overviewParagraphs: [
      "Every growing enterprise reaches inflection points where routine compliance is not enough — whether plugging revenue leakage through stronger internal controls, structuring a joint venture or new subsidiary tax-efficiently, reviewing commercial contracts before signing, or diagnosing why rising sales are not translating into bank cash.",
      "Our partners combine decades of hands-on corporate finance and banking leadership with practising Chartered Accountancy depth — giving promoters an objective, financially rigorous sounding board that evaluates every decision through commercial, Income Tax, GST, Companies Act and FEMA lenses simultaneously."
    ],
    authority: "ICAI Chartered Accountants & Virtual CFO Practice",
    timeline: "Focused project engagements or ongoing advisory retainer",
    benefits: [
      "Direct partner-level guidance blending corporate finance industry experience and regulatory depth",
      "Designs practical internal controls, approval matrices and SOPs that prevent fraud and leakage",
      "Tax- and FEMA-efficient entity structuring for new verticals, JVs, spin-offs or group holdings",
      "Independent pre-transaction financial review and due-diligence readiness"
    ],
    eligibility: [
      "MSMEs, family-owned enterprises, growth startups and mid-sized corporates",
      "Promoters seeking an independent financial advisor for high-impact commercial or structural decisions"
    ],
    documents: [
      "Recent financial statements, Trial Balance and management reports",
      "Brief on current organisational structure, workflows or specific commercial proposal under review",
      "Relevant agreements, term sheets or regulatory context"
    ],
    process: [
      {
        step: "Diagnostic & Problem Scoping",
        detail: "Pinpoint the core commercial challenge, financial blind spots and desired business outcome."
      },
      {
        step: "Multi-Angle Financial & Regulatory Review",
        detail: "Evaluate profitability, cash flow, Income Tax, GST, MCA and FEMA impact side by side."
      },
      {
        step: "Clear Recommendations & Trade-Offs",
        detail: "Present quantified options, risks and an implementation sequence without unnecessary jargon."
      },
      {
        step: "Hands-On Implementation Support",
        detail: "Support your internal team in rolling out SOPs, restructuring or contract updates."
      }
    ],
    keyConsiderations: [
      {
        title: "Commercial Decisions Always Have Tax & Regulatory Ripples",
        detail: "A seemingly simple restructuring, inter-company loan or vendor agreement can inadvertently trigger Section 2(22)(e) deemed dividend, GST related-party valuation rules or MCA Section 185/186 restrictions — early advisory prevents expensive surprises."
      }
    ],
    customSections: [
      {
        heading: "Core Areas Covered Under Business Advisory",
        bullets: [
          { label: "Internal Financial Controls & SOPs", text: "Procure-to-pay, order-to-cash, inventory control, maker-checker banking limits and expense policies." },
          { label: "Working Capital & Cost Optimisation", text: "Credit policy design, receivables turnaround, vendor terms and fixed-vs-variable cost restructuring." },
          { label: "Entity & Group Structuring", text: "Evaluating LLP vs Private Limited conversion, holding-subsidiary design, JV structuring and demergers." },
          { label: "Pre-Deal & Due-Diligence Readiness", text: "Identifying historical tax/MCA/GST skeletons before entering an acquisition, merger or partner buyout." }
        ]
      }
    ],
    postCompliance: [
      "Periodic Control Audits: Review adherence to implemented SOPs and internal controls semi-annually as team size grows."
    ],
    faqs: [
      {
        question: "Can Business Advisory be engaged for a single specific project?",
        answer:
          "Yes. You can engage us for a focused one-off assignment (such as internal-control design, entity restructuring or pre-deal review) or on an ongoing Virtual CFO advisory basis."
      },
      {
        question: "How is Business Advisory different from a Statutory Audit?",
        answer:
          "A Statutory Audit verifies historical financial statements for legal compliance, whereas Business Advisory is forward-looking — focused on improving margins, cash flow, controls and strategic structure."
      },
      {
        question: "Do you advise on inter-company transactions and related-party compliance?",
        answer:
          "Yes. We help structure inter-company loans, management fees and shared services cleanly under Companies Act Sections 185/186/188, GST related-party rules and Income Tax / Transfer Pricing."
      }
    ]
  },
  {
    slug: "fundraising",
    title: "Fundraising & Debt Advisory",
    categorySlug: "virtual-cfo",
    tagline:
      "End-to-end financial readiness for equity fundraising and bank debt — financial models, CMA data, project reports, valuation coordination and due-diligence support.",
    overview:
      "Whether you are raising seed/Series A equity from investors or securing working-capital limits and term loans from banks, investor and lender scrutiny focuses heavily on financial hygiene and credible projections. We prepare bank-ready CMA data, Detailed Project Reports (DPR), investor financial models, data rooms and support you seamlessly through financial and tax due diligence.",
    overviewParagraphs: [
      "Raising capital — whether angel/VC equity or bank term loans and Cash Credit (CC/OD) working-capital limits — succeeds or stalls during financial due diligence. Investors and bank credit committees immediately test whether your historical accounts reconcile with GST/ITR, whether your projections and ratios (DSCR, Current Ratio, TOL/TNW) are realistic, and whether your cap table and MCA/FEMA filings are spotless.",
      "We prepare both sides of fundraising readiness: investor-grade 3-statement financial models, cap-table dilution scenarios and clean data rooms for equity rounds, AND bank-compliant Credit Monitoring Arrangement (CMA) data and Detailed Project Reports (DPR) for MSME and corporate debt proposals — followed by complete post-funding MCA (PAS-3/SH-7) and RBI (FC-GPR) execution."
    ],
    authority: "Banks, NBFCs, Angel/VC Investors & Regulatory Filings (MCA / RBI FEMA)",
    timeline: "2–6 weeks (readiness, modelling & documentation)",
    benefits: [
      "Investor-grade financial projections, unit economics and cap-table/dilution models",
      "Bank-compliant CMA Data and Detailed Project Reports (DPR) aligned with RBI lending norms",
      "Clean, indexed Financial, Tax & Secretarial Data Room preventing due-diligence delays or valuation cuts",
      "Coordination of statutory Valuation Reports (IBBI Registered Valuer / Merchant Banker / FEMA)",
      "Seamless post-closing execution of MCA (SH-7, PAS-3, MGT-14) and RBI (FC-GPR) filings"
    ],
    eligibility: [
      "Startups raising angel, pre-seed, seed, bridge or Series A/B equity or convertible (CCPS/CCD/iSAFE) rounds",
      "MSMEs and established businesses applying for bank term loans, CC/OD working capital, machinery finance or CGTMSE credit"
    ],
    documents: [
      "Audited financial statements for the last 2–3 years and provisional current-year financials",
      "Current cap table, shareholding pattern, MOA/AOA and existing loan sanction letters",
      "Business plan, revenue/cost assumptions, capex quotes and proposed fund utilisation",
      "Recent GST, Income Tax, TDS and ROC filings for pre-diligence hygiene review"
    ],
    process: [
      {
        step: "Pre-Fundraising Hygiene Diagnostic",
        detail: "Identify and clean up accounting, GST/TDS, cap-table or MCA compliance gaps before sharing numbers externally."
      },
      {
        step: "Financial Model / CMA Data & DPR",
        detail: "Build investor financial models & dilution tables (equity) or CMA Data & Project Report with key banking ratios (debt)."
      },
      {
        step: "Data Room & Due-Diligence Representation",
        detail: "Organise the financial/tax data room and answer investor, banker or diligence-team queries directly."
      },
      {
        step: "Closing & Statutory Allotment Filings",
        detail: "Coordinate statutory valuation, authorised capital increase (SH-7), private placement (PAS-4/PAS-3) and RBI FC-GPR (if foreign investor)."
      }
    ],
    keyConsiderations: [
      {
        title: "Equity Instrument Choice (Equity vs CCPS vs CCD)",
        detail: "Indian investors commonly use Compulsorily Convertible Preference Shares (CCPS) or Compulsorily Convertible Debentures (CCDs) for liquidation preference and anti-dilution — each carries distinct Companies Act Section 42/62, valuation and FEMA rules."
      },
      {
        title: "Key Ratios Banks Check in CMA Data",
        detail: "Banks scrutinise Current Ratio (typically ≥ 1.33), Debt Service Coverage Ratio (DSCR ≥ 1.5), Debt-Equity / TOL-to-TNW ratio and alignment between audited revenue and GSTR-1/3B turnover."
      }
    ],
    customSections: [
      {
        heading: "Equity Fundraising Readiness vs Bank Debt (CMA) Readiness",
        bullets: [
          { label: "Equity Fundraising Package", text: "3-to-5 year driver-based financial model, cohort/unit economics, pre- & post-money cap table, ESOP pool sizing, valuation coordination and due-diligence data room." },
          { label: "Bank Debt / Working Capital Package", text: "7-statement CMA Data (Operating Statement, Balance Sheet, MPBF / Working Capital Assessment, Fund Flow, Ratio Analysis), Detailed Project Report (DPR) and sanction-letter review." },
          { label: "Post-Funding Statutory Checklist", text: "Separate bank account for private placement money (Sec 42), Form PAS-3 within 15 days of allotment, stamped share certificates within 60 days, and RBI FC-GPR within 30 days (for foreign investors)." }
        ]
      }
    ],
    postCompliance: [
      "Section 42 Private Placement Compliance: Never utilise share application money before filing Form PAS-3 with MCA; complete allotment within 60 days of receipt."
    ],
    faqs: [
      {
        question: "Do you help with both equity fundraising and bank loans (CMA data)?",
        answer:
          "Yes. We support equity rounds (financial modelling, data room, due diligence, valuation coordination and post-round MCA/FEMA filings) as well as bank credit proposals (CMA data, Detailed Project Reports and working-capital assessments)."
      },
      {
        question: "What is CMA Data and why do banks require it?",
        answer:
          "Credit Monitoring Arrangement (CMA) Data is a standardised set of 7 financial statements showing past performance and future projections — banks use it to assess Maximum Permissible Bank Finance (MPBF) and repayment capacity (DSCR)."
      },
      {
        question: "Why is a pre-fundraising compliance audit important?",
        answer:
          "Unreconciled books, delayed ROC/TDS/GST filings or undocumented founder loans routinely delay funding closures or trigger valuation haircuts during investor due diligence."
      }
    ]
  }
];
