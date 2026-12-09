import type { CatalogCategory, CatalogService } from "./types";

export const gstCategory: CatalogCategory = {
  slug: "gst",
  label: "GST",
  heading: "GST Registration, Return Filing & Advisory Services",
  description:
    "End-to-end Goods and Services Tax support — from new GSTIN registration, monthly/quarterly return filing and ITC reconciliation to LUT filings, amendments, revocations and departmental notice handling.",
  dropdownColumns: 1,
  faqs: [
    {
      question: "When is GST registration mandatory for a business in India?",
      answer:
        "GST registration is mandatory when aggregate annual turnover crosses ₹40 lakh for goods (₹20 lakh in special category states) or ₹20 lakh for services (₹10 lakh in special category states), as well as for inter-state taxable supplies, e-commerce sellers and reverse-charge taxpayers.",
    },
    {
      question: "What returns do regular GST taxpayers need to file?",
      answer:
        "Regular taxpayers file GSTR-1 (outward supplies) and GSTR-3B (summary return & tax payment) monthly or quarterly under the QRMP scheme, plus GSTR-9 (annual return) where applicable.",
    },
    {
      question: "How do you handle Input Tax Credit (ITC) reconciliation?",
      answer:
        "We reconcile your purchase register against GSTR-2B every filing cycle, flagging vendor mismatches early so your ITC claims stay compliant and notice-free.",
    },
  ],
};

export const gstServices: CatalogService[] = [
  {
    slug: "gst-registration",
    title: "GST Registration",
    categorySlug: "gst",
    tagline:
      "Obtain your 15-digit GSTIN smoothly with accurate HSN/SAC classification, document vetting and Aadhaar authentication.",
    overview:
      "GST Registration under the CGST/SGST Acts grants your business a unique 15-digit Goods and Services Tax Identification Number (GSTIN). It authorises you to collect GST on taxable supplies, issue GST-compliant tax invoices and claim Input Tax Credit (ITC) on business purchases.",
    overviewParagraphs: [
      "Goods and Services Tax (GST) Registration under the Central Goods and Services Tax (CGST) Act, 2017 and respective State GST Acts assigns your business a state-specific 15-digit GSTIN anchored to your PAN. Once registered, you are legally authorised to charge GST on taxable invoices, pass Input Tax Credit (ITC) to B2B customers and offset GST paid on your own business purchases and expenses.",
      "Operating without GST registration when statutorily liable attracts steep penalties under Section 122 (10% of tax due, subject to a minimum of ₹10,000, or 100% in cases of wilful evasion) and prevents onboarding on enterprise vendor portals or e-commerce marketplaces.",
      "Because GST authorities now conduct stringent risk-based scrutiny — including Aadhaar biometric verification and premises photo/utility checks — clean pre-filing vetting of address proofs, NOCs and HSN/SAC codes is essential to avoid REG-03 clarifications or rejection."
    ],
    authority: "Goods and Services Tax Network (GSTN)",
    timeline: "5–10 working days (up to 30 days if physical verification triggered)",
    benefits: [
      "Legal authority to collect GST, issue GST tax invoices and generate e-Way Bills",
      "Claim Input Tax Credit (ITC) on eligible raw materials, software, rent and business services",
      "Unrestricted inter-state selling and onboarding on Amazon, Flipkart, Blinkit and corporate portals",
      "Boosts B2B credibility since enterprise buyers prefer GST-registered vendors for ITC continuity",
      "Accurate HSN/SAC classification and Regular vs Composition scheme selection from day one"
    ],
    eligibility: [
      "Exclusive suppliers of goods crossing ₹40 lakh aggregate annual turnover (₹20 lakh in specified special-category states)",
      "Suppliers of services (or mixed goods & services) crossing ₹20 lakh aggregate annual turnover (₹10 lakh in specified special-category states)",
      "Mandatory regardless of turnover (Section 24): Inter-state taxable suppliers of goods, e-commerce sellers (unless exempt intra-state), RCM taxpayers, casual/non-resident taxable persons and input service distributors",
      "Voluntary registration available to any startup or B2B business below the threshold"
    ],
    documents: [
      "PAN card and Aadhaar card of proprietor / all partners / all directors",
      "Certificate of Incorporation (Company/LLP) or Partnership Deed",
      "Passport-size photographs of promoters and authorised signatory",
      "Principal place of business proof — latest electricity/water/property tax bill + rent agreement + signed owner NOC",
      "Board Resolution / Letter of Authorisation (for companies, LLPs and partnerships)",
      "Cancelled cheque or bank statement with IFSC (must be updated within 30 days of GSTIN grant under Rule 10A)"
    ],
    process: [
      {
        step: "Threshold & Scheme Evaluation",
        detail: "Assess Section 22/24 applicability, Regular vs Composition scheme, and exact 4/6-digit HSN/SAC codes."
      },
      {
        step: "Document & Premises Vetting",
        detail: "Verify utility bills, rent agreements, NOC wording and promoter KYC to prevent common REG-03 officer queries."
      },
      {
        step: "Form GST REG-01 Filing & Aadhaar Authentication",
        detail: "Submit REG-01 on the GST portal and complete Aadhaar OTP or GST Suvidha Kendra (GSK) biometric authentication."
      },
      {
        step: "Clarification Handling & GSTIN Grant (REG-06)",
        detail: "Respond to any REG-03 query promptly and deliver your 15-digit GST Registration Certificate (REG-06)."
      },
      {
        step: "Rule 10A Bank Update & Return Briefing",
        detail: "Add your business bank account on the GST portal within 30 days (mandatory to avoid suspension) and set up your monthly/QRMP filing calendar."
      }
    ],
    keyConsiderations: [
      {
        title: "Rule 10A — 30-Day Bank Account Deadline",
        detail: "After receiving your GSTIN, you MUST furnish valid business bank account details on the GST portal within 30 days (or before filing GSTR-1, whichever is earlier) — failing which your GSTIN is automatically suspended."
      },
      {
        title: "State-Specific GSTIN Rule",
        detail: "GST registration is state-wise. If you store inventory or open a branch/warehouse in another state, you must obtain a separate GSTIN for that state."
      }
    ],
    customSections: [
      {
        heading: "Regular GST Scheme vs Composition Scheme — Which Should You Choose?",
        bullets: [
          {
            label: "Regular GST Scheme",
            text: "No turnover ceiling; allows inter-state sales, e-commerce selling, collecting GST from customers and claiming full Input Tax Credit (ITC). Best for B2B businesses, startups, SaaS/exporters and scaling retailers."
          },
          {
            label: "Composition Scheme (Section 10)",
            text: "Available to eligible intra-state small traders/manufacturers (up to ₹1.5 crore turnover; 1% tax) and small service providers (up to ₹50 lakh; 6% tax). Lighter quarterly CMP-08 filing, but CANNOT collect GST from buyers, CANNOT claim ITC and CANNOT make inter-state supplies."
          }
        ]
      },
      {
        heading: "Understanding the 15-Digit GSTIN Format",
        intro:
          "Every GSTIN follows a structured 15-character code: first 2 digits = State Code (e.g., 06 for Haryana, 07 for Delhi), next 10 characters = Entity PAN, 13th digit = Entity registration count in that state, 14th character = 'Z' by default, and 15th character = Checksum digit."
      }
    ],
    postCompliance: [
      "Bank Account Update (Rule 10A): Mandatory within 30 days of GSTIN grant.",
      "Display GSTIN & Certificate: Display your GSTIN on the entrance name board and REG-06 certificate at the principal place of business.",
      "Monthly / Quarterly Returns: File GSTR-1 and GSTR-3B on schedule (including NIL returns when there are zero sales) to avoid ₹20–₹50/day late fees and suo-motu cancellation."
    ],
    faqs: [
      {
        question: "Is physical verification required for GST registration?",
        answer:
          "If Aadhaar authentication is completed successfully and the application is not flagged by GSTN's risk parameters, registration is normally granted without physical verification. High-risk applications may require GSK biometric verification or officer site inspection."
      },
      {
        question: "Can I register for GST using a residential address?",
        answer:
          "Yes, a residential address is permitted for freelancers, consultants and home-based businesses if backed by a recent electricity/utility bill and an owner NOC (plus rent agreement if rented)."
      },
      {
        question: "What happens if I don't file GST returns after getting a GSTIN?",
        answer:
          "Even if there are zero transactions in a month/quarter, filing NIL returns is mandatory. Continuous non-filing for 6 months (or 2 consecutive quarters under QRMP) triggers automatic GSTIN suspension and cancellation."
      },
      {
        question: "Can a single PAN have multiple GST registrations?",
        answer:
          "Yes. You must take a separate GSTIN for each state where you have a place of business, and you may also opt for separate GSTINs for distinct business verticals within the same state."
      },
      {
        question: "Is GST registration mandatory for freelancers exporting IT or consulting services abroad?",
        answer:
          "Export of services is treated as an inter-state supply, but service exporters are exempt from mandatory GST registration until aggregate turnover crosses ₹20 lakh (₹10 lakh in special states). Once registered, filing a GST LUT lets you export at 0% GST."
      }
    ]
  },
  {
    slug: "gst-return-filing",
    title: "GST Return Filing by Accountant",
    categorySlug: "gst",
    tagline:
      "Monthly and quarterly GSTR-1, GSTR-3B and GSTR-2B reconciliation managed accurately by dedicated CA professionals.",
    overview:
      "Timely GST return filing with proper GSTR-2B reconciliation is essential to avoid late fees, interest under Section 50, ITC blocking and departmental notices. Our team handles invoice validation, outward supply reporting (GSTR-1), ITC matching against GSTR-2B and summary tax filing (GSTR-3B) every cycle.",
    overviewParagraphs: [
      "Under the GST regime, filing returns is no longer just a data-entry exercise — GSTN automatically cross-checks your GSTR-1 outward sales, e-Way Bills, e-Invoices, GSTR-2B auto-drafted Input Tax Credit (ITC) and GSTR-3B tax payments every single month. Even small mismatches automatically trigger DRC-01B, DRC-01C or ASMT-10 compliance notices.",
      "Our Chartered Accountancy team manages your complete monthly or quarterly (QRMP) filing cycle: validating customer GSTINs and HSN summaries, filing GSTR-1/IFF accurately, reconciling every purchase invoice against GSTR-2B under Rule 36(4), checking Reverse Charge Mechanism (RCM) liabilities and closing GSTR-3B cleanly before due dates."
    ],
    authority: "Goods and Services Tax Network (GSTN)",
    timeline: "Monthly / Quarterly (before 11th, 13th, 20th / 22nd / 24th statutory due dates)",
    benefits: [
      "Zero missed deadlines with proactive monthly/quarterly reminders and compliance calendars",
      "Line-by-line GSTR-2B vs Purchase Register ITC reconciliation preventing Rule 36(4) disallowances",
      "Accurate reporting of B2B, B2C, zero-rated exports (LUT/IGST), credit/debit notes and RCM",
      "Early flagging of non-compliant vendors who haven't filed their GSTR-1 so you protect your cash flow",
      "Clean alignment with Tally / Zoho Books ledgers, making annual GSTR-9 and audits effortless"
    ],
    eligibility: [
      "All active Regular GST taxpayers (Monthly filers and QRMP quarterly filers)",
      "Composition Scheme dealers filing quarterly Form CMP-08 and annual Form GSTR-4",
      "Active GSTIN holders with zero monthly sales requiring mandatory NIL return filings"
    ],
    documents: [
      "Monthly/quarterly sales register and B2B/B2C tax invoices with HSN summary",
      "Purchase register and supplier tax invoices (including RCM expenses like GTA/legal fees)",
      "Credit notes, debit notes, advance receipts and export shipping bills / FIRCs",
      "E-Way Bill and e-Invoice summaries (where applicable)",
      "GST portal credentials / OTP access for authorised signatory verification"
    ],
    process: [
      {
        step: "Invoice & Rate Validation",
        detail: "Verify buyer GSTINs, place-of-supply (CGST+SGST vs IGST), HSN codes and e-Invoice/e-Way Bill alignment."
      },
      {
        step: "GSTR-1 / IFF Filing",
        detail: "Upload outward supplies and file GSTR-1 (by 11th monthly / 13th quarterly) or IFF (by 13th) so your B2B clients receive timely ITC."
      },
      {
        step: "GSTR-2B ITC Reconciliation",
        detail: "Download auto-generated GSTR-2B after the 14th, reconcile against your purchase register and flag missing/ineligible ITC (Section 17(5))."
      },
      {
        step: "Net Tax Computation & GSTR-3B Filing",
        detail: "Share net tax liability summary (after ITC offset & RCM) for approval, generate PMT-06 challan if payable and file GSTR-3B before due date."
      }
    ],
    keyConsiderations: [
      {
        title: "IMS (Invoice Management System) & GSTR-2B",
        detail: "With GSTN's Invoice Management System (IMS), recipients can accept, reject or keep supplier invoices pending before GSTR-2B is generated — proactive review avoids erroneous ITC claims."
      },
      {
        title: "Section 17(5) Blocked Credits",
        detail: "Certain business expenses (such as passenger motor vehicles, food/catering, club memberships and personal consumption) are statutorily blocked from ITC under Section 17(5) — claiming them invites interest and penalties."
      }
    ],
    customSections: [
      {
        heading: "Key GST Return Forms & Statutory Due Dates",
        bullets: [
          {
            label: "GSTR-1 (Monthly Regular)",
            text: "Outward supplies statement — due on the 11th of the following month (13th of the month following the quarter under QRMP)."
          },
          {
            label: "GSTR-3B (Monthly Regular)",
            text: "Summary return and tax payment — due on the 20th of the following month (22nd or 24th following the quarter under QRMP depending on state)."
          },
          {
            label: "PMT-06 (QRMP Monthly Tax Payment)",
            text: "Monthly self-assessment/fixed-sum tax deposit for QRMP taxpayers — due on the 25th of the first two months of each quarter."
          },
          {
            label: "CMP-08 & GSTR-4 (Composition Dealers)",
            text: "Quarterly tax payment statement due by 18th following each quarter; annual GSTR-4 due by 30th June."
          }
        ]
      },
      {
        heading: "Late Fees & Interest on Delayed GST Returns",
        bullets: [
          {
            label: "Late Fee (Section 47)",
            text: "₹50 per day (₹25 CGST + ₹25 SGST) for regular returns, or ₹20 per day for NIL returns, subject to statutory turnover-based caps."
          },
          {
            label: "Interest on Late Tax Payment (Section 50)",
            text: "18% per annum on net cash tax paid after the due date (and up to 24% on wrongful ITC availed and utilised)."
          }
        ]
      }
    ],
    postCompliance: [
      "Quarterly/Annual Ledger Reconciliation: Reconcile Electronic Credit, Cash and Liability ledgers on GSTN with your accounting books every quarter.",
      "Annual Return (GSTR-9 / 9C): Plan annual reconciliation well before the 31st December deadline if turnover exceeds ₹2 crore / ₹5 crore."
    ],
    faqs: [
      {
        question: "What is the difference between Monthly and QRMP GST filing?",
        answer:
          "Taxpayers with aggregate turnover up to ₹5 crore can opt for the Quarterly Return Monthly Payment (QRMP) scheme — filing GSTR-1 and GSTR-3B quarterly while depositing tax monthly via PMT-06 and optionally uploading B2B invoices via IFF."
      },
      {
        question: "Can I claim ITC if a supplier has not uploaded my invoice in their GSTR-1?",
        answer:
          "No. Under Rule 36(4), ITC can only be availed to the extent invoices appear in your auto-generated GSTR-2B statement."
      },
      {
        question: "What is Reverse Charge Mechanism (RCM) in GST?",
        answer:
          "Under RCM, the recipient of specified goods or services (such as Goods Transport Agency freight, advocate/legal services or import of services from abroad) must pay GST directly in cash and can then claim eligible ITC."
      },
      {
        question: "Do you also reconcile GST books with Tally or Zoho Books?",
        answer:
          "Yes. We align your accounting software sales, purchase and GST ledgers with the GST portal every cycle so there are no year-end surprises."
      }
    ]
  },
  {
    slug: "gst-lut",
    title: "GST LUT Form (Letter of Undertaking)",
    categorySlug: "gst",
    tagline:
      "Export goods or services at zero-rated GST without paying IGST upfront by filing Form GST RFD-11 every financial year.",
    overview:
      "A Letter of Undertaking (LUT) filed in Form GST RFD-11 allows registered exporters of goods and services (including SaaS, IT consultants and freelancers serving overseas clients) to make zero-rated exports without paying IGST at the time of supply, preserving working capital.",
    overviewParagraphs: [
      "Under Section 16 of the IGST Act, 2017, exports of goods and services as well as supplies to Special Economic Zone (SEZ) units/developers are treated as 'Zero-Rated Supplies'. Exporters have two statutory routes: either pay IGST upfront and later claim a refund, OR furnish a Letter of Undertaking (LUT) in Form GST RFD-11 and export completely without paying IGST.",
      "Filing an LUT takes just a few days online and immediately protects your cash flow — especially critical for Indian IT/SaaS companies, digital agencies, consultants, freelancers and merchandise exporters billing overseas clients regularly.",
      "An LUT is valid strictly for one financial year (1st April to 31st March) and must be renewed at the start of every new financial year before issuing the first zero-rated export invoice."
    ],
    authority: "Goods and Services Tax Network (GSTN)",
    timeline: "1–3 working days",
    benefits: [
      "Export goods and services at 0% GST without locking working capital in upfront IGST payments",
      "Avoids lengthy refund processing queues and bank-account validation delays",
      "Still lets you claim cash refunds of accumulated Input Tax Credit (ITC) on domestic business inputs",
      "Simple online filing in Form GST RFD-11 valid for the entire financial year"
    ],
    eligibility: [
      "Any GST-registered taxpayer exporting goods or services outside India or supplying to SEZ units/developers",
      "Must not have been prosecuted for any offence under CGST/IGST/existing laws involving tax evasion exceeding ₹2.5 crore (in which case a Bond with bank guarantee is required instead of LUT)"
    ],
    documents: [
      "Active GSTIN and GST portal credentials",
      "Previous financial year LUT ARN acknowledgement (if renewing)",
      "Name, address and occupation of two independent witnesses",
      "Authorised signatory Class-3 DSC or EVC (OTP) access"
    ],
    process: [
      {
        step: "Export Qualification Check",
        detail: "Confirm that your overseas supply satisfies 'Export of Services' / 'Export of Goods' conditions under Section 2(6) of the IGST Act."
      },
      {
        step: "Form GST RFD-11 Preparation",
        detail: "Prepare the LUT undertaking declarations along with witness particulars and prior LUT reference."
      },
      {
        step: "Portal Filing & ARN Generation",
        detail: "Submit Form GST RFD-11 on the GST portal via DSC/EVC and obtain immediate ARN acknowledgement."
      },
      {
        step: "Export Invoice Formatting Guidance",
        detail: "Provide the mandatory LUT endorsement wording to display on all your zero-rated export invoices."
      }
    ],
    keyConsiderations: [
      {
        title: "Mandatory Endorsement on Export Invoices",
        detail: "Every export invoice raised under LUT must carry the exact declaration: 'SUPPLY MEANT FOR EXPORT / SUPPLY TO SEZ UNIT OR SEZ DEVELOPER FOR AUTHORISED OPERATIONS UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX'."
      },
      {
        title: "Foreign Exchange Realisation Time Limits",
        detail: "For export of services, foreign exchange must be realised within 1 year (or RBI-extended period) from the invoice date, backed by e-FIRC / e-BRC; for goods, export must occur within 3 months of invoice date."
      }
    ],
    customSections: [
      {
        heading: "Export Under LUT vs Export With IGST Payment",
        bullets: [
          {
            label: "Export Under LUT (Without IGST)",
            text: "No cash outflow at the time of invoicing; ideal for service exporters, SaaS startups, freelancers and businesses wanting clean working capital. Accumulated domestic ITC can still be refunded via Form RFD-01."
          },
          {
            label: "Export With IGST Payment",
            text: "Requires paying IGST upfront in GSTR-3B and claiming automated customs refund (for goods) or RFD-01 refund (for services) — useful mainly when encashing large unutilised ITC balances."
          }
        ]
      },
      {
        heading: "5 Conditions for 'Export of Services' Under Section 2(6) of IGST Act",
        bullets: [
          { label: "Location", text: "Supplier is located in India and the recipient is located outside India." },
          { label: "Place of Supply", text: "Place of supply of service is outside India." },
          { label: "Foreign Currency Payment", text: "Payment is received in convertible foreign exchange (or permitted INR via Special Rupee Vostro Account) with e-FIRC proof." },
          { label: "Distinct Persons", text: "Supplier and recipient are NOT merely establishments of a distinct person (e.g., Indian branch billing its own foreign head office)." }
        ]
      }
    ],
    postCompliance: [
      "Annual Renewal Before 1st April: Renew Form GST RFD-11 at the start of every new financial year before raising export invoices.",
      "Report Export Invoices in GSTR-1 Table 6A & GSTR-3B Table 3.1(b) every filing cycle.",
      "Preserve e-FIRC / Bank Realisation Certificates (e-BRC) for every overseas remittance to substantiate zero-rated status during GST audits."
    ],
    faqs: [
      {
        question: "How long is a GST LUT valid?",
        answer:
          "An LUT is valid strictly for one financial year (1st April to 31st March) and must be renewed every April."
      },
      {
        question: "Is LUT required for Indian freelancers exporting software or consulting services?",
        answer:
          "Yes. If you hold a GST registration and bill overseas clients in foreign currency, filing an LUT lets you invoice at 0% GST without paying 18% IGST upfront."
      },
      {
        question: "What if I already issued an export invoice in April before renewing my LUT?",
        answer:
          "CBIC circulars allow condonation of procedural delay in filing LUT where exports actually occurred — file the LUT immediately and consult us so your GSTR-1/3B reporting stays compliant."
      },
      {
        question: "Does an LUT require officer approval or physical visit to the GST department?",
        answer:
          "No. Form GST RFD-11 is deemed accepted automatically upon online submission and ARN generation on the GST portal."
      }
    ]
  },
  {
    slug: "gst-notice",
    title: "GST Notice Reply & Representation",
    categorySlug: "gst",
    tagline:
      "Structured CA analysis, reconciliation and legal drafting for ASMT-10, DRC-01, REG-17 and GST audit notices.",
    overview:
      "Receiving a GST notice — whether for GSTR-1 vs GSTR-3B differences, GSTR-2B ITC mismatches, e-way bill discrepancies or show-cause proceedings — requires a timely, evidence-backed response. We analyse the underlying data, prepare reconciliations and draft legally sound replies on the GST portal.",
    overviewParagraphs: [
      "GST departments increasingly rely on automated data analytics comparing your GSTR-1, GSTR-3B, GSTR-2B, e-Way Bills, e-Invoices and Income Tax turnover (Form 26AS / ITR). Even innocent clerical errors, timing differences in ITC claims, or a supplier's retrospective GST cancellation can trigger formal notices such as ASMT-10, DRC-01A, DRC-01 or REG-17.",
      "How you respond at the very first stage (ASMT-10 or DRC-01A) often determines whether the proceeding is dropped cleanly or escalates into a confirmed demand order with 10%–100% penalty and bank attachment. We perform a line-by-line factual reconciliation and draft legally reasoned submissions grounded in the CGST Act, CBIC circulars and judicial precedents."
    ],
    authority: "Central GST (CGST) & State GST (SGST) Departments / Appellate Authorities",
    timeline: "3–7 working days (prioritised strictly by statutory reply deadline)",
    benefits: [
      "Line-by-line data reconciliation (Books vs GSTR-1 vs GSTR-3B vs GSTR-2B) before replying",
      "Legally robust drafting citing exact CGST Act sections, CBIC circulars and High Court rulings",
      "Timely electronic filing on the GST portal preventing ex-parte adjudication orders",
      "Complete representation from scrutiny (ASMT-10) through Show Cause Notice (DRC-01), personal hearings and APL-01 appeals"
    ],
    eligibility: [
      "Taxpayers receiving ASMT-10 scrutiny notices, DRC-01A intimations or DRC-01 Show Cause Notices",
      "Businesses facing REG-17 suspension/cancellation notices or Section 65 GST departmental audits (ADT-01)",
      "Taxpayers seeking rectification (Section 161) or appeal filing (Form GST APL-01) against adverse orders"
    ],
    documents: [
      "Copy of the GST notice, summary (DRC-01) and annexures from the 'Additional Notices & Orders' tab",
      "Filed GSTR-1, GSTR-3B, GSTR-2B, GSTR-9 and Electronic Credit/Cash Ledger extracts for the period",
      "Books of accounts, audited financials, sales/purchase registers and supporting tax invoices",
      "E-Way Bills, lorry receipts (LR), bank payment proofs and vendor confirmations (for ITC disputes)"
    ],
    process: [
      {
        step: "Notice Diagnosis & Limitation Check",
        detail: "Review the statutory section invoked (Sec 61, 73, 74, 74A or 29), exact tax period, limitation validity and reply deadline."
      },
      {
        step: "Deep Reconciliation & Evidence Building",
        detail: "Reconcile books against GSTN data to separate genuine clerical/timing differences from any actual liability."
      },
      {
        step: "Legal & Factual Reply Drafting",
        detail: "Draft a clear, point-by-point submission (ASMT-11 / DRC-06) with indexed invoice, payment and circular annexures."
      },
      {
        step: "Portal Submission & Personal Hearing",
        detail: "Upload the reply on the GST portal, seek/attend personal hearing where required and track the drop/adjudication order."
      }
    ],
    keyConsiderations: [
      {
        title: "Always Check 'Additional Notices & Orders' Tab",
        detail: "Many taxpayers miss critical DRC-01 notices because they appear under 'Services → User Services → View Additional Notices and Orders' rather than the main Notices tab — leading to ex-parte orders."
      },
      {
        title: "Section 74A (Unified Demand Framework)",
        detail: "From FY 2024-25 onwards, Section 74A replaces separate Sections 73 and 74 with a unified 42-month limitation timeline and tiered penalty relief if tax is settled promptly."
      }
    ],
    customSections: [
      {
        heading: "Common GST Notices Explained & How to Respond",
        bullets: [
          {
            label: "Form GST ASMT-10 (Return Scrutiny — Sec 61)",
            text: "Issued for mismatches between GSTR-1/3B/2B or e-Way Bills. Replied via Form ASMT-11 within 30 days with reconciliation proof to get proceedings dropped (ASMT-12)."
          },
          {
            label: "Form GST DRC-01A & DRC-01 (Show Cause Notice — Sec 73/74/74A)",
            text: "Formal tax demand notice proposing tax, interest and penalty. Requires a detailed legal reply in Form DRC-06 plus personal hearing before an adjudication order (DRC-07) is passed."
          },
          {
            label: "Form GST REG-17 (Suspension / Cancellation Notice)",
            text: "Issued for non-filing of returns or alleged premises/ITC irregularities. Replied via Form REG-18 within 7 working days to lift suspension."
          },
          {
            label: "Form GST ADT-01 (Departmental Audit — Sec 65)",
            text: "Notice for comprehensive books-of-accounts audit by GST audit officers — requires structured record compilation and audit-para rebuttals."
          }
        ]
      }
    ],
    postCompliance: [
      "Track Adjudication Order (DRC-07): If an adverse order is passed, evaluate Section 161 rectification or file an appeal (Form GST APL-01) within 3 months (with 10% disputed tax pre-deposit)."
    ],
    faqs: [
      {
        question: "What happens if a GST notice is ignored?",
        answer:
          "Ignoring a GST notice typically results in an ex-parte DRC-07 demand order confirming full tax, 18%–24% interest and penalty, followed by Electronic Credit Ledger blocking, GSTIN suspension or bank account attachment."
      },
      {
        question: "Can we settle part of a demand voluntarily via DRC-03 while contesting the rest?",
        answer:
          "Yes. Where a small genuine variance exists alongside an erroneous demand, paying only the admitted portion via Form DRC-03 while contesting the rest reduces interest and penalty exposure."
      },
      {
        question: "Can you help with both Central (CGST) and State (SGST) notices across India?",
        answer:
          "Yes. Because GST proceedings and replies are conducted digitally on the GST portal, we handle CGST and SGST notices across jurisdictions nationwide."
      },
      {
        question: "What if the officer already passed an ex-parte order before I noticed it?",
        answer:
          "Depending on the date of the order, we can evaluate filing a Section 161 Rectification Application (within 3/6 months for errors apparent on record) or an appeal before the First Appellate Authority in Form GST APL-01."
      }
    ]
  },
  {
    slug: "gst-annual-return",
    title: "GST Annual Return Filing (GSTR-9 & 9C)",
    categorySlug: "gst",
    tagline:
      "Comprehensive annual GST reconciliation and filing of GSTR-9 and GSTR-9C aligned with your audited financial statements.",
    overview:
      "Form GSTR-9 consolidates all outward supplies, inward supplies, ITC availed/reversed and taxes paid across a financial year, while Form GSTR-9C reconciles GST returns with the audited annual financial statements. Proper annual reconciliation protects you against future scrutiny and departmental audits.",
    overviewParagraphs: [
      "Form GSTR-9 is the annual consolidation return for regular GST taxpayers, bringing together every outward supply, inward supply, Input Tax Credit (ITC) claimed/reversed, HSN summary and tax paid across all 12 months of the financial year. Form GSTR-9C is a self-certified reconciliation statement matching your annual GST turnover and ITC directly against your audited Balance Sheet and Profit & Loss Statement.",
      "Because GSTR-9 CANNOT be revised once filed — and GST audit officers use GSTR-9 and GSTR-9C as their primary checklist when issuing Section 61/65/73 notices — rigorous pre-filing reconciliation is one of the highest-value compliance exercises a business does all year."
    ],
    authority: "Goods and Services Tax Network (GSTN)",
    timeline: "5–12 working days (statutory due date: 31st December annually)",
    benefits: [
      "Complete 4-way reconciliation: Audited Books vs GSTR-1 vs GSTR-3B vs GSTR-2B",
      "Clean reporting of prior-year spillovers, Table 8A/8C ITC matching and HSN summaries",
      "Identifies any genuine tax shortfall early for voluntary DRC-03 settlement before notices arrive",
      "Self-certified Form GSTR-9C reconciliation statement prepared by experienced Chartered Accountants"
    ],
    eligibility: [
      "GSTR-9 Mandatory: Regular GST taxpayers with aggregate annual PAN-level turnover exceeding ₹2 crore",
      "GSTR-9C Mandatory: Regular GST taxpayers with aggregate annual PAN-level turnover exceeding ₹5 crore",
      "Optional / Voluntary: Taxpayers below ₹2 crore may still perform annual reconciliation for clean audit hygiene"
    ],
    documents: [
      "Audited Financial Statements (Balance Sheet, P&L, Notes to Accounts and Trial Balance)",
      "All filed GSTR-1, GSTR-3B and GSTR-2B statements for the financial year (plus April–November of next FY for spillover adjustments)",
      "Rate-wise sales register, credit/debit notes and HSN-wise outward & inward summaries",
      "ITC register, RCM working, Rule 42/43 reversals and any DRC-03 payments already made"
    ],
    process: [
      {
        step: "Annual Portal & Book Data Extraction",
        detail: "Compile full-year GSTR-1, GSTR-3B, GSTR-2B and audited financial statements state-wise."
      },
      {
        step: "Turnover, Tax & Table 8 ITC Reconciliation",
        detail: "Reconcile book revenue (including unbilled revenue, advances & exempt income) against GST returns and verify Table 8A vs 8B/8C ITC."
      },
      {
        step: "Variance Review & DRC-03 Assessment",
        detail: "Walk management through every reconciliation line item and compute any voluntary DRC-03 liability if payable."
      },
      {
        step: "Final GSTR-9 & GSTR-9C Filing",
        detail: "File GSTR-9 (and GSTR-9C where turnover > ₹5 crore) before 31st December and deliver complete working papers."
      }
    ],
    keyConsiderations: [
      {
        title: "No Revision After Submission",
        detail: "Unlike Income Tax returns, GSTR-9 and GSTR-9C CANNOT be revised once submitted on the GST portal — every table must be reconciled accurately before filing."
      },
      {
        title: "PAN-Level Aggregate Turnover Limit",
        detail: "The ₹2 crore (GSTR-9) and ₹5 crore (GSTR-9C) thresholds are calculated on PAN-level all-India aggregate turnover (including exempt supplies and stock transfers), not just a single state GSTIN."
      }
    ],
    customSections: [
      {
        heading: "Key Reconciliations Covered in GSTR-9 & GSTR-9C",
        bullets: [
          { label: "Turnover Reconciliation (Table 5 of 9C)", text: "Reconciles audited revenue with GST turnover after adjusting unbilled revenue, credit notes, advances, deemed supplies and state-wise branch transfers." },
          { label: "Rate-Wise Tax Reconciliation (Table 9 of 9C)", text: "Cross-checks 0%, 5%, 12%, 18%, 28% and RCM liabilities against actual tax paid in GSTR-3B." },
          { label: "ITC Table 6, 7 & 8 Matching", text: "Segregates Inputs, Input Services and Capital Goods ITC, verifies Rule 37/42/43 reversals and reconciles GSTR-2B auto-populated ITC (Table 8A)." },
          { label: "Late Fee Caps on GSTR-9", text: "Late filing attracts turnover-tiered daily late fees (₹50–₹200/day capped at 0.04%–0.25% of state turnover) plus general penalty risks." }
        ]
      }
    ],
    postCompliance: [
      "Preserve Working Papers for 6+ Years: Retain the complete GSTR-9/9C reconciliation file and invoice schedules for statutory departmental audit windows.",
      "Settle Admitted Shortfalls: Pay any unreconciled liability identified in GSTR-9/9C via Form DRC-03 in cash."
    ],
    faqs: [
      {
        question: "What is the due date for filing GSTR-9 and GSTR-9C?",
        answer:
          "The statutory due date is 31st December following the end of the relevant financial year."
      },
      {
        question: "Can GSTR-9 be revised after filing?",
        answer:
          "No. GSTR-9 cannot be revised once submitted, which makes thorough pre-filing CA reconciliation critical."
      },
      {
        question: "Can I claim missed ITC of a previous year through GSTR-9?",
        answer:
          "No. GSTR-9 is strictly a consolidation and disclosure return — additional ITC cannot be claimed through GSTR-9 (missed ITC must be claimed within the Section 16(4) deadline of 30th November in GSTR-3B)."
      },
      {
        question: "Who is exempt from filing GSTR-9?",
        answer:
          "Regular taxpayers with aggregate turnover up to ₹2 crore (notified annually), Composition taxpayers (who file GSTR-4), Input Service Distributors, Casual/Non-Resident Taxable Persons and TDS/TCS deductors."
      }
    ]
  },
  {
    slug: "gst-registration-for-foreigners",
    title: "GST Registration for Foreigners (NRTP)",
    categorySlug: "gst",
    tagline:
      "Mandatory GST registration for Non-Resident Taxable Persons making occasional or project-based taxable supplies in India.",
    overview:
      "Foreign businesses or individuals without a fixed place of business in India who supply taxable goods or services in India (such as exhibitions, events, installations or short-term projects) must register as a Non-Resident Taxable Person (NRTP) using Form GST REG-09 at least 5 days before commencing business.",
    overviewParagraphs: [
      "Under Section 2(77) and Section 24(v) of the CGST Act, 2017, any foreign individual or overseas company that occasionally makes taxable supplies of goods or services in India — without having a fixed place of business or residence in India — must obtain temporary GST registration as a Non-Resident Taxable Person (NRTP) via Form GST REG-09.",
      "Common scenarios include international companies exhibiting and selling products at Indian trade fairs, foreign turnkey contractors executing short-term on-site equipment installations, or overseas event organisers hosting ticketed conferences in India. Unlike regular Indian taxpayers, NRTPs do not get any turnover threshold exemption and must deposit estimated GST in advance before the temporary GSTIN is activated."
    ],
    authority: "Goods and Services Tax Network (GSTN)",
    timeline: "5–10 working days (must apply at least 5 days prior to commencement)",
    benefits: [
      "Full GST compliance for foreign companies participating in Indian trade fairs, exhibitions or short-term projects",
      "Enables lawful GST tax invoicing and customs clearance of imported exhibition goods",
      "Clear onboarding of an Indian resident authorised signatory with valid PAN",
      "Complete handling of advance tax estimation, GSTR-5 filing and excess cash-deposit refund"
    ],
    eligibility: [
      "Foreign individuals or overseas corporate entities making taxable supplies in India without a fixed establishment",
      "Mandatory regardless of turnover — the ₹20/40 lakh threshold exemption does not apply",
      "Requires appointing an Indian resident individual holding a valid PAN as Authorised Signatory"
    ],
    documents: [
      "Self-attested Passport (for foreign individuals) or Foreign Certificate of Incorporation & Tax Identification Number / Unique Entity Number (for foreign companies)",
      "PAN card, Aadhaar card and photograph of the Indian resident Authorised Signatory",
      "Board Resolution / Power of Attorney authorising the Indian signatory (signed by foreign company directors)",
      "Indian venue / exhibition / temporary site address proof and NOC",
      "Indian bank account details (if claiming refund of unutilised advance deposit)"
    ],
    process: [
      {
        step: "Supply Scope & Advance Tax Estimation",
        detail: "Assess the exact duration of India supplies and compute estimated output GST for the advance deposit."
      },
      {
        step: "Form GST REG-09 Filing",
        detail: "Submit Form GST REG-09 electronically at least 5 days before commencing business in India."
      },
      {
        step: "Advance Tax Deposit Against TRN",
        detail: "Deposit estimated GST in the Electronic Cash Ledger against the generated Temporary Reference Number (TRN)."
      },
      {
        step: "Temporary GSTIN & GSTR-5 Returns",
        detail: "Obtain GSTIN valid for up to 90 days, file monthly GSTR-5 returns and apply for refund of any surplus cash balance after closure."
      }
    ],
    keyConsiderations: [
      {
        title: "Restricted Input Tax Credit (ITC)",
        detail: "An NRTP can claim Input Tax Credit ONLY on IGST paid on goods/services directly imported by them — domestic Indian purchase ITC is not available to an NRTP."
      },
      {
        title: "Extending Validity Beyond 90 Days",
        detail: "Initial NRTP registration is valid for the requested period or 90 days (whichever is earlier), extendable once by up to 90 more days via Form GST REG-11 before expiry."
      }
    ],
    customSections: [
      {
        heading: "NRTP vs Regular Indian Subsidiary GST Registration",
        bullets: [
          {
            label: "Non-Resident Taxable Person (NRTP — REG-09)",
            text: "Best for one-off exhibitions, trade fairs or short projects under 90–180 days with no permanent Indian office; requires advance tax deposit and monthly Form GSTR-5."
          },
          {
            label: "Regular GSTIN (via Indian Subsidiary / Branch)",
            text: "Best for ongoing Indian commercial operations; grants full domestic ITC, no advance tax deposit requirement and standard GSTR-1/3B filings."
          }
        ]
      }
    ],
    postCompliance: [
      "Form GSTR-5 Filing: Mandatory monthly by the 13th of the following month (or within 7 days after expiry of registration validity, whichever is earlier).",
      "Refund of Excess Advance Tax: Claim refund of any surplus advance cash deposit through the final GSTR-5 return."
    ],
    faqs: [
      {
        question: "Does the ₹20/40 lakh threshold exemption apply to Non-Resident Taxable Persons?",
        answer:
          "No. Under Section 24(v) of the CGST Act, GST registration is mandatory from the very first rupee of taxable supply in India for an NRTP."
      },
      {
        question: "How long is an NRTP GST registration valid?",
        answer:
          "It is valid for the period specified in the application or 90 days from the effective date, whichever is earlier, and can be extended once by up to 90 additional days via Form REG-11."
      },
      {
        question: "Does a foreign company need an Indian PAN to apply as an NRTP?",
        answer:
          "No. A foreign entity can apply using its home-country Tax Identification Number (TIN) or Incorporation Number, while the Indian resident Authorised Signatory must hold a valid Indian PAN."
      },
      {
        question: "What happens if an NRTP's actual sales are lower than the estimated advance tax deposited?",
        answer:
          "After filing all GSTR-5 returns for the registration period, any excess advance cash balance remaining in the Electronic Cash Ledger can be claimed back as a refund."
      }
    ]
  },
  {
    slug: "gst-amendment",
    title: "GST Amendment",
    categorySlug: "gst",
    tagline:
      "Update core and non-core details on your GST registration — business address, legal/trade name, directors, bank or HSN codes.",
    overview:
      "Whenever there is a change in your business particulars — such as shifting your principal place of business, adding an additional warehouse/branch, updating partners/directors, changing your trade name or updating bank accounts — you must report the change on the GST portal via Form GST REG-14 within 15 days.",
    overviewParagraphs: [
      "Under Section 28 of the CGST Act, 2017 and Rule 19 of the CGST Rules, every registered taxpayer is legally obligated to intimate changes in their business particulars on the GST portal using Form GST REG-14 within 15 days of the change occurring. Outdated premises addresses, closed bank accounts or former directors left on GST records are among the top triggers for GSTIN suspension.",
      "GST amendments are divided into Core Fields (requiring verification and approval by the jurisdictional GST officer) and Non-Core Fields (auto-approved instantaneously upon OTP/DSC verification). Certain fundamental changes — like a change in PAN or shifting to another state — cannot be amended and require a fresh GSTIN."
    ],
    authority: "Goods and Services Tax Network (GSTN)",
    timeline: "Immediate (Non-Core auto-approval); 7–15 working days (Core officer approval)",
    benefits: [
      "Keeps your GSTIN profile legally aligned with MCA, bank and physical office records",
      "Prevents suo-motu GSTIN suspension triggered during field verification of outdated addresses",
      "Accurate handling of Core vs Non-Core amendments and REG-03 officer clarifications",
      "Seamless addition of Additional Places of Business (APOB) such as warehouses or e-commerce fulfilment centres"
    ],
    eligibility: [
      "Any active GST-registered proprietorship, partnership, LLP, company or trust updating business particulars"
    ],
    documents: [
      "GST portal credentials and current Registration Certificate (REG-06)",
      "For Address Change / APOB: Latest electricity/utility bill (within 2 months) + rent agreement + signed owner NOC",
      "For Name / Director / Partner Change: Updated MCA COI / DIR-12 / Amended Partnership Deed / LLP Form 3 + KYC",
      "For Bank Account Update: Cancelled cheque or bank statement with IFSC",
      "Authorised signatory Class-3 DSC or EVC (OTP)"
    ],
    process: [
      {
        step: "Core vs Non-Core & Fresh-GSTIN Check",
        detail: "Confirm whether the change qualifies as a Core amendment, Non-Core amendment, or requires a new GSTIN."
      },
      {
        step: "Supporting Proof Vetting",
        detail: "Verify address, NOC, MCA or bank documents against strict GST officer scrutiny norms."
      },
      {
        step: "Form GST REG-14 Submission",
        detail: "Submit the amendment application on the GST portal within the 15-day statutory window."
      },
      {
        step: "Officer Follow-Up & Updated REG-06",
        detail: "Answer any REG-03 clarification if raised and deliver your updated GST Registration Certificate."
      }
    ],
    keyConsiderations: [
      {
        title: "Changes That CANNOT Be Amended",
        detail: "A change in PAN (e.g., converting a Proprietorship into a Private Limited Company), a change in Constitution of Business that changes PAN, or moving your office to a different State requires obtaining a NEW GSTIN and cancelling the old one."
      },
      {
        title: "15-Day Statutory Reporting Window",
        detail: "File Form REG-14 within 15 days of the underlying change (such as executing a new lease or passing a director resolution)."
      }
    ],
    customSections: [
      {
        heading: "Core vs Non-Core GST Amendments at a Glance",
        bullets: [
          {
            label: "Core Field Amendments (Officer Approval Required — up to 15 days)",
            text: "Legal/Trade Name change (without PAN change), Principal Place of Business address change (within same state), Addition/Deletion of Additional Place of Business (APOB), and Addition/Retirement of Partners, Directors or Managing Committee members."
          },
          {
            label: "Non-Core Field Amendments (Instant Auto-Approval)",
            text: "Bank account addition/modification, Authorised Signatory update, Email ID / Mobile Number change, HSN/SAC codes update and minor business profile edits."
          }
        ]
      }
    ],
    postCompliance: [
      "Update Invoices & Name Board: Reflect updated trade name or address immediately on your tax invoices, e-Way Bill profile and office entrance signage."
    ],
    faqs: [
      {
        question: "What is the difference between core and non-core GST amendments?",
        answer:
          "Core fields (legal/trade name, principal/additional place of business and addition/removal of directors or partners) require GST officer approval, whereas non-core fields (bank account, HSN codes, authorised signatory, email/mobile) update automatically upon OTP/DSC verification."
      },
      {
        question: "Can I shift my GST registration from Haryana to Delhi through an amendment?",
        answer:
          "No. Because GSTIN is state-specific (first two digits represent the state code), moving your business to another state requires applying for a fresh GSTIN in the new state and surrendering the old state's GSTIN."
      },
      {
        question: "Can I add an Amazon/Flipkart warehouse as an Additional Place of Business (APOB)?",
        answer:
          "Yes. Adding a warehouse or fulfilment centre within the same state is processed as a Core Amendment (APOB addition) using the marketplace's NOC/agreement and premises proof."
      },
      {
        question: "What if the GST officer raises a REG-03 query on my address change application?",
        answer:
          "You must reply via Form GST REG-04 within 7 working days with the requested clarifications or clearer utility/ownership proofs; we handle REG-04 drafting and submission."
      }
    ]
  },
  {
    slug: "gst-revocation",
    title: "GST Revocation of Cancellation",
    categorySlug: "gst",
    tagline:
      "Restore a suo-motu cancelled GST registration by clearing pending returns and filing Form GST REG-21 within statutory timelines.",
    overview:
      "If the GST officer has cancelled your registration suo-motu (commonly due to non-filing of returns or non-compliance), you can apply for revocation of cancellation in Form GST REG-21 within 90 days of the cancellation order (extendable up to 180 days on sufficient cause) after filing all pending returns and settling dues.",
    overviewParagraphs: [
      "When a GST taxpayer misses filing returns for 6 consecutive months (or 2 consecutive quarters under QRMP), fails to update bank details under Rule 10A, or is found non-existent during field verification, the Proper Officer can cancel the GSTIN suo-motu via Form GST REG-19. A cancelled GSTIN immediately halts tax invoicing, blocks e-Way Bills and stops customers from claiming Input Tax Credit.",
      "Under Section 30 of the CGST Act and amended Rule 23, you can apply to restore your cancelled GSTIN by filing Form GST REG-21 within 90 days from the date of service of the cancellation order (extendable by the Commissioner by up to an additional 180 days on sufficient cause) — provided all pending returns up to the effective cancellation date are filed and applicable taxes, interest and late fees are cleared."
    ],
    authority: "Central / State GST Department (Proper Officer / Commissioner)",
    timeline: "10–25 working days",
    benefits: [
      "Restores your original GSTIN and historical Input Tax Credit continuity without re-onboarding vendors/marketplaces",
      "Structured clearance of all overdue GSTR-1/3B returns, late fees and interest before applying",
      "Strong factual drafting for REG-21 revocation and REG-24 replies if a show-cause notice (REG-23) is issued",
      "Evaluates alternative APL-01 appeal route if the 90+180 day revocation window has already elapsed"
    ],
    eligibility: [
      "Taxpayers whose GSTIN was cancelled suo-motu by the Proper Officer (voluntarily surrendered GSTINs cannot be revoked)",
      "Application must be filed within 90 days of the REG-19 cancellation order (or within the 180-day condonation extension)"
    ],
    documents: [
      "Copy of GST Cancellation Order (REG-19) and prior Show Cause Notice (REG-17)",
      "Details of all pending GSTR-1 / GSTR-3B returns up to the date of cancellation",
      "Current premises proof (electricity bill, rent agreement, NOC and geo-tagged office/signage photos if cancelled on physical-verification grounds)",
      "GST portal credentials and authorised signatory DSC / EVC"
    ],
    process: [
      {
        step: "Cancellation Order & Default Audit",
        detail: "Review REG-19 effective cancellation date, exact grounds of cancellation and statutory 90/270-day window."
      },
      {
        step: "Pending Returns & Dues Clearance",
        detail: "File all overdue GSTR-1 and GSTR-3B returns up to the effective date of cancellation and pay applicable tax, interest and late fees."
      },
      {
        step: "Form GST REG-21 Filing",
        detail: "Submit the revocation application (and condonation request if past 90 days) with supporting business-continuity proofs."
      },
      {
        step: "REG-22 Restoration & Intervening Returns",
        detail: "Address any REG-23 officer query until Form REG-22 restores your GSTIN, then file returns for the intervening period within 30 days."
      }
    ],
    keyConsiderations: [
      {
        title: "Mandatory 30-Day Rule After Revocation",
        detail: "Once Form REG-22 restores your GSTIN, you MUST file all pending returns for the intervening period between the cancellation date and revocation order within 30 days — otherwise the GSTIN can be cancelled again."
      },
      {
        title: "What If the 270-Day Window Has Passed?",
        detail: "If both the 90-day base window and 180-day extension have expired, we evaluate filing a formal appeal (Form GST APL-01) before the Appellate Authority or applying for a fresh GSTIN after closing GSTR-10."
      }
    ],
    customSections: [
      {
        heading: "Statutory Timelines for GST Revocation (Rule 23)",
        bullets: [
          { label: "Standard Window", text: "Within 90 days from the date of service of the REG-19 Cancellation Order." },
          { label: "Extended / Condonation Window", text: "Up to an additional 180 days (total 270 days) approved by the Commissioner or authorised officer on showing sufficient cause." },
          { label: "Officer Disposal Timeline", text: "Proper Officer passes REG-22 (approval) or REG-23 (show cause) within 30 days of receiving the complete REG-21 application." }
        ]
      }
    ],
    postCompliance: [
      "File Intervening Period Returns: Submit all returns covering the period from cancellation to revocation within 30 days of the REG-22 order.",
      "Maintain Timely Monthly/QRMP Filings: Set up a recurring filing schedule so the GSTIN stays permanently active."
    ],
    faqs: [
      {
        question: "What if the 90-day revocation window has already passed?",
        answer:
          "Under amended Rule 23, the Commissioner or an authorised officer can extend the timeline by up to an additional 180 days on sufficient cause. Beyond 270 days, an appeal in Form APL-01 or a fresh GST registration may be evaluated."
      },
      {
        question: "Can a voluntarily cancelled GSTIN be revoked using REG-21?",
        answer:
          "No. Revocation under Section 30 applies strictly to suo-motu cancellations initiated by the tax officer. If you voluntarily surrendered your GSTIN and resume business later, you must apply for a new GSTIN."
      },
      {
        question: "Do I need to pay late fees before filing REG-21?",
        answer:
          "Yes. All pending returns up to the effective date of cancellation must be filed along with applicable tax, interest and late fees before the portal enables REG-21 submission."
      },
      {
        question: "Will my customers get ITC for invoices issued during the cancelled period once my GSTIN is restored?",
        answer:
          "Once REG-22 restores your GSTIN retrospectively and you file the intervening GSTR-1 and GSTR-3B returns within 30 days (subject to Section 16(4) timelines), regular compliance continuity is restored."
      }
    ]
  },
  {
    slug: "gstr-10",
    title: "GSTR-10 (Final GST Return)",
    categorySlug: "gst",
    tagline:
      "File your mandatory Final GST Return within 3 months of GST cancellation or surrender to close compliance cleanly.",
    overview:
      "Form GSTR-10 is a one-time Final Return that must be filed by every regular taxpayer whose GST registration has been cancelled or surrendered. It reports closing stock of inputs, semi-finished and finished goods held on the day preceding cancellation along with any ITC reversal or tax payable.",
    overviewParagraphs: [
      "Surrendering or cancelling your GST registration does not immediately end your statutory responsibility. Under Section 45 of the CGST Act, 2017, every regular taxpayer whose GSTIN has been cancelled (whether voluntarily or suo-motu by the officer) must file a one-time Final Return in Form GSTR-10 within 3 months from the date of cancellation or the date of the REG-19 cancellation order, whichever is later.",
      "The purpose of GSTR-10 is to settle the government's account on any closing stock of inputs, work-in-progress, finished goods and capital goods held on the day before cancellation — ensuring that Input Tax Credit (ITC) previously claimed on unsold stock is properly reversed or paid under Section 29(5)."
    ],
    authority: "Goods and Services Tax Network (GSTN)",
    timeline: "2–5 working days (due within 3 months of cancellation / REG-19 order)",
    benefits: [
      "Formally and permanently closes your GST compliance record after surrender",
      "Avoids GSTR-3A statutory default notices and ₹200/day late fees (capped at ₹10,000)",
      "Accurate Section 29(5) computation of closing stock & capital goods ITC reversal",
      "CA Certificate prepared and uploaded where closing stock lacks purchase invoices"
    ],
    eligibility: [
      "Every regular GST taxpayer whose GSTIN has been cancelled (voluntarily or suo-motu)",
      "Mandatory even if closing stock is NIL (a NIL GSTR-10 must still be filed)"
    ],
    documents: [
      "GST Cancellation Order (REG-19) and GST portal credentials",
      "Closing stock statement (raw materials, WIP, finished goods and capital goods) held on the day preceding cancellation",
      "Original purchase invoices for closing stock (or CA certificate if invoices are unavailable)",
      "Last filed GSTR-3B and Electronic Credit / Cash Ledger balances"
    ],
    process: [
      {
        step: "Final GSTR-1/3B & Ledger Verification",
        detail: "Confirm all regular returns up to the effective cancellation date are filed and check closing Electronic Credit/Cash balances."
      },
      {
        step: "Section 29(5) Closing Stock Computation",
        detail: "Calculate exact ITC reversal or output tax payable on closing inventory and capital goods (with CA certificate if required)."
      },
      {
        step: "Form GSTR-10 Filing & Payment",
        detail: "Settle any net tax payable via credit/cash ledger and submit Form GSTR-10 via DSC or EVC."
      },
      {
        step: "Permanent Closure Acknowledgement",
        detail: "Deliver the filed GSTR-10 ARN receipt for your permanent statutory archive."
      }
    ],
    keyConsiderations: [
      {
        title: "When Is a CA Certificate Mandatory in GSTR-10?",
        detail: "If you hold closing stock of inputs or goods on the date of cancellation for which original tax invoices are NOT available, you must value the stock at prevailing market price and attach a Practising Chartered Accountant's certificate directly in GSTR-10."
      },
      {
        title: "No Revision After Filing",
        detail: "Just like GSTR-9, Form GSTR-10 cannot be revised once submitted — stock valuation and ledger offsets must be verified carefully beforehand."
      }
    ],
    customSections: [
      {
        heading: "How Closing Stock ITC Reversal Works Under Section 29(5)",
        bullets: [
          {
            label: "Inputs, Semi-Finished & Finished Goods",
            text: "You must pay an amount equal to the ITC availed on inputs contained in closing stock OR the output tax payable on such goods — whichever is HIGHER."
          },
          {
            label: "Capital Goods / Plant & Machinery",
            text: "Pay the ITC taken on capital goods reduced by prescribed percentage points (useful life of 5 years / 60 months) OR the tax on transaction value — whichever is HIGHER."
          },
          {
            label: "Late Fee on Overdue GSTR-10",
            text: "₹200 per day (₹100 CGST + ₹100 SGST), capped at ₹10,000 total, plus potential Section 62 best-judgment assessment if ignored after a GSTR-3A notice."
          }
        ]
      }
    ],
    postCompliance: [
      "Retain Records for 6 Years: Under Section 36, preserve books, invoices and the GSTR-10 closure receipt for 72 months from the due date of the relevant annual return."
    ],
    faqs: [
      {
        question: "Is GSTR-10 required even if there is zero closing stock?",
        answer:
          "Yes. Even if you hold NIL closing stock on cancellation, filing a NIL GSTR-10 within 3 months is mandatory to avoid GSTR-3A notices and up to ₹10,000 in late fees."
      },
      {
        question: "Who is exempt from filing GSTR-10?",
        answer:
          "Composition taxpayers (who file GSTR-4), Input Service Distributors (ISD), Non-Resident Taxable Persons (who file GSTR-5) and TDS/TCS deductors are not required to file GSTR-10."
      },
      {
        question: "What is the difference between GSTR-9 and GSTR-10?",
        answer:
          "GSTR-9 is the Annual Return filed every year by active regular taxpayers above ₹2 crore turnover, whereas GSTR-10 is a one-time Final Return filed only when a GST registration is cancelled or surrendered."
      },
      {
        question: "Can I use my remaining Electronic Credit Ledger balance to pay GSTR-10 liability?",
        answer:
          "Yes. Available balance in your Electronic Credit Ledger can be used to discharge closing-stock ITC reversal liability in GSTR-10, with any shortfall paid in cash."
      }
    ]
  },
  {
    slug: "virtual-office",
    title: "Virtual Office + GSTIN Support",
    categorySlug: "gst",
    tagline:
      "Guidance on compliant principal/additional place of business documentation and GST registration for remote and multi-state businesses.",
    overview:
      "E-commerce sellers, consultants and expanding businesses often need a compliant commercial business address (such as a coworking or virtual office facility) to register for GST or add an Additional Place of Business (APOB) in a new state. We verify your premises documentation and handle end-to-end GST registration so your application clears officer scrutiny.",
    overviewParagraphs: [
      "Remote startups, freelancers, D2C brands and multi-state e-commerce sellers (using Amazon FBA, Flipkart Assured or 3PL fulfilment centres) frequently use a compliant virtual office or coworking space to establish a Principal Place of Business (PPOB) or Additional Place of Business (APOB) without signing an expensive long-term commercial lease.",
      "Because GST officers scrutinise shared and virtual office applications very closely to weed out shell registrations, having airtight premises documentation — proper lease/service agreement, owner NOC, recent electricity bill, clear desk/suite demarcation and name-board compliance — makes the difference between smooth approval and a REG-03 rejection."
    ],
    authority: "Goods and Services Tax Network (GSTN)",
    timeline: "7–12 working days",
    benefits: [
      "Pre-filing CA vetting of virtual office/coworking agreements, owner NOCs and utility bills",
      "Enables multi-state GSTIN expansion for e-commerce sellers and remote service startups",
      "Dramatically lowers REG-03 rejection risk on shared commercial addresses",
      "Complete Form REG-01 (new state GSTIN) or REG-14 (APOB addition) filing and query resolution"
    ],
    eligibility: [
      "Remote businesses, SaaS startups, freelancers and D2C/e-commerce sellers",
      "Businesses adding a new state GSTIN or Additional Place of Business (APOB) at a coworking/fulfilment hub"
    ],
    documents: [
      "Valid rent / coworking / virtual-office service agreement executed on stamp paper",
      "Signed No Objection Certificate (NOC) from the space provider / property owner (plus landlord chain proof if sub-leased)",
      "Latest electricity / utility bill of the commercial building (within 2 months)",
      "PAN, Aadhaar and photographs of proprietor / partners / directors",
      "Incorporation proof (COI / Partnership Deed) and cancelled cheque"
    ],
    process: [
      {
        step: "Premises & Sub-Lease Chain Verification",
        detail: "Audit the virtual office agreement, landlord ownership chain, NOC wording and utility bill against GST verification standards."
      },
      {
        step: "GST REG-01 / APOB Filing",
        detail: "Submit the new state GSTIN application (REG-01) or Additional Place of Business amendment (REG-14) on GSTN."
      },
      {
        step: "Aadhaar Authentication & REG-03 Support",
        detail: "Coordinate Aadhaar/GSK verification and answer any officer query or site-verification checklist."
      },
      {
        step: "GSTIN Activation & Rule 10A",
        detail: "Deliver your approved GST Certificate and update bank details within 30 days."
      }
    ],
    keyConsiderations: [
      {
        title: "Landlord Consent Chain Matters",
        detail: "If the coworking/virtual-office operator itself is a tenant in the building, GST officers routinely ask for BOTH the operator's agreement with you AND the main landlord's lease/NOC permitting sub-letting."
      },
      {
        title: "Physical Signage & Document Readiness",
        detail: "Ensure the provider displays your company name board and GSTIN on-site (as mandated by Rule 18) in case of a surprise field visit by the GST officer."
      }
    ],
    customSections: [
      {
        heading: "PPOB vs APOB — Structuring Multi-State E-Commerce & Remote Offices",
        bullets: [
          {
            label: "Principal Place of Business (PPOB)",
            text: "Your primary registered address within a state (one PPOB per state GSTIN) where books of accounts and statutory records are maintained."
          },
          {
            label: "Additional Place of Business (APOB)",
            text: "Any extra warehouse, 3PL godown or Amazon/Flipkart fulfilment centre inside the same state — added under your existing state GSTIN via a Core Amendment."
          },
          {
            label: "Expanding to a New State",
            text: "Storing and dispatching goods from a fulfilment centre in another state requires a separate state GSTIN (with a compliant virtual office/warehouse PPOB in that state)."
          }
        ]
      }
    ],
    postCompliance: [
      "Rule 10A Bank Update: Add your bank account on the GST portal within 30 days of receiving the new GSTIN.",
      "State-Wise GST Returns: File monthly/quarterly GSTR-1 and GSTR-3B separately for every state GSTIN you hold."
    ],
    faqs: [
      {
        question: "Is a virtual office legally allowed for GST registration in India?",
        answer:
          "Yes, provided the provider furnishes a valid commercial agreement, clear owner/sub-lease NOC chain, recent electricity bill, and complies with GST signage/verification norms."
      },
      {
        question: "Do I need a separate GSTIN for every state where I use an e-commerce warehouse?",
        answer:
          "Yes. GST is state-specific, so storing inventory and dispatching orders from a warehouse in another state requires a separate GSTIN for that state."
      },
      {
        question: "Why do some virtual office GST applications get rejected?",
        answer:
          "Rejections usually happen when multiple businesses use the same address without a clear landlord sub-letting NOC chain, mismatched electricity bill names, or missing signage during officer verification — all of which we verify before filing."
      },
      {
        question: "Can I also use a virtual office as my MCA Registered Office?",
        answer:
          "Yes, provided the coworking/virtual office provider permits MCA registered-office use, displays your company name board with CIN, and reliably receives and forwards official MCA/Income Tax mail."
      }
    ]
  }
];
