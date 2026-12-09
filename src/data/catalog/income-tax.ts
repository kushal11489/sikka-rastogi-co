import type { CatalogCategory, CatalogService } from "./types";

export const incomeTaxCategory: CatalogCategory = {
  slug: "income-tax",
  label: "Income Tax",
  heading: "Income Tax Filing, TDS & Advisory Services",
  description:
    "Comprehensive direct tax compliance and advisory for salaried individuals, professionals, NRIs, businesses, LLPs, companies and trusts — covering ITR filing, TDS returns, Form 15CA/15CB, TAN registration, revised returns and notice representation.",
  dropdownColumns: 1,
  faqs: [
    {
      question: "Which ITR form applies to me?",
      answer:
        "Salaried individuals typically file ITR-1 or ITR-2 (with capital gains/foreign assets); proprietors and professionals file ITR-3 or ITR-4 (presumptive); Partnership Firms and LLPs file ITR-5; Companies file ITR-6; and Charitable Trusts/NGOs file ITR-7.",
    },
    {
      question: "Do you handle Old vs New Tax Regime comparison before filing?",
      answer:
        "Yes. For every individual and HUF return, we compare tax liability under both the Old and New Tax Regimes along with eligible deductions and exemptions before finalising your return.",
    },
    {
      question: "Can you assist with foreign remittances and NRI income tax returns?",
      answer:
        "Yes. We specialise in NRI taxation, DTAA relief, capital gains on Indian property sales, lower TDS certificates and Form 15CA/15CB certifications.",
    },
  ],
};

export const incomeTaxServices: CatalogService[] = [
  {
    slug: "income-tax-filing",
    title: "Income Tax E-Filing (Individual & NRI)",
    categorySlug: "income-tax",
    tagline:
      "Accurate ITR-1, ITR-2 and NRI income tax return filing with AIS/TIS reconciliation and Old vs New Regime optimisation.",
    overview:
      "Filing an accurate Income Tax Return goes beyond uploading Form 16. We reconcile your Form 26AS, Annual Information Statement (AIS) and Taxpayer Information Summary (TIS), compute capital gains on shares, mutual funds or property, evaluate Old vs New Regime tax impact, and e-file your return cleanly to prevent defective-return notices.",
    overviewParagraphs: [
      "Under Section 139(1) of the Income Tax Act, 1961, salaried individuals, pensioners, investors, HUFs and Non-Resident Indians (NRIs) must file an accurate Income Tax Return whenever gross total income exceeds the basic exemption limit — or when mandatory triggers apply such as high bank deposits, electricity spend, foreign travel or holding foreign assets/ESOPs.",
      "Modern Income Tax processing at CPC Bengaluru cross-checks every line item against your Annual Information Statement (AIS), Taxpayer Information Summary (TIS) and Form 26AS. Leaving out savings interest, dividend credits, broker capital gains or overseas RSUs routinely triggers automated Section 143(1) demands or Section 139(9) defective-return notices.",
      "Our Chartered Accountants reconcile all bank, broker and employer statements, run a side-by-side Old vs New Tax Regime comparison, verify Schedule FA / DTAA disclosures and e-file your return cleanly so refunds process smoothly."
    ],
    authority: "Income Tax Department (CBDT)",
    timeline: "2–5 working days (statutory due date: 31st July annually)",
    benefits: [
      "Complete Form 26AS, AIS and TIS reconciliation before filing to avoid 143(1) mismatch demands",
      "Side-by-side Old vs New Tax Regime (Section 115BAC) computation before locking your choice",
      "Accurate capital gains (LTCG/STCG), ESOP/RSU, Schedule FA foreign asset and DTAA reporting",
      "Preserves carry-forward of capital losses for up to 8 years (only allowed on timely 31st July filing)",
      "Verified income proof essential for home loans, overseas visas and credit underwriting"
    ],
    eligibility: [
      "Salaried employees, pensioners, HUFs and retail investors",
      "Non-Resident Indians (NRIs) with taxable Indian income, property sales or excess TDS refund claims",
      "Resident individuals holding foreign bank accounts, foreign ESOPs/RSUs or overseas equities (mandatory even if income is below exemption limit)",
      "Individuals meeting Section 139(1) seventh-proviso mandatory filing triggers (high bank deposits, foreign travel > ₹2L, electricity bill > ₹1L, or TDS/TCS ≥ ₹25,000)"
    ],
    documents: [
      "PAN, Aadhaar and Income Tax e-filing portal credentials",
      "Form 16 (Part A & B) from all employers and salary breakup for the financial year",
      "Bank interest certificates, FD interest statements and dividend summaries",
      "Broker / CAMS / KFintech capital gains statements (equity, mutual funds, bonds) and property sale/purchase deeds",
      "Form 26AS, AIS and TIS statements",
      "Deduction proofs if evaluating Old Regime (80C, 80D, HRA rent receipts, home loan certificate, 80G Form 10BE)"
    ],
    process: [
      {
        step: "AIS, TIS & Form 26AS Reconciliation",
        detail: "Match all employer, bank, dividend and broker records against Income Tax portal data to spot discrepancies early."
      },
      {
        step: "ITR Form & Regime Selection",
        detail: "Select the exact applicable form (ITR-1 vs ITR-2) and compare net tax liability under Old vs New Tax Regimes."
      },
      {
        step: "Draft Computation & Tax Payment",
        detail: "Walk you through the draft computation and assist with self-assessment tax challan payment (if due)."
      },
      {
        step: "E-Filing & 30-Day E-Verification",
        detail: "Upload the return, complete Aadhaar OTP / net-banking e-verification (mandatory within 30 days) and deliver ITR-V."
      }
    ],
    keyConsiderations: [
      {
        title: "Schedule FA — Mandatory Foreign Asset Disclosure",
        detail: "Resident and Ordinarily Resident (ROR) taxpayers holding US stocks, employer RSUs/ESOPs or foreign bank accounts MUST disclose them in Schedule FA every year — non-disclosure carries a ₹10 lakh penalty under the Black Money Act."
      },
      {
        title: "30-Day E-Verification Rule",
        detail: "An e-filed ITR is treated as invalid unless e-verified within 30 days of uploading. Always complete e-verification immediately after filing."
      }
    ],
    customSections: [
      {
        heading: "Choosing Between ITR-1 (Sahaj) and ITR-2",
        bullets: [
          {
            label: "ITR-1 (Sahaj)",
            text: "For Resident Individuals with total income up to ₹50 lakh from salary/pension, one house property, other sources (interest) and limited exempt LTCG up to ₹1.25 lakh under Section 112A (no capital loss carry-forward, no foreign assets, no directorship)."
          },
          {
            label: "ITR-2",
            text: "Mandatory for NRIs/RNORs, company directors, unlisted equity holders, individuals with income above ₹50 lakh, multiple house properties, taxable capital gains (equity/property/mutual funds) or foreign assets/ESOPs."
          }
        ]
      },
      {
        heading: "Old Tax Regime vs New Tax Regime (Default Section 115BAC)",
        bullets: [
          {
            label: "New Tax Regime (Default)",
            text: "Lower progressive slab rates, higher Section 87A rebate and enhanced standard deduction (₹75,000 for salaried), without needing to lock funds into 80C/HRA/home-loan deductions."
          },
          {
            label: "Old Tax Regime (Opt-In)",
            text: "Higher slab rates but allows HRA, LTA, Section 80C (₹1.5L), 80D health insurance, Section 24(b) home loan interest (₹2L) and 80G donations — beneficial only when total eligible deductions cross the break-even threshold."
          }
        ]
      }
    ],
    postCompliance: [
      "Track CPC 143(1) Intimation: Verify that your processed intimation matches your filed return with zero erroneous demand.",
      "Pre-Validate Bank Account: Keep your primary Indian bank account pre-validated on the Income Tax portal for direct refund credit.",
      "Missed 31st July? A Belated Return (Sec 139(4)) can be filed up to 31st December with late fee under Section 234F (up to ₹5,000), though capital losses cannot be carried forward."
    ],
    faqs: [
      {
        question: "What is the due date for individual Income Tax Return filing?",
        answer:
          "For non-audit individual taxpayers (salaried, investors and NRIs), the statutory due date is 31st July following the end of the financial year."
      },
      {
        question: "Do I need to disclose foreign shares or employer RSUs in my ITR even if I didn't sell them?",
        answer:
          "Yes. Resident and Ordinarily Resident (ROR) taxpayers must disclose all foreign bank accounts, vested RSUs/ESOPs and overseas brokerage holdings in Schedule FA every year regardless of whether any sale occurred."
      },
      {
        question: "Can I switch between the Old and New Tax Regime every year?",
        answer:
          "Yes — salaried individuals and non-business taxpayers (ITR-1 / ITR-2) can choose the more beneficial regime afresh every single financial year (note that opting into the Old Regime requires filing on or before the 31st July due date)."
      },
      {
        question: "What happens if I miss the 31st July ITR filing deadline?",
        answer:
          "You can still file a Belated Return up to 31st December of the assessment year by paying a late fee under Section 234F (₹5,000, or ₹1,000 if total income is up to ₹5 lakh) plus Section 234A interest if tax is unpaid, and you lose the right to opt for the Old Regime or carry forward capital losses."
      }
    ]
  },
  {
    slug: "business-itr-filing",
    title: "Business ITR Filing (ITR-3 & ITR-4)",
    categorySlug: "income-tax",
    tagline:
      "Income Tax Return filing for proprietors, freelancers, consultants and professionals — covering presumptive (44AD/44ADA) and regular books.",
    overview:
      "Sole proprietors, consultants, doctors, architects, traders and freelancers must report business or professional income under ITR-3 (regular books of accounts / F&O / capital gains) or ITR-4 (presumptive taxation under Sections 44AD/44ADA). We prepare compliant financial statements, check Section 44AB tax audit applicability and file your return accurately.",
    overviewParagraphs: [
      "Proprietors, independent consultants, doctors, architects, IT freelancers, retail/wholesale traders and F&O traders report their business or professional profits using Form ITR-3 or Form ITR-4 (Sugam). Choosing between regular books of accounts and the Presumptive Taxation Scheme (Sections 44AD and 44ADA) directly determines your tax outflow, bookkeeping requirement and audit applicability.",
      "Because business receipts are tightly cross-checked against GST turnover (GSTR-1/3B), bank cash deposits and Section 194C/194J TDS credits in Form 26AS/AIS, clean reconciliation between your books, GST returns and ITR prevents costly scrutiny notices."
    ],
    authority: "Income Tax Department (CBDT)",
    timeline: "3–7 working days (due 31st July non-audit / 31st October tax audit)",
    benefits: [
      "Optimal evaluation between Presumptive Taxation (44AD/44ADA) and Regular Books (ITR-3)",
      "Clean Balance Sheet and Profit & Loss Statement preparation ready for bank loans and visas",
      "Three-way reconciliation of business turnover with GST returns, bank credits and Form 26AS/AIS",
      "Accurate Section 44AB tax audit check, Section 43B(h) MSME payment review and advance tax planning"
    ],
    eligibility: [
      "Sole proprietors, MSMEs, e-commerce sellers and retail/wholesale traders",
      "Specified professionals under Section 44AA (doctors, lawyers, engineers, architects, IT/technical consultants, interior decorators, accountants)",
      "F&O (Futures & Options) and intraday equity traders (treated as business income under ITR-3)"
    ],
    documents: [
      "PAN, Aadhaar and complete business & personal bank statements for the financial year",
      "Books of accounts / Tally / Zoho Books data or sales & business expense summary",
      "Filed GST returns (if GST-registered) and TDS certificates (Form 16A / 26AS / AIS)",
      "Loan statements, fixed asset purchase invoices (for depreciation) and deduction proofs"
    ],
    process: [
      {
        step: "Turnover & GST/26AS Reconciliation",
        detail: "Reconcile bank inflows, GST outward turnover and Form 26AS/AIS receipts."
      },
      {
        step: "Presumptive vs Regular Books Assessment",
        detail: "Compare Section 44AD/44ADA presumptive profit against actual audited/unaudited P&L and check Section 44AB audit triggers."
      },
      {
        step: "Financials, Tax Audit (if applicable) & Review",
        detail: "Finalise P&L, Balance Sheet and Tax Audit Report (Form 3CB-3CD if applicable) and share draft computation for sign-off."
      },
      {
        step: "ITR-3 / ITR-4 Filing & Verification",
        detail: "Submit Form 10-IEA (if opting for Old Regime with business income) and e-file/verify ITR-3 or ITR-4."
      }
    ],
    keyConsiderations: [
      {
        title: "Form 10-IEA Rule for Business Taxpayers",
        detail: "Unlike salaried individuals, taxpayers with business/professional income who wish to opt out of the default New Tax Regime must file Form 10-IEA before the 31st July/31st October due date — and can switch back to the New Regime only once in their lifetime."
      },
      {
        title: "5-Year Lock-In Under Section 44AD",
        detail: "If you opt for Section 44AD presumptive business taxation and opt out within the next 5 years, you become ineligible for 44AD for the subsequent 5 assessment years and may trigger mandatory tax audit."
      }
    ],
    customSections: [
      {
        heading: "Presumptive Taxation (44AD & 44ADA) vs Regular Books (ITR-3)",
        bullets: [
          {
            label: "Section 44AD (Small Businesses & Traders)",
            text: "Eligible resident businesses with turnover up to ₹2 crore (enhanced to ₹3 crore if cash receipts are ≤ 5%) can declare 6% of digital receipts and 8% of cash receipts (or higher) as net profit — exempt from detailed books and tax audit."
          },
          {
            label: "Section 44ADA (Specified Professionals & IT Freelancers)",
            text: "Eligible resident professionals with gross receipts up to ₹50 lakh (enhanced to ₹75 lakh if cash receipts are ≤ 5%) can declare 50% (or higher) as net taxable profit without maintaining detailed expense vouchers."
          },
          {
            label: "Regular Books & ITR-3",
            text: "Required if your actual profit margin is lower than 6%/8%/50%, if you trade F&O/intraday, if turnover crosses presumptive limits, or if you have capital gains/foreign assets alongside business income."
          }
        ]
      },
      {
        heading: "When Is Section 44AB Tax Audit Mandatory?",
        bullets: [
          { label: "General Business Threshold", text: "Turnover exceeds ₹1 crore (enhanced to ₹10 crore if BOTH cash receipts and cash payments do not exceed 5% of total receipts/payments)." },
          { label: "Professionals", text: "Gross professional receipts exceed ₹50 lakh (or ₹75 lakh under 44ADA digital threshold) or when declaring profit below 50% while total income exceeds basic exemption limit." },
          { label: "Tax Audit Due Date", text: "Form 3CB-3CD must be filed by 30th September and the corresponding ITR-3 by 31st October." }
        ]
      }
    ],
    postCompliance: [
      "Advance Tax: Presumptive taxpayers (44AD/44ADA) can pay 100% of advance tax in one instalment by 15th March; regular business taxpayers pay quarterly (15 Jun, 15 Sep, 15 Dec, 15 Mar).",
      "TDS Applicability: Once subject to Section 44AB tax audit in a financial year, an individual proprietor becomes liable to deduct TDS on applicable vendor/rent/professional payments in the next financial year."
    ],
    faqs: [
      {
        question: "Who can opt for Section 44ADA presumptive taxation?",
        answer:
          "Resident specified professionals (doctors, lawyers, engineers, architects, IT/technical consultants, accountants, interior decorators and film artists) with gross receipts up to ₹50 lakh (₹75 lakh where cash receipts are within 5%) can declare 50% or higher as taxable profit."
      },
      {
        question: "Can I use ITR-4 if I also have capital gains from shares or mutual funds?",
        answer:
          "No (except limited exempt Section 112A LTCG up to ₹1.25 lakh without loss carry-forward). If you have regular taxable capital gains, F&O trading or foreign assets alongside presumptive income, you must file ITR-3."
      },
      {
        question: "Are commission agents and brokerage firms eligible for Section 44AD?",
        answer:
          "No. Income earned purely as commission or brokerage (such as insurance agents or real estate brokers) is statutorily excluded from Section 44AD presumptive taxation and must be reported in ITR-3."
      },
      {
        question: "Do F&O traders need to file ITR-3 even if they made a loss?",
        answer:
          "Yes. Reporting F&O losses in ITR-3 on or before the due date lets you carry forward business losses for up to 8 years to set off against future business profits — and also prevents AIS high-value turnover notices."
      }
    ]
  },
  {
    slug: "itr-5-form",
    title: "Partnership Firm / LLP ITR Filing (ITR-5)",
    categorySlug: "income-tax",
    tagline:
      "End-to-end ITR-5 preparation, partner remuneration/interest compliance and tax audit support for Partnership Firms and LLPs.",
    overview:
      "Every Partnership Firm and Limited Liability Partnership (LLP) in India must file Form ITR-5 annually regardless of profit, loss or turnover. We prepare the firm's financial statements, ensure partner remuneration and interest on capital comply with Section 40(b) and the Partnership/LLP Deed, and file ITR-5 before the statutory deadline.",
    overviewParagraphs: [
      "Every Partnership Firm (registered or unregistered) and Limited Liability Partnership (LLP) in India is treated as an independent taxable entity under the Income Tax Act, 1961 and MUST file Form ITR-5 every financial year — irrespective of whether it earned a profit, suffered a loss or had zero business transactions.",
      "Partnership Firms and LLPs are taxed at a flat 30% rate (+ 12% surcharge if total income exceeds ₹1 crore + 4% health & education cess). Proper drafting and application of Section 40(b) partner remuneration and interest on capital is the single most effective lawful way to optimise tax between the firm and its individual partners."
    ],
    authority: "Income Tax Department (CBDT)",
    timeline: "4–8 working days (due 31st July non-audit / 31st October tax audit)",
    benefits: [
      "Accurate Section 40(b) computation maximising lawful partner remuneration & interest deductions",
      "Full reconciliation across financial books, GST returns, TDS returns and Form 26AS/AIS",
      "Seamless Section 44AB tax audit (Form 3CB-3CD) and Alternate Minimum Tax (AMT — Section 115JC) handling",
      "Aligned with LLP Form 8 & Form 11 MCA filings so statutory disclosures match across regulators"
    ],
    eligibility: [
      "All Partnership Firms (registered and unregistered)",
      "All Limited Liability Partnerships (LLPs — active or zero-revenue)",
      "Associations of Persons (AOPs), Bodies of Individuals (BOIs) and Cooperative Societies"
    ],
    documents: [
      "Firm / LLP PAN and executed Partnership Deed / LLP Agreement (including supplementary deeds)",
      "Trial Balance, Profit & Loss Account and Balance Sheet (or accounting software backup)",
      "Bank statements, GST returns, TDS returns and Form 26AS / AIS",
      "Partner capital account schedules and partner remuneration / interest details",
      "Active Class-3 DSC of Managing / Designated Partner (mandatory for all LLPs and audited firms)"
    ],
    process: [
      {
        step: "Deed & Section 40(b) Audit",
        detail: "Verify that partner remuneration and interest on capital are expressly authorised in the Partnership Deed / LLP Agreement."
      },
      {
        step: "Accounts, GST/TDS Reconciliation & Audit",
        detail: "Reconcile books with GST/TDS/26AS and complete Section 44AB tax audit (Form 3CB-3CD) if thresholds apply."
      },
      {
        step: "ITR-5 & AMT Computation",
        detail: "Compute regular tax, Alternate Minimum Tax (Section 115JC where deductions apply) and brought-forward loss set-offs."
      },
      {
        step: "E-Filing & DSC Verification",
        detail: "Submit ITR-5 electronically with partner DSC/EVC and deliver verified acknowledgement and financial set."
      }
    ],
    keyConsiderations: [
      {
        title: "Section 40(b) Partner Remuneration Limits (Revised)",
        detail: "Following Finance (No. 2) Act 2024 amendments, allowable working-partner remuneration is up to ₹3,00,000 or 90% of book profit (whichever is higher) on the first ₹6,00,000 of book profit, and 60% on the balance book profit — plus up to 12% p.a. simple interest on partner capital."
      },
      {
        title: "TDS on Partner Payments (Section 194T)",
        detail: "Under Section 194T (effective FY 2025-26 onwards), Partnership Firms and LLPs must deduct 10% TDS on salary, remuneration, commission, bonus or interest paid to partners exceeding ₹20,000 in aggregate in a financial year."
      }
    ],
    customSections: [
      {
        heading: "ITR-5 Statutory Due Dates & Audit Matrix",
        bullets: [
          { label: "Non-Audit Firm / LLP", text: "ITR-5 due by 31st July following the close of the financial year." },
          { label: "Tax Audit Applicable (Section 44AB)", text: "Form 3CB-3CD due by 30th September; ITR-5 due by 31st October." },
          { label: "LLP Statutory Audit vs Income Tax Audit", text: "LLP statutory audit triggers at ₹40L turnover or ₹25L capital contribution (under LLP Act), whereas Income Tax audit triggers at ₹1 Cr / ₹10 Cr digital turnover (or ₹50L for professionals)." }
        ]
      }
    ],
    postCompliance: [
      "Partner Individual ITR Alignment: Ensure remuneration and interest claimed by the firm match the income declared in each partner's personal ITR-3 (while post-tax profit share remains exempt under Section 10(2A)).",
      "LLP ROC Filings: Coordinate LLP Form 8 (30th October) with the finalised ITR-5 financials."
    ],
    faqs: [
      {
        question: "Is it mandatory for an LLP with zero revenue to file ITR-5?",
        answer:
          "Yes. Every Partnership Firm and LLP must file ITR-5 every year regardless of whether it had any revenue or profit."
      },
      {
        question: "Can a Partnership Firm or LLP opt for Section 44AD presumptive taxation?",
        answer:
          "A resident Partnership Firm can opt for Section 44AD presumptive taxation (up to ₹2 Cr / ₹3 Cr turnover), whereas an LLP is statutorily NOT eligible for Section 44AD or 44ADA."
      },
      {
        question: "Is a Digital Signature Certificate (DSC) mandatory for filing ITR-5?",
        answer:
          "Yes for all LLPs (and for Partnership Firms subject to tax audit under Section 44AB). Non-audit Partnership Firms can verify via EVC."
      },
      {
        question: "What is the tax rate for a Partnership Firm or LLP?",
        answer:
          "A flat 30% on net taxable income, plus 12% surcharge if total income exceeds ₹1 crore, plus 4% Health & Education Cess."
      }
    ]
  },
  {
    slug: "itr-6-form",
    title: "Company ITR Filing (ITR-6)",
    categorySlug: "income-tax",
    tagline:
      "Corporate income tax computation, MAT/Section 115BAA evaluation and ITR-6 filing for Private Limited Companies and OPCs.",
    overview:
      "Every company incorporated under the Companies Act (other than companies claiming exemption under Section 11) must file Form ITR-6 electronically using a Digital Signature Certificate. Our Chartered Accountants handle deferred tax/depreciation schedules, Section 115BAA/115BAB regime elections, MAT computations and alignment with your audited financial statements and ROC filings.",
    overviewParagraphs: [
      "Every domestic company (Private Limited Company, One Person Company, Public Limited Company or Indian Subsidiary of a foreign parent) — other than Section 8 companies claiming exemption under Section 11 — must electronically file Form ITR-6 every financial year using the Managing Director's or Director's Class-3 DSC, irrespective of revenue, profit or loss.",
      "Corporate tax computation requires bridging Companies Act audited financial statements with Income Tax Act rules: recalculating block-of-asset WDV depreciation, verifying Section 43B statutory & MSME (43B(h)) disallowances, checking Section 40(a)(ia) TDS compliance, applying brought-forward losses and evaluating the optimal corporate tax regime (Section 115BAA 22% vs regular rate with MAT)."
    ],
    authority: "Income Tax Department (CBDT)",
    timeline: "5–10 working days (due 31st October; 30th November if Transfer Pricing applies)",
    benefits: [
      "Strategic corporate tax regime evaluation (Section 115BAA 22% with zero MAT vs regular regime)",
      "Accurate Income Tax Act block-of-assets depreciation vs Companies Act depreciation adjustments",
      "Complete disclosure of Schedule SH-1 (unlisted shareholding), Schedule AL-1, related-party transactions and ICDS",
      "100% alignment between Statutory Audit Report, Tax Audit Report (Form 3CA-3CD), ITR-6 and MCA AOC-4"
    ],
    eligibility: [
      "All Private Limited Companies, One Person Companies (OPCs) and Public Limited Companies",
      "Indian Subsidiaries of foreign corporations (including Transfer Pricing Form 3CEB coordination)"
    ],
    documents: [
      "Audited Balance Sheet, Profit & Loss Statement, Notes to Accounts and Statutory Auditor's Report",
      "Fixed asset register and prior-year ITR-6 / depreciation / MAT credit & loss schedules",
      "Tax Audit Report (Form 3CA-3CD) and Transfer Pricing Report (Form 3CEB), where applicable",
      "GST, TDS, Section 43B(h) MSME ageing and Form 26AS / AIS reconciliations",
      "Active Class-3 DSC of the Managing Director / authorised Director"
    ],
    process: [
      {
        step: "Audited Financials & Tax Adjustments",
        detail: "Bridge audited book profit to taxable income (depreciation differences, Section 43B, 40(a)(ia), 37 disallowances)."
      },
      {
        step: "Corporate Tax Regime & MAT Check",
        detail: "Evaluate Section 115BAA (Form 10-IC) vs regular tax + MAT (Section 115JB) and verify brought-forward loss/MAT credit."
      },
      {
        step: "ITR-6 Schedule Compilation & Review",
        detail: "Populate all corporate schedules (Balance Sheet, P&L, DPM, SH-1, GST, TDS) and share final computation for board sign-off."
      },
      {
        step: "DSC Filing & ROC Alignment",
        detail: "E-file ITR-6 using Director DSC before 31st October and ensure exact consistency with MCA AOC-4."
      }
    ],
    keyConsiderations: [
      {
        title: "Section 115BAA (22% Base Rate — Effective ~25.17%)",
        detail: "Domestic companies opting for Section 115BAA via Form 10-IC pay 22% tax + 10% surcharge + 4% cess and are completely EXEMPT from Minimum Alternate Tax (MAT) — once exercised, the election is irrevocable for future years."
      },
      {
        title: "Section 43B(h) MSME Vendor Disallowance",
        detail: "Unpaid invoices to registered Micro & Small suppliers overdue beyond 15/45 days as on 31st March are disallowed as business expense in that year under Section 43B(h) and allowed only in the year of actual payment."
      }
    ],
    customSections: [
      {
        heading: "Key Corporate Tax Disallowances & Schedules Checked Before Filing ITR-6",
        bullets: [
          { label: "TDS Disallowance (Sec 40(a)(ia))", text: "30% of domestic vendor/professional/rent expenses (100% for non-resident payments) are disallowed if TDS was not deducted or deposited before the ITR due date." },
          { label: "Statutory Dues & Employee PF/ESI (Sec 43B & 36(1)(va))", text: "Delayed deposit of employee share of PF/ESI past the respective statutory due dates is permanently disallowed." },
          { label: "Schedule SH-1 (Unlisted Shareholding)", text: "Mandatory disclosure of every shareholder holding equity/preference shares, share transfers and fresh allotments during the year." }
        ]
      }
    ],
    postCompliance: [
      "Quarterly Advance Tax: Pay corporate advance tax in 4 instalments (15% by 15 Jun, 45% by 15 Sep, 75% by 15 Dec, 100% by 15 Mar) to avoid Section 234B/234C interest.",
      "Preserve Carry-Forward Losses: Filing ITR-6 after 31st October forfeits the right to carry forward current-year business and capital losses."
    ],
    faqs: [
      {
        question: "What is the due date for filing ITR-6?",
        answer:
          "31st October following the financial year for most companies, and 30th November if the company has international/specified domestic transactions requiring a Transfer Pricing Report (Form 3CEB)."
      },
      {
        question: "Does a newly incorporated company with zero revenue still need to file ITR-6?",
        answer:
          "Yes. Every company must file ITR-6 every year from its year of incorporation regardless of whether it earned any revenue."
      },
      {
        question: "Is Form 10-IC required every year for the 22% Section 115BAA tax rate?",
        answer:
          "No. Form 10-IC is filed only once in the first year you opt for Section 115BAA (on or before the ITR due date); the election continues automatically in all subsequent years."
      },
      {
        question: "Can a Private Limited Company verify ITR-6 via Aadhaar OTP instead of DSC?",
        answer:
          "No. Companies are statutorily required to e-verify ITR-6 strictly using a valid Class-3 Digital Signature Certificate (DSC) of the Managing Director or authorised Director."
      }
    ]
  },
  {
    slug: "itr-7-form",
    title: "Trust / NGO Tax Filing (ITR-7)",
    categorySlug: "income-tax",
    tagline:
      "Specialised ITR-7 filing, Form 10B/10BB audit support and Section 11/12 exemption compliance for Trusts, Societies and Section 8 Companies.",
    overview:
      "Charitable trusts, religious institutions, educational/medical bodies, societies and Section 8 Companies claiming exemption under Sections 11, 12 or 10(23C) must file Form ITR-7 along with applicable audit reports (Form 10B or 10BB) and accumulation forms (Form 10 / 9A) within strict deadlines to protect their tax-exempt status.",
    overviewParagraphs: [
      "Charitable Trusts, Religious Trusts, Registered Societies, Section 8 Companies, educational institutions and research associations claiming tax exemption under Sections 11, 12 or 10(23C) must file Form ITR-7 every year. Unlike commercial taxpayers, NGOs face strict procedural conditions — missing the due date for ITR-7, Form 10B/10BB audit report or Form 9A/10 accumulation declaration can result in complete denial of tax exemption for that year.",
      "Our Chartered Accountants handle the full NGO tax-compliance stack: verifying 85% charitable application, reconciling Form 10BD donations, preparing Form 10B or 10BB audit reports, checking Section 11(5) permitted investments and filing ITR-7 cleanly ahead of statutory deadlines."
    ],
    authority: "Income Tax Department (CBDT)",
    timeline: "5–12 working days (Audit 10B/10BB by 30th Sep; ITR-7 by 31st Oct)",
    benefits: [
      "Protects Section 11/12 tax exemption by meeting strict Section 12A(1)(ba) timely-filing conditions",
      "Accurate 85% charitable income application working and timely Form 9A / Form 10 accumulation filing",
      "Clean reconciliation of voluntary contributions with Form 10BD / 10BE donor statements and FCRA receipts",
      "Thorough verification of Section 11(5) investment modes and Section 13(3) specified-person disclosures"
    ],
    eligibility: [
      "Public Charitable & Religious Trusts registered under Section 12AB",
      "Registered Societies and Section 8 Companies claiming Section 11/12 exemption",
      "Educational institutions, hospitals and funds covered under Section 139(4A)–(4F)"
    ],
    documents: [
      "Trust Deed / MOA & AOA, Registration Certificate and 12AB / 80G approval orders (Form 10AC/10AD)",
      "Audited Income & Expenditure Account, Balance Sheet and Receipts & Payments Account",
      "Donor register, corpus donation letters and filed Form 10BD acknowledgement",
      "Bank statements, FD/Section 11(5) investment schedules, FCRA details and Form 26AS/AIS"
    ],
    process: [
      {
        step: "Exemption, 85% Application & Investment Review",
        detail: "Verify 12AB validity, compute exact 85% charitable application and confirm Section 11(5) investment compliance."
      },
      {
        step: "Form 9A / Form 10 & Form 10B / 10BB Filing",
        detail: "File any accumulation declarations (Form 9A/10) and complete the CA-certified audit report (Form 10B or 10BB) at least 1 month before ITR-7 due date."
      },
      {
        step: "ITR-7 Preparation & Trustee Review",
        detail: "Prepare all ITR-7 schedules (Schedule AI, ER, EC, J, VC, 115BBC) and walk trustees through the draft."
      },
      {
        step: "E-Filing & Archive",
        detail: "File and verify ITR-7 on the Income Tax portal and deliver complete records for future 12AB/80G renewals."
      }
    ],
    keyConsiderations: [
      {
        title: "Form 10B vs Form 10BB — Which Audit Report Applies?",
        detail: "Form 10B (detailed audit report) is mandatory if total income before exemption exceeds ₹5 crore, OR if the NGO received any foreign contribution (FCRA), OR applied income outside India. Smaller domestic trusts below ₹5 crore with no foreign receipts file the simpler Form 10BB."
      },
      {
        title: "Anonymous Donations Tax (Section 115BBC)",
        detail: "Unidentified/anonymous donations without donor name & address records (above ₹1 lakh or 5% of total donations, whichever is higher) attract a flat 30% tax under Section 115BBC — maintain complete donor registers."
      }
    ],
    customSections: [
      {
        heading: "Critical NGO Income Tax Deadlines Every Trustee Must Track",
        bullets: [
          { label: "31st May", text: "File Form 10BD (80G annual donor statement) and issue Form 10BE certificates to donors." },
          { label: "2 Months Prior to ITR Due Date (typically 31st August)", text: "Statutory window for filing Form 9A / Form 10 accumulation declarations (though CBDT circulars have clarified practical treatment up to due date — filing early avoids disputes)." },
          { label: "30th September", text: "Due date for uploading CA-certified Form 10B or Form 10BB Audit Report." },
          { label: "31st October", text: "Due date for filing Form ITR-7 (31st July if audit is not applicable)." }
        ]
      }
    ],
    postCompliance: [
      "Monitor 5-Year Accumulated Funds: Track utilisation of any Form 10 accumulated surplus within the permitted 5-year window so unspent amounts do not become taxable.",
      "Track 12AB / 80G Renewal Dates: File Form 10AB renewal at least 6 months before expiry."
    ],
    faqs: [
      {
        question: "What happens if Form 10B/10BB or ITR-7 is filed after the due date?",
        answer:
          "Under Section 12A(1)(ba), timely filing of ITR-7 and the applicable audit report is a mandatory precondition for claiming Section 11/12 exemption; missing the due date can result in the NGO's surplus being taxed at slab/maximum marginal rates unless condonation is obtained."
      },
      {
        question: "When is Form 10B required instead of Form 10BB?",
        answer:
          "Form 10B applies if the trust's total income before exemption exceeds ₹5 crore, or if it received foreign contributions during the year, or applied income outside India. All other auditable trusts file Form 10BB."
      },
      {
        question: "Can a Section 8 Company file ITR-6 instead of ITR-7?",
        answer:
          "A Section 8 Company holding Section 12AB registration and claiming Section 11/12 exemption MUST file ITR-7; only if it does not claim charitable exemption would ITR-6 apply."
      },
      {
        question: "Do NGOs with 80G registration also need to file Form 10BD before ITR-7?",
        answer:
          "Yes. Form 10BD must be filed by 31st May each year reporting all 80G donations received, and those totals should reconcile cleanly with Schedule VC of ITR-7."
      }
    ]
  },
  {
    slug: "15ca-15cb-filing",
    title: "Form 15CA & 15CB Filing (Foreign Remittance)",
    categorySlug: "income-tax",
    tagline:
      "CA-certified Form 15CB and Income Tax portal Form 15CA filing for compliant overseas remittances, NRI property repatriation and foreign vendor payments.",
    overview:
      "Under Section 195 of the Income Tax Act, any person making a taxable remittance to a non-resident or foreign company must furnish Form 15CA on the Income Tax portal — and where aggregate remittances exceed ₹5 lakh in a financial year, obtain a Chartered Accountant's certificate in Form 15CB verifying the taxability, TDS rate and DTAA applicability before the bank processes the wire transfer.",
    overviewParagraphs: [
      "Whenever an Indian resident, business or NRI transfers funds outside India — whether paying an overseas SaaS/consulting vendor, remitting royalties/dividends, or repatriating NRI property proceeds and NRO balances — Section 195(6) read with Rule 37BB of the Income Tax Rules requires online reporting in Form 15CA before the Authorised Dealer (AD) bank releases the foreign wire.",
      "Where the remittance is chargeable to tax in India and aggregate remittances during the financial year exceed ₹5,00,000, a UDIN-verified Chartered Accountant's certificate in Form 15CB must be uploaded first, examining Indian taxability, Section 195 TDS rates and Double Taxation Avoidance Agreement (DTAA) treaty benefits. (Note: Under the updated Income-tax Rules framework, Form 15CA/15CB correspond to Form 145/146 — we always file the exact active portal form.)"
    ],
    authority: "Income Tax Department & Authorised Dealer (AD) Banks",
    timeline: "1–3 working days",
    benefits: [
      "Accurate Section 195 vs DTAA treaty evaluation preventing excess TDS deduction or Section 201 defaults",
      "UDIN-certified Form 15CB signed by our Practising Chartered Accountants and accepted by all AD banks",
      "Prevents bank remittance holds, SWIFT delays and ₹1,00,000 Section 271-I non-filing penalties",
      "Covers NRI NRO-to-NRE/overseas repatriation, foreign vendor/software invoices, royalties and dividends"
    ],
    eligibility: [
      "NRIs repatriating property sale proceeds, inheritance or NRO funds abroad (or to NRE account)",
      "Indian businesses paying foreign vendors for services, royalties, technical fees, SaaS or commissions",
      "Individuals making taxable overseas remittances outside Rule 37BB specified exemptions"
    ],
    documents: [
      "Remitter PAN, bank details and Income Tax e-filing portal credentials",
      "Beneficiary details (name, overseas address, country, bank SWIFT details, Tax Residency Certificate (TRC), Form 10F and No-PE Declaration if claiming DTAA)",
      "Underlying commercial invoice, agreement, property sale deed or source-of-funds trail",
      "TDS payment challan / Lower Deduction Certificate (if applicable)"
    ],
    process: [
      {
        step: "Taxability, Rule 37BB & DTAA Assessment",
        detail: "Verify whether the remittance is exempt under Rule 37BB, taxable under Section 195, or eligible for reduced DTAA treaty rate."
      },
      {
        step: "Form 15CB Certification (UDIN)",
        detail: "Generate and upload the CA-certified Form 15CB on the Income Tax portal linked to the remitter's PAN."
      },
      {
        step: "Form 15CA Submission (Part A / B / C / D)",
        detail: "File the exact applicable Part of Form 15CA referencing the Form 15CB acknowledgement number."
      },
      {
        step: "AD Bank Clearance Package",
        detail: "Deliver signed Form 15CA & 15CB copies along with Form A2 guidance for immediate bank wire processing."
      }
    ],
    keyConsiderations: [
      {
        title: "Documents Needed to Claim DTAA Relief",
        detail: "To apply a lower DTAA withholding rate instead of standard domestic Section 195/115A rates, obtain the foreign payee's Tax Residency Certificate (TRC), electronically filed Form 10F and a No Permanent Establishment (No-PE) Declaration."
      },
      {
        title: "Penalty for Failure to File (Section 271-I)",
        detail: "Failure to furnish Form 15CA/15CB where required — or furnishing inaccurate information — attracts a ₹1,00,000 penalty under Section 271-I."
      }
    ],
    customSections: [
      {
        heading: "Which Part of Form 15CA Applies to Your Remittance?",
        bullets: [
          { label: "Part A", text: "Remittance is chargeable to tax in India AND aggregate remittances during the financial year do NOT exceed ₹5,00,000 (Form 15CB not required)." },
          { label: "Part B", text: "Remittance is chargeable to tax, exceeds ₹5,00,000 AND an Assessing Officer's Lower/Nil TDS Certificate under Section 195(2)/195(3)/197 has been obtained." },
          { label: "Part C", text: "Remittance is chargeable to tax, aggregate exceeds ₹5,00,000 AND a CA Certificate in Form 15CB has been obtained (most common for vendor payments & NRI repatriation)." },
          { label: "Part D", text: "Remittance is NOT chargeable to tax in India (and does not fall under the 33 Rule 37BB exempt categories like import of goods or LRS education/travel)." }
        ]
      }
    ],
    postCompliance: [
      "Quarterly Form 27Q Filing: If TDS was deducted on a payment to a non-resident, deposit TDS by the 7th of the next month and file quarterly Form 27Q.",
      "7-Day Withdrawal Window: If a wire transfer is cancelled after filing, Form 15CA can be withdrawn online within 7 days of submission."
    ],
    faqs: [
      {
        question: "When is Form 15CB mandatory?",
        answer:
          "Form 15CB is required when a remittance to a non-resident is chargeable to tax in India and aggregate remittances during the financial year exceed ₹5,00,000 (unless a Lower/Nil TDS Certificate from the Assessing Officer is held)."
      },
      {
        question: "Is Form 15CA/15CB required for paying for import of physical goods?",
        answer:
          "No. Payment for import of physical goods is listed among the 33 specified exempt transactions under Rule 37BB and does not require Form 15CA/15CB."
      },
      {
        question: "Is Form 15CA/15CB required for NRO to NRE account transfers by NRIs?",
        answer:
          "Yes. Indian banks require Form 15CA and CA-certified Form 15CB for NRO-to-NRE or overseas repatriation transfers to verify that all Indian taxes on the underlying funds have been paid."
      },
      {
        question: "Does Form 15CA/15CB need to be filed separately for every single wire transfer?",
        answer:
          "Yes. Each individual remittance transaction requires its own Form 15CA (and Form 15CB where Part C applies) matching the exact currency, amount and beneficiary details."
      }
    ]
  },
  {
    slug: "tan-registration",
    title: "TAN Registration",
    categorySlug: "income-tax",
    tagline:
      "Obtain your 10-digit Tax Deduction and Collection Account Number (TAN) for compliant TDS/TCS deduction and return filing.",
    overview:
      "Every business or entity responsible for deducting Tax at Source (TDS) or collecting Tax at Source (TCS) under the Income Tax Act must obtain a 10-digit alphanumeric TAN (Tax Deduction and Collection Account Number) via Form 49B. Quoting TAN is mandatory on all TDS challans, quarterly TDS returns and Form 16/16A certificates.",
    overviewParagraphs: [
      "Under Section 203A of the Income Tax Act, 1961, every person or entity liable to deduct Tax at Source (TDS) or collect Tax at Source (TCS) — including companies, LLPs, partnership firms, trusts, auditable proprietors, and even resident individuals buying property from an NRI seller under Section 195 — must obtain a 10-digit alphanumeric Tax Deduction and Collection Account Number (TAN).",
      "Without a valid TAN, banks and the Income Tax portal will not allow you to file quarterly TDS returns (24Q, 26Q, 27Q, 27EQ) or issue Form 16 / Form 16A certificates to employees and vendors. Failure to apply for or quote TAN where required carries a ₹10,000 statutory penalty under Section 272BB."
    ],
    authority: "Income Tax Department (Protean / UTIITSL)",
    timeline: "5–10 working days",
    benefits: [
      "Enables lawful TDS/TCS challan deposits, quarterly return filings and TRACES portal registration",
      "Prevents the ₹10,000 penalty under Section 272BB for failure to obtain or quote TAN",
      "Mandatory for issuing valid Form 16 (salary) and Form 16A (vendors/NRIs) certificates",
      "Lifetime validity with zero annual renewal requirement"
    ],
    eligibility: [
      "Private Limited Companies, OPCs, LLPs, Partnership Firms, Trusts and Societies deducting TDS/TCS",
      "Sole proprietors subject to Section 44AB tax audit in the preceding financial year",
      "Resident individuals purchasing immovable property from an NRI seller (Section 195 requires buyer TAN)",
      "Separate branches/divisions of an entity opting for branch-wise TANs"
    ],
    documents: [
      "PAN card of the entity / individual applicant",
      "Certificate of Incorporation / Partnership Deed / Trust Deed (for non-individuals)",
      "Complete registered office / communication address with PIN code and active email/mobile",
      "Particulars of the person responsible for deducting tax (name, designation, PAN)"
    ],
    process: [
      {
        step: "Category & AO Code Identification",
        detail: "Confirm applicant category and accurate jurisdictional Assessing Officer (AO) code."
      },
      {
        step: "Form 49B Online Submission",
        detail: "File Form 49B online on Protean (NSDL) / UTIITSL and verify acknowledgement details."
      },
      {
        step: "Verification & TAN Allotment",
        detail: "Track processing with the Income Tax Department and deliver the official 10-digit TAN allotment letter."
      },
      {
        step: "TRACES Registration Readiness",
        detail: "Guide activation of your TAN on the Income Tax e-filing portal and TRACES for future quarterly returns."
      }
    ],
    keyConsiderations: [
      {
        title: "PAN-Based Exceptions Where TAN Is NOT Needed",
        detail: "Resident individuals/HUFs deducting TDS ONLY on resident property purchase > ₹50L (Sec 194-IA / Form 26QB), high residential rent > ₹50k/month (Sec 194-IB / Form 26QC), or contractor payments > ₹50L (Sec 194M / Form 26QD) can use their PAN and do NOT need a TAN."
      },
      {
        title: "Buying Property From an NRI? TAN IS Mandatory!",
        detail: "Unlike buying from a resident seller (Form 26QB via PAN), buying Indian property from an NRI seller falls under Section 195 — the buyer MUST obtain a TAN and file Form 27Q."
      }
    ],
    customSections: [
      {
        heading: "Decoding the 10-Digit TAN Structure",
        intro:
          "Every TAN follows a fixed 10-character alphanumeric pattern (e.g., DELS12345A): the first 3 letters represent the city/jurisdiction code (e.g., DEL for Delhi, RTKS for Rohtak/Gurugram circle), the 4th letter is the initial of the deductor's name, the next 5 digits are unique numbers, and the final letter is a system-generated alphabet."
      }
    ],
    postCompliance: [
      "Deduct & Deposit Monthly: Deposit deducted TDS by the 7th of the following month (30th April for March deductions).",
      "Update Changes: If your entity name, address or responsible person changes, file a TAN Correction Request."
    ],
    faqs: [
      {
        question: "Do I need a TAN if I am an individual buying a property above ₹50 lakh from a resident Indian?",
        answer:
          "No. Buying property from a resident Indian falls under Section 194-IA (Form 26QB) and uses your PAN. However, if the seller is an NRI, Section 195 applies and you MUST obtain a TAN."
      },
      {
        question: "Does a newly incorporated Private Limited Company or LLP need to apply separately for TAN?",
        answer:
          "Usually no — MCA's integrated SPICe+ / FiLLiP incorporation forms allot TAN automatically along with PAN. Separate Form 49B is needed only for entities that didn't receive one, Partnership Firms, Trusts, Proprietors or branch TANs."
      },
      {
        question: "Does a TAN expire or require annual renewal?",
        answer:
          "No. Once allotted, a TAN is valid for life and never needs renewal."
      },
      {
        question: "Can one company hold multiple TANs?",
        answer:
          "Yes. While an entity can have only one PAN, it may obtain separate TANs for distinct regional branches or divisions if they manage payroll/vendor TDS independently."
      }
    ]
  },
  {
    slug: "tds-return-filing",
    title: "TDS Return Filing (24Q, 26Q, 27Q & 27EQ)",
    categorySlug: "income-tax",
    tagline:
      "Quarterly TDS/TCS return preparation, challan validation, FVU filing and Form 16/16A generation from TRACES.",
    overview:
      "Businesses deducting TDS on salaries (Form 24Q), domestic vendor/professional/rent payments (Form 26Q), payments to non-residents (Form 27Q), or collecting TCS (Form 27EQ) must file quarterly statements within statutory deadlines. Accurate filing ensures your vendors and employees receive timely Form 26AS credit and protects you from Section 234E late fees (₹200/day) and Section 271H penalties.",
    overviewParagraphs: [
      "Deducting TDS and depositing challans on time is only half the compliance — unless you file accurate quarterly TDS/TCS returns on the Income Tax portal using validated FVU files, your employees and vendors will never receive credit in their Form 26AS/AIS, and TRACES will automatically raise short-deduction, late-filing and interest defaults.",
      "Under Section 234E, delayed quarterly TDS return filing attracts a mandatory ₹200 per day late fee (up to the total TDS amount), plus discretionary penalties between ₹10,000 and ₹1,00,000 under Section 271H, and 30%–100% business expense disallowance under Section 40(a)(ia). Our team reconciles every challan and deductee PAN before filing so your TRACES account stays default-free."
    ],
    authority: "Income Tax Department & TRACES (CPC-TDS)",
    timeline: "Quarterly (due 31 Jul, 31 Oct, 31 Jan & 31 May)",
    benefits: [
      "Accurate section-wise TDS rate & threshold check (192, 194C, 194H, 194I, 194J, 194T, 195)",
      "Pre-filing PAN validation (preventing 20% higher TDS on inoperative/invalid PANs) and CSI challan matching",
      "Prevents ₹200/day Section 234E late fees, Section 271H penalties and Section 40(a)(ia) expense disallowances",
      "Timely download of digitally signed Form 16 (Part A & B) and quarterly Form 16A certificates from TRACES"
    ],
    eligibility: [
      "All TAN holders deducting TDS on salaries, contractors, professionals, rent, commissions, partner payments or foreign remittances",
      "Entities collecting TCS on specified goods/transactions (Form 27EQ)",
      "Deductors needing online TRACES correction statements to clear legacy short-deduction or PAN-mismatch defaults"
    ],
    documents: [
      "TAN, PAN and Income Tax e-filing / TRACES portal credentials",
      "Monthly TDS/TCS payment challans (BSR code, deposit date, challan serial number and amount) + CSI file",
      "Deductee-wise register (Name, PAN, TDS section, invoice/credit date, gross amount, TDS deducted & Lower Deduction Certificate number if any)",
      "Previous quarter Provisional Receipt Number (PRN) / Token Number"
    ],
    process: [
      {
        step: "PAN Status & Challan CSI Verification",
        detail: "Verify deductee PAN operative status, section codes, rates and OLTAS challan CSI balances."
      },
      {
        step: "Statement Compilation & FVU Validation",
        detail: "Compile Form 24Q / 26Q / 27Q / 27EQ and validate zero errors through the latest Protean FVU utility."
      },
      {
        step: "Electronic Filing & PRN Acknowledgement",
        detail: "Upload the validated FVU return on the Income Tax portal via DSC/EVC and deliver the Token/PRN receipt."
      },
      {
        step: "TRACES Default Check & Form 16 / 16A Delivery",
        detail: "Confirm zero TRACES defaults after processing and generate Form 16 / Form 16A certificates for distribution."
      }
    ],
    keyConsiderations: [
      {
        title: "Inoperative PAN = 20% Higher TDS (Section 206AA)",
        detail: "If a vendor's PAN is not linked with Aadhaar (inoperative), TRACES automatically computes TDS at 20% instead of 1%/2%/10% — checking PAN status before payment prevents surprise short-deduction notices."
      },
      {
        title: "Monthly Deposit Due Date vs Quarterly Return Due Date",
        detail: "TDS must be DEPOSITED monthly by the 7th of the following month (30th April for March), whereas TDS RETURNS are filed quarterly."
      }
    ],
    customSections: [
      {
        heading: "TDS / TCS Form Types & Quarterly Due Dates",
        bullets: [
          { label: "Form 24Q", text: "TDS deducted on employee salaries (Section 192) — Q4 includes full-year Annexure II salary details for Form 16." },
          { label: "Form 26Q", text: "TDS deducted on domestic non-salary payments — Contractors (194C), Commission (194H), Rent (194I), Professional/Technical fees (194J), Partner payments (194T)." },
          { label: "Form 27Q", text: "TDS deducted on payments to Non-Residents / Foreign Companies (Section 195 — including NRI property purchases and foreign vendors)." },
          { label: "Form 27EQ", text: "Quarterly statement for Tax Collected at Source (TCS) — due 15th Jul, 15th Oct, 15th Jan and 15th May." },
          { label: "TDS Quarterly Due Dates", text: "Q1 (Apr–Jun): 31st July | Q2 (Jul–Sep): 31st October | Q3 (Oct–Dec): 31st January | Q4 (Jan–Mar): 31st May." }
        ]
      }
    ],
    postCompliance: [
      "Issue Certificates on Time: Issue quarterly Form 16A within 15 days of the quarterly return due date, and annual Form 16 to employees by 15th June.",
      "Clear TRACES Defaults Promptly: Check the TRACES Default Summary every quarter and file online correction statements immediately if any demand appears."
    ],
    faqs: [
      {
        question: "What are the quarterly due dates for TDS returns?",
        answer:
          "Q1 (Apr–Jun): 31st July; Q2 (Jul–Sep): 31st October; Q3 (Oct–Dec): 31st January; Q4 (Jan–Mar): 31st May."
      },
      {
        question: "What if there was zero TDS deducted during a quarter — do we need to file a NIL TDS return?",
        answer:
          "Filing a NIL TDS return is not statutorily mandatory when zero tax was deducted, though submitting a 'Non-Filing Declaration' on TRACES avoids automated reminder notices."
      },
      {
        question: "What is the interest rate on late deduction or late deposit of TDS?",
        answer:
          "Under Section 201(1A), late deduction attracts 1% interest per month (or part of a month), and late deposit after deduction attracts 1.5% interest per month (or part of a month)."
      },
      {
        question: "Can you resolve existing TRACES TDS defaults from previous years?",
        answer:
          "Yes. We download the TRACES Justification Report, diagnose short deductions, unconsumed challans or PAN errors, and file online correction statements to close pending defaults."
      }
    ]
  },
  {
    slug: "income-tax-notice",
    title: "Income Tax Notice Reply & Representation",
    categorySlug: "income-tax",
    tagline:
      "Clear, evidence-backed CA responses for Section 143(1), 139(9), 143(2), 148A, 148 and faceless assessment proceedings.",
    overview:
      "An Income Tax notice — whether an automated Section 143(1) intimation, a defective return notice under 139(9), an AIS/high-value transaction query, or a faceless scrutiny assessment under Section 143(2)/142(1) — should be addressed methodically and within the response window. We review your tax history, build factual reconciliations and represent you through the e-Proceedings portal.",
    overviewParagraphs: [
      "Receiving an Income Tax notice can feel stressful, but most notices are automated system triggers arising from AIS/Form 26AS mismatches, high-value property or share transactions, foreign-asset queries or random CASS scrutiny selection. A calm, fact-backed, legally precise response filed within the prescribed deadline resolves most proceedings cleanly without unnecessary tax demands.",
      "Because assessment proceedings are now conducted digitally through the National Faceless Assessment Centre (NFAC) e-Proceedings portal (with strict submission windows and structured video-conference hearing protocols), how your factual reconciliations, bank trails and legal citations are organised directly determines the outcome."
    ],
    authority: "Income Tax Department (CPC / NFAC / Jurisdictional AO / CIT Appeals)",
    timeline: "3–7 working days (prioritised strictly by statutory response date)",
    benefits: [
      "Thorough diagnostic review of the notice, DIN validity, past ITRs, Form 26AS and AIS",
      "Structured legal & factual drafting tailored specifically for NFAC Faceless Assessment officers",
      "Handles 143(1) demands, 139(9) defective returns, 142(1) questionnaires, 143(2) scrutiny and 148A/148 reopenings",
      "Complete support for Section 154 rectifications, demand-stay petitions and CIT(A) Form 35 appeals"
    ],
    eligibility: [
      "Salaried individuals, professionals, NRIs, firms, LLPs, companies and trusts receiving an Income Tax notice or outstanding demand",
      "Taxpayers seeking Section 154 rectification or resolution of erroneous prior-year demands blocking current refunds (Section 245)"
    ],
    documents: [
      "Copy of the Income Tax notice / order with Document Identification Number (DIN)",
      "Filed ITRs, tax computations and financial statements for the relevant assessment year",
      "Bank statements, AIS / TIS / Form 26AS, property deeds, broker statements or vendor ledgers relevant to the issue",
      "Income Tax e-filing portal credentials"
    ],
    process: [
      {
        step: "Notice & Limitation Diagnosis",
        detail: "Verify DIN authenticity, statutory section invoked, time-barring limitation rules and exact reply due date."
      },
      {
        step: "Reconciliation & Documentary Proof Compilation",
        detail: "Match bank entries, AIS items and books to assemble clean, indexed documentary evidence."
      },
      {
        step: "Written Submission & e-Proceedings Upload",
        detail: "Draft a point-by-point legal and factual submission and upload on the Income Tax e-Proceedings portal."
      },
      {
        step: "Video-Conference Hearing & Order Tracking",
        detail: "Represent in NFAC video-conference hearings if a draft show-cause is issued, and track final order / refund release."
      }
    ],
    keyConsiderations: [
      {
        title: "Never Ignore a Section 148A(b) Pre-Reassessment Notice",
        detail: "Section 148A gives you a crucial pre-reopening opportunity (7 to 30 days) to show why reassessment is unwarranted — submitting clear bank/source proof at the 148A stage can stop a full Section 148 assessment before it even starts."
      },
      {
        title: "Verify Document Identification Number (DIN)",
        detail: "Every valid Income Tax communication must carry a verifiable DIN generated on the Income Tax portal — we verify authenticity before responding."
      }
    ],
    customSections: [
      {
        heading: "Common Income Tax Notices Decoded",
        bullets: [
          { label: "Section 143(1) Intimation", text: "Automated CPC processing adjustment for TDS mismatch, arithmetical variance or disallowed deduction — resolved via Section 154 Rectification or Revised Return." },
          { label: "Section 139(9) Defective Return", text: "Issued when mandatory schedules (e.g., Balance Sheet/P&L or wrong ITR form) are missing — must be cured within 15 days so the return isn't treated as invalid." },
          { label: "Section 142(1) / 143(2) Scrutiny Notice", text: "Detailed verification of income, deductions, capital gains or cash deposits under Faceless Assessment (NFAC)." },
          { label: "Section 148A / 148 Reassessment Notice", text: "Issued where the department believes taxable income escaped assessment in a prior year (commonly triggered by unreported property sales, FDs or non-filing)." },
          { label: "Section 245 Intimation", text: "Notice proposing to adjust your current-year tax refund against an old outstanding demand — requires verifying/disputing the old demand within 30 days." }
        ]
      }
    ],
    postCompliance: [
      "Appeal Window (30 Days): If an adverse assessment order is passed, an appeal before CIT(Appeals) in Form 35 must be filed within 30 days of service of the order."
    ],
    faqs: [
      {
        question: "Do I have to visit the Income Tax office in person to handle a notice?",
        answer:
          "No. Almost all scrutiny, rectification and reassessment proceedings are handled completely online via the National Faceless Assessment Centre (NFAC) e-Proceedings portal, with video-conferencing available if a personal hearing is requested."
      },
      {
        question: "What if I agree with only part of a Section 143(1) demand?",
        answer:
          "We can submit a partial-disagreement response on the portal and file a Section 154 rectification with supporting proof to delete the erroneous portion."
      },
      {
        question: "What happens if an Income Tax notice is ignored?",
        answer:
          "Ignoring notices under Section 142(1) attracts ₹10,000 penalty per default under Section 272A and leads to a best-judgment ex-parte assessment under Section 144 with steep tax additions and penalties."
      },
      {
        question: "Can you also handle appeals before CIT(Appeals)?",
        answer:
          "Yes. Where an assessment order makes unjustified additions, we prepare grounds of appeal, statement of facts and Form 35 filings before CIT(A) along with stay-of-demand applications."
      }
    ]
  },
  {
    slug: "revised-return",
    title: "Revised & Updated ITR Filing (ITR-U)",
    categorySlug: "income-tax",
    tagline:
      "Correct omissions or errors in an already filed return via Revised Return (Sec 139(5)) or declare missed income via Updated Return (ITR-U).",
    overview:
      "If you discovered missed bank interest, foreign income, capital gains or an incorrect deduction after filing your ITR, Section 139(5) allows filing a Revised Return up to 31st December of the assessment year. Even if you missed the original and belated deadlines completely, Section 139(8A) allows filing an Updated Return (ITR-U) within the permitted window by paying applicable additional tax — helping you stay compliant before scrutiny notices arrive.",
    overviewParagraphs: [
      "Discovering an error after filing your return — such as omitted savings/FD interest, forgotten broker capital gains, missed foreign ESOP disclosures in Schedule FA, or an incorrect deduction claim — does not have to turn into a scrutiny notice. The Income Tax Act provides two clean statutory mechanisms depending on timing: a Revised Return under Section 139(5) and an Updated Return (ITR-U) under Section 139(8A).",
      "Filing a Revised Return before 31st December of the assessment year carries zero additional penalty and completely replaces the original return. Where the 31st December belated/revised window has already closed, ITR-U lets you voluntarily file a missed return or declare additional income for eligible prior assessment years (extended up to 48 months from the end of the relevant assessment year under Finance Act 2025) by paying tiered additional tax under Section 140B — shielding you from far heavier 50%–200% under-reporting/misreporting penalties."
    ],
    authority: "Income Tax Department (CBDT)",
    timeline: "2–5 working days",
    benefits: [
      "Cleanly corrects genuine omissions via Section 139(5) Revised Return with zero additional penalty before 31st December",
      "Enables voluntary regularisation of missed prior-year returns or unreported AIS income via ITR-U",
      "Dramatically lowers penalty exposure compared to Section 270A (50%–200%) or Section 148A reassessment notices",
      "Accurate calculation of Section 234A/B/C interest, 234F late fee and Section 140B additional tax"
    ],
    eligibility: [
      "Revised Return (Sec 139(5)): Any taxpayer who filed an original or belated ITR and needs to correct errors up to 31st December of the assessment year",
      "Updated Return — ITR-U (Sec 139(8A)): Taxpayers who missed filing or under-reported income for eligible prior years (where no search, survey or pending assessment proceeding bars ITR-U)"
    ],
    documents: [
      "Copy of previously filed ITR and 15-digit Acknowledgement Number (required for Revised Return)",
      "Updated Form 26AS, AIS, TIS and bank / broker statements for the relevant year",
      "Details of omitted income, foreign assets or corrections to be reported",
      "Income Tax e-filing portal access"
    ],
    process: [
      {
        step: "Eligibility & Window Assessment",
        detail: "Confirm whether Revised Return (139(5)) or Updated Return (ITR-U under 139(8A)) is legally available for that assessment year."
      },
      {
        step: "Revised Tax & Section 140B Computation",
        detail: "Recompute total income, interest (234A/234B/234C), late fee (234F) and tiered Section 140B additional tax (for ITR-U)."
      },
      {
        step: "Challan Payment & Return Filing",
        detail: "Assist with payment of balance tax challan, map exact challan details in the return and upload the corrected ITR / ITR-U."
      },
      {
        step: "E-Verification & Confirmation",
        detail: "Complete e-verification within 30 days and deliver updated ITR-V acknowledgement."
      }
    ],
    keyConsiderations: [
      {
        title: "Cases Where ITR-U Is NOT Permitted",
        detail: "You CANNOT file ITR-U to claim a tax refund, increase an existing refund, reduce total tax liability, or declare a loss. It is also barred once reassessment/search/prosecution proceedings have already been initiated for that year."
      },
      {
        title: "ITR-U Can Be Filed Only Once Per Assessment Year",
        detail: "Unlike a Revised Return (which can be filed multiple times before 31st December), an Updated Return (ITR-U) can be filed only ONCE for a given assessment year — every AIS figure must be verified before uploading."
      }
    ],
    customSections: [
      {
        heading: "Revised Return vs Belated Return vs Updated Return (ITR-U)",
        bullets: [
          { label: "Revised Return — Section 139(5)", text: "Available up to 31st December of the assessment year (or before assessment completion) to correct an already filed return. No extra tax penalty; can claim higher refund or revise deductions." },
          { label: "Belated Return — Section 139(4)", text: "Available up to 31st December of the assessment year if you missed the 31st July original deadline. Attracts Section 234F late fee (up to ₹5,000)." },
          { label: "Updated Return (ITR-U) — Section 139(8A)", text: "Available up to 48 months from the end of the assessment year with tiered additional tax on aggregate tax + interest: 25% (within 12 months), 50% (12–24 months), 60% (24–36 months) and 70% (36–48 months)." }
        ]
      }
    ],
    postCompliance: [
      "E-Verify Within 30 Days: Ensure immediate Aadhaar OTP / DSC e-verification so the Revised or Updated Return is validly processed by CPC."
    ],
    faqs: [
      {
        question: "Can I file ITR-U to claim a tax refund or reduce my tax liability?",
        answer:
          "No. Under Section 139(8A), ITR-U cannot be filed to claim a refund, increase a refund, reduce tax payable or report a loss — it is strictly for declaring additional income/tax or filing a missed return with tax payable."
      },
      {
        question: "How many times can a Revised Return under Section 139(5) be filed?",
        answer:
          "A return can be revised multiple times before 31st December of the assessment year (or before completion of assessment, whichever is earlier), provided the revisions correct genuine omissions or mistakes."
      },
      {
        question: "Can I revise a Belated Return?",
        answer:
          "Yes. Even a Belated Return filed under Section 139(4) can be revised under Section 139(5) up to 31st December of the same assessment year."
      },
      {
        question: "Can I file ITR-U if I missed disclosing foreign shares/RSUs in an earlier year?",
        answer:
          "Where the assessment year falls within the ITR-U window and no proceedings are pending, filing ITR-U to declare omitted foreign income and complete Schedule FA helps proactively address compliance risk — consult us to evaluate the exact year and Black Money Act implications."
      }
    ]
  },
  {
    slug: "advance-tax-computation",
    title: "Advance Tax Computation",
    categorySlug: "income-tax",
    tagline:
      "Quarterly Advance Tax estimation and challan compliance (15 Jun, 15 Sep, 15 Dec & 15 Mar) to eliminate Section 234B & 234C penal interest.",
    overview:
      "Under Section 208 of the Income Tax Act, any taxpayer — salaried individual with capital gains/interest, freelancer, NRI, business, LLP or company — whose estimated annual tax liability after TDS/TCS is ₹10,000 or more must pay Advance Tax in quarterly instalments during the financial year itself. Accurate quarterly computation avoids mandatory 1% per month interest under Sections 234B and 234C.",
    overviewParagraphs: [
      "Many salaried individuals, stock-market investors, property sellers and business owners wait until July to compute their taxes — only to discover heavy, non-waivable penal interest under Sections 234B and 234C for failing to pay Advance Tax during the financial year. Under Section 208, whenever your estimated net Income Tax liability (after subtracting TDS/TCS) reaches ₹10,000 or more in a financial year, you must 'pay as you earn' across four quarterly instalments.",
      "Our Chartered Accountants review your year-to-date salary, business profits, capital gains on shares/property, rental income, interest and Form 26AS/AIS TDS credits every quarter — comparing Old vs New Regime impact — and deliver exact Challan 280 payment instructions before each due date."
    ],
    authority: "Income Tax Department (CBDT — e-Pay Tax Portal)",
    timeline: "Quarterly (before 15 Jun, 15 Sep, 15 Dec & 15 Mar)",
    benefits: [
      "Eliminates avoidable 1% per month statutory interest under Sections 234B and 234C",
      "Prevents sudden year-end cash-flow shocks when filing ITR in July or October",
      "Handles mid-year income spikes cleanly — such as capital gains on property/shares, ESOP vesting or dividend payouts",
      "Evaluates Old vs New Tax Regime mid-year so you never overpay or underpay advance instalments"
    ],
    eligibility: [
      "Salaried individuals with additional income (capital gains, bank/FD interest, rent, dividends or job change) where TDS leaves ₹10,000+ net tax due",
      "Professionals, freelancers, proprietors, Partnership Firms, LLPs and Companies",
      "NRIs with Indian capital gains or rental/interest income exceeding ₹10,000 net tax after TDS",
      "Exemption: Resident Senior Citizens (aged 60+) having NO income from business or profession are exempt from paying Advance Tax"
    ],
    documents: [
      "Year-to-date salary slips / Form 16 estimates (if salaried) or provisional P&L / Trial Balance (for businesses)",
      "Broker / mutual fund realised capital gains summary and property sale details (if any)",
      "Bank/FD interest, rent and dividend estimates",
      "Latest Form 26AS / AIS showing TDS/TCS already credited during the year"
    ],
    process: [
      {
        step: "YTD Income & TDS Credit Compilation",
        detail: "Consolidate actual income earned to date, projected balance-year income and TDS already deducted."
      },
      {
        step: "Regime & Tax Liability Computation",
        detail: "Compute exact tax under Old vs New Regime (or corporate/firm rates), factoring in special-rate capital gains."
      },
      {
        step: "Quarterly Instalment Calculation",
        detail: "Calculate net instalment payable (15% / 45% / 75% / 100% cumulative) after adjusting earlier challans."
      },
      {
        step: "e-Pay Tax Challan & Filing Alignment",
        detail: "Assist with online Challan (Minor Head 100 — Advance Tax) payment and archive receipts for smooth year-end ITR filing."
      }
    ],
    keyConsiderations: [
      {
        title: "Capital Gains & Dividend Instalment Relief (Proviso to Sec 234C)",
        detail: "Because capital gains and dividends cannot be predicted in advance, no Section 234C interest applies for earlier quarters — provided you pay the full tax on such realised gains in the REMAINING advance tax instalments (or by 31st March if realised after 15th March)."
      },
      {
        title: "15th March Single Instalment for Presumptive Taxpayers (44AD / 44ADA)",
        detail: "Eligible small businesses (Section 44AD) and specified professionals (Section 44ADA) are exempt from the June/September/December instalments and can pay 100% of Advance Tax in one shot by 15th March."
      }
    ],
    customSections: [
      {
        heading: "Advance Tax Due Dates, Percentages & Interest Penalties",
        bullets: [
          { label: "On or before 15th June", text: "At least 15% of total estimated annual tax liability." },
          { label: "On or before 15th September", text: "At least 45% cumulative of total estimated annual tax liability." },
          { label: "On or before 15th December", text: "At least 75% cumulative of total estimated annual tax liability." },
          { label: "On or before 15th March", text: "100% of total estimated annual tax liability (also the single due date for 44AD/44ADA presumptive taxpayers)." },
          { label: "Section 234C (Deferment Interest)", text: "1% per month for 3 months on shortfall in Jun/Sep/Dec instalments and 1 month on March shortfall." },
          { label: "Section 234B (Default Interest)", text: "1% per month from 1st April until payment if total Advance Tax paid by 31st March is less than 90% of assessed tax." }
        ]
      }
    ],
    postCompliance: [
      "Verify Challan in Form 26AS / AIS: Confirm every Advance Tax challan (BSR code, date, serial number) reflects under the correct Assessment Year before filing your ITR."
    ],
    faqs: [
      {
        question: "Do senior citizens need to pay Advance Tax?",
        answer:
          "Resident Senior Citizens (aged 60 years or above during the financial year) who do NOT have any income from business or profession are completely exempt from Advance Tax under Section 207(2) and can pay self-assessment tax at the time of ITR filing."
      },
      {
        question: "I am a salaried employee — why would I ever owe Advance Tax?",
        answer:
          "Employers deduct TDS only on salary. If you earn capital gains from stocks/mutual funds/property, sizable FD interest, rent, or switched jobs mid-year causing lower employer TDS, and your remaining tax due is ₹10,000+, Advance Tax applies."
      },
      {
        question: "What if I paid Advance Tax after 15th March (between 16th and 31st March)?",
        answer:
          "Any tax paid on or before 31st March is still treated as Advance Tax — avoiding Section 234B interest (if ≥ 90% paid), though 1% Section 234C interest applies for the 15th March deferment."
      },
      {
        question: "What happens if I accidentally overpay Advance Tax?",
        answer:
          "Any excess Advance Tax paid is refunded directly to your pre-validated bank account along with 6% p.a. statutory interest (Section 244A) once your ITR is processed."
      }
    ]
  },
  {
    slug: "capital-gains",
    title: "Capital Gains Advisory & Tax Filing",
    categorySlug: "income-tax",
    tagline:
      "Accurate Capital Gains computation, post-2024 indexation/grandfathering analysis, Section 54/54EC/54F exemption planning and ITR filing.",
    overview:
      "Profits from selling real estate, listed or unlisted equity shares, mutual funds, gold, debt funds or ESOPs/RSUs are taxed under the head 'Capital Gains' with distinct holding-period and special-rate rules. We compute exact gains, compare indexation vs flat 12.5% options for pre-July 2024 property, structure Section 54/54EC/54F reinvestments and file Schedule CG accurately.",
    overviewParagraphs: [
      "Following the Finance (No. 2) Act, 2024 overhaul of Capital Gains taxation in India, holding periods were simplified to two buckets (12 months for listed securities and 24 months for real estate, gold and unlisted shares), Long-Term Capital Gains (LTCG) moved to a uniform 12.5% rate, Short-Term Capital Gains (STCG) on listed equities increased to 20%, and the annual Section 112A LTCG exemption rose to ₹1.25 lakh.",
      "For Resident Individuals and HUFs selling immovable property acquired before 23rd July 2024, a crucial grandfathering choice applies — you can pay the LOWER of 12.5% without indexation OR 20% with indexation. Combining accurate cost-of-acquisition/improvement records with lawful Section 54, 54EC, 54F reinvestments and tax-loss harvesting can save lakhs in tax legally."
    ],
    authority: "Income Tax Department (CBDT)",
    timeline: "2–5 working days (pre-sale planning or annual ITR Schedule CG filing)",
    benefits: [
      "Exact LTCG vs STCG computation across real estate, equity shares, mutual funds, debt/gold funds, unlisted shares and foreign ESOPs/RSUs",
      "Side-by-side 12.5% (without indexation) vs 20% (with indexation) grandfathering comparison for resident pre-July 2024 property sales",
      "Structured Section 54, 54F and Section 54EC (₹50 lakh bond) tax-exemption planning and CGAS deposit guidance",
      "Tax-loss harvesting, intra-year set-off and 8-year carry-forward of capital losses in ITR-2 / ITR-3",
      "Reconciles broker/CAMS/KFintech statements and Section 50C stamp duty values against AIS/TIS"
    ],
    eligibility: [
      "Resident Individuals, HUFs, Partnership Firms, LLPs and Companies selling capital assets",
      "Homeowners selling residential/commercial real estate or ancestral/inherited property",
      "Investors and salaried professionals selling equities, mutual funds, unlisted shares or employer ESOPs/RSUs"
    ],
    documents: [
      "For Property: Original purchase deed / inheritance proof, sale deed, stamp duty receipts, brokerage/improvement bills and 1st April 2001 FMV valuation report (if acquired pre-2001)",
      "For Shares & Mutual Funds: Broker Tax P&L / Capital Gains statement, CAMS / KFintech statements and foreign brokerage/ESOP vesting reports",
      "Form 26AS, AIS, TIS and TDS certificates (Form 16B for property sales > ₹50 lakh)",
      "Proof of reinvestment in new residential house (Sec 54/54F), Section 54EC bonds or CGAS deposit"
    ],
    process: [
      {
        step: "Asset Classification & Cost Basis Audit",
        detail: "Verify exact holding period, acquisition cost (including 31 Jan 2018 grandfathering for equities & 1 Apr 2001 FMV for old property) and Section 50C circle rate."
      },
      {
        step: "Tax & Exemption Modelling",
        detail: "Compare 12.5% vs 20% with indexation (for resident pre-July 2024 property) and map Section 54 / 54EC / 54F exemptions and loss set-offs."
      },
      {
        step: "Advance Tax & CGAS Execution",
        detail: "Compute Advance Tax instalment on net taxable gains and guide CGAS / 54EC bond deposits before statutory cutoffs."
      },
      {
        step: "ITR Schedule CG Filing",
        detail: "Report every transaction cleanly in Schedule CG / Schedule 112A of ITR-2/ITR-3 with reconciled AIS and Form 16B credits."
      }
    ],
    keyConsiderations: [
      {
        title: "Resident Grandfathering Choice on Pre-23 July 2024 Property",
        detail: "If you are a Resident Individual or HUF selling land or building acquired BEFORE 23rd July 2024, Section 112 lets you pay whichever tax is LOWER: 12.5% without indexation OR 20% with CII indexation (note: indexation benefit is only for computing tax payable, not for creating a carry-forward loss)."
      },
      {
        title: "Capital Loss Set-Off & 8-Year Carry-Forward Rules",
        detail: "Short-Term Capital Losses (STCL) can be set off against BOTH STCG and LTCG; Long-Term Capital Losses (LTCL) can be set off ONLY against LTCG. Unadjusted losses carry forward for 8 assessment years ONLY if your ITR is filed on or before the 31st July due date."
      }
    ],
    customSections: [
      {
        heading: "Current Capital Gains Holding Periods & Tax Rates (Post-July 2024)",
        bullets: [
          { label: "Listed Equity Shares & Equity Mutual Funds (STT Paid)", text: "Holding > 12 months = LTCG at 12.5% above ₹1.25 lakh annual exemption (Sec 112A); Holding ≤ 12 months = STCG at 20% (Sec 111A)." },
          { label: "Real Estate (Land & Building)", text: "Holding > 24 months = LTCG at 12.5% (or lower of 12.5% / 20% indexed for resident pre-23 Jul 2024 properties); Holding ≤ 24 months = STCG at slab rates." },
          { label: "Unlisted Shares, Gold & Physical Assets", text: "Holding > 24 months = LTCG at 12.5% (no indexation); Holding ≤ 24 months = STCG at slab rates." },
          { label: "Specified Debt Mutual Funds (Section 50AA)", text: "Debt mutual funds (≤ 35% equity) acquired on/after 1st April 2023 are taxed at applicable slab rates regardless of holding period." }
        ]
      },
      {
        heading: "Primary Capital Gains Tax-Saving Exemptions",
        bullets: [
          { label: "Section 54 (Sale of Residential House)", text: "Reinvest LTCG (capped at ₹10 crore) in 1 residential house in India (or 2 houses once in a lifetime if LTCG ≤ ₹2 crore) within 1 year before or 2 years after sale (3 years for construction)." },
          { label: "Section 54EC (Capital Gains Bonds)", text: "Invest LTCG from land/building up to ₹50 lakh per financial year in NHAI/REC/PFC/IRFC bonds (5-year lock-in) within 6 months of sale." },
          { label: "Section 54F (Sale of Shares, Plot or Gold)", text: "Reinvest the NET SALE CONSIDERATION (capped at ₹10 crore) in 1 residential house in India, provided you own not more than 1 other residential house on the date of sale." }
        ]
      }
    ],
    postCompliance: [
      "Capital Gains Account Scheme (CGAS): Deposit unutilised reinvestment funds in a designated public-sector bank CGAS account on or before the 31st July ITR due date to preserve Section 54/54F exemptions.",
      "Observe 3-Year / 5-Year Lock-In: Do not sell the new Section 54/54F house within 3 years or encash/pledge Section 54EC bonds within 5 years."
    ],
    faqs: [
      {
        question: "Can I still claim indexation benefit when selling my house in India?",
        answer:
          "Yes — if you are a Resident Individual or HUF selling a property acquired BEFORE 23rd July 2024, the law lets you compute tax both ways (12.5% without indexation vs 20% with indexation) and pay whichever is lower."
      },
      {
        question: "Is the ₹1.25 lakh Section 112A LTCG exemption available every financial year?",
        answer:
          "Yes. Every financial year, up to ₹1,25,000 of aggregate long-term capital gains from STT-paid listed equity shares and equity mutual funds is completely tax-free."
      },
      {
        question: "What if I sell property below the government circle rate?",
        answer:
          "Under Section 50C, if the stamp duty value (circle rate) exceeds the actual sale price by more than 10%, the stamp duty value is deemed to be your sale consideration for computing capital gains."
      },
      {
        question: "Can I claim both Section 54 (new house) and Section 54EC (bonds) on the same property sale?",
        answer:
          "Yes. You can combine Section 54 and Section 54EC on the same long-term residential property sale (e.g., investing part of the gain in a new house and up to ₹50 lakh in 54EC bonds) to cover your full capital gain."
      }
    ]
  },
];
