import type { CatalogCategory, CatalogService } from "./types";

export const nriFemaCategory: CatalogCategory = {
  slug: "nri-fema-compliance",
  label: "NRI/FEMA Compliance",
  heading: "NRI Taxation & FEMA Compliance Services",
  description:
    "Specialised Chartered Accountant support for Non-Resident Indians (NRIs), foreign investors and Indian businesses with cross-border transactions — covering FEMA/RBI filings (FDI, ODI, FLA), 15CA/15CB (Form 145/146), Lower Deduction Certificates (Form 13), property sales, capital gains, repatriation and GIFT City investments.",
  dropdownColumns: 2,
  faqs: [
    {
      question: "Do NRIs need to file an Income Tax Return in India if TDS has already been deducted?",
      answer:
        "Filing an ITR is mandatory if your total taxable Indian income exceeds the basic exemption limit, and is also strongly advisable whenever high TDS (such as 20%–30% on NRO interest or property sale) has been deducted so you can claim a legitimate tax refund or DTAA benefit.",
    },
    {
      question: "How can an NRI avoid excessive TDS when selling property in India?",
      answer:
        "Instead of suffering TDS on the entire sale value under Section 195, an NRI seller can apply for a Lower or Nil TDS Deduction Certificate (Form 13) from the Income Tax Officer so TDS is deducted only on the actual capital gain.",
    },
    {
      question: "Can NRI taxation, FEMA filings and repatriation be handled completely remotely?",
      answer:
        "Yes. We work with NRIs across the US, UK, UAE, Singapore, Canada, Australia and Europe through online consultations and digital workflows without requiring physical visits to India.",
    },
  ],
};

export const nriFemaServices: CatalogService[] = [
  {
    slug: "fdi-filing",
    title: "FDI Filing (FC-GPR & FC-TRS)",
    categorySlug: "nri-fema-compliance",
    tagline:
      "RBI FIRMS portal reporting for Foreign Direct Investment — Form FC-GPR on share allotment, Form FC-TRS on cross-border share transfers and Entity Master setup.",
    overview:
      "Whenever an Indian company issues shares or convertible instruments to a non-resident investor (Form FC-GPR) or records a share transfer between a resident and a non-resident (Form FC-TRS), FEMA regulations mandate reporting on the RBI FIRMS portal within strict timelines (30 days for FC-GPR; 60 days for FC-TRS) supported by valuation certificates and AD bank KYC.",
    overviewParagraphs: [
      "Under the Foreign Exchange Management (Non-Debt Instruments) Rules, 2019 (NDI Rules) and RBI's Master Direction on Reporting under FEMA, any Indian company issuing equity shares, Compulsorily Convertible Preference Shares (CCPS) or Compulsorily Convertible Debentures (CCDs) to a foreign investor must report the allotment in Form FC-GPR on the RBI FIRMS portal within 30 days of allotment.",
      "Similarly, whenever equity instruments are transferred between a Resident Indian and a Non-Resident (by way of sale or gift), Form FC-TRS must be filed on RBI FIRMS within 60 days of the transfer or receipt/remittance of consideration, whichever is earlier. Missing these FEMA deadlines triggers RBI Late Submission Fees (LSF) or formal compounding proceedings."
    ],
    authority: "Reserve Bank of India (RBI — FIRMS Portal) & Authorised Dealer (AD) Bank",
    timeline: "7–15 working days (subject to AD Bank / RBI scrutiny)",
    benefits: [
      "Prevents RBI Late Submission Fees (LSF) and FEMA compounding notices",
      "End-to-end Entity Master and Business User registration on RBI FIRMS",
      "Accurate FEMA Pricing Guideline valuation check and Practising CS/CA certification",
      "Seamless AD Bank coordination for FIRC, KYC report and SMF approval"
    ],
    eligibility: [
      "Indian Private Limited Companies, Public Companies and LLPs (Form LLP-I / LLP-II) receiving foreign equity or convertible investments",
      "Resident or non-resident shareholders executing cross-border equity transfers (FC-TRS)"
    ],
    documents: [
      "FIRC (Foreign Inward Remittance Certificate) / FIRA and AD Bank KYC Report of the foreign remitter",
      "FEMA Valuation Certificate (CA / SEBI Category-I Merchant Banker / Cost Accountant — dated within 90 days)",
      "Board Resolution for allotment/transfer, MCA Form PAS-3 / executed Form SH-4 and CS Compliance Certificate",
      "Pre- and post-transaction shareholding pattern, COI, MOA and AOA"
    ],
    process: [
      {
        step: "Sectoral Cap, Press Note 3 & Pricing Check",
        detail: "Confirm Automatic Route FDI permissibility, Press Note 3 land-border status and FEMA pricing floor/ceiling."
      },
      {
        step: "RBI FIRMS Entity Master & Business User Setup",
        detail: "Register or update the Indian company's Entity Master and authorise the Business User on RBI FIRMS."
      },
      {
        step: "SMF Filing (FC-GPR / FC-TRS / LLP-I)",
        detail: "Compile FIRC, KYC, valuation certificate, CS certificate and declarations and submit on FIRMS."
      },
      {
        step: "AD Bank Scrutiny & Final Approval",
        detail: "Address any AD Bank resubmission remarks until the RBI FIRMS approval acknowledgement is generated."
      }
    ],
    keyConsiderations: [
      {
        title: "FEMA Pricing Floor vs Ceiling Rule",
        detail: "On fresh issue or resident-to-non-resident transfer, shares CANNOT be priced BELOW Fair Market Value (valuation acts as a floor). On non-resident-to-resident transfer, shares CANNOT be priced ABOVE Fair Market Value (valuation acts as a ceiling)."
      },
      {
        title: "60-Day Allotment Rule Under FEMA & Companies Act",
        detail: "Equity instruments must be allotted within 60 days of receiving inward FDI remittance — otherwise the remittance must be refunded within 15 days to avoid FEMA contravention."
      }
    ],
    customSections: [
      {
        heading: "Key RBI FIRMS Forms & Statutory Deadlines",
        bullets: [
          { label: "Form FC-GPR (Fresh Issue to Non-Resident)", text: "Due within 30 days from the date of allotment of equity shares, CCPS or CCDs." },
          { label: "Form FC-TRS (Cross-Border Share Transfer)", text: "Due within 60 days from date of transfer of equity instruments or receipt/remittance of funds, whichever is earlier." },
          { label: "Form LLP-I & LLP-II", text: "Reporting of foreign capital contribution (within 30 days) and disinvestment/transfer (within 60 days) in an Indian LLP." },
          { label: "Delayed Filing Regularisation (LSF)", text: "Past unreported FDI allotments/transfers can be regularised by filing on FIRMS and paying RBI's formula-based Late Submission Fee (LSF) within 3 years." }
        ]
      }
    ],
    postCompliance: [
      "Annual RBI FLA Return: Mandatory every year by 15th July for as long as foreign shareholding remains on the cap table."
    ],
    faqs: [
      {
        question: "What is the statutory due date for filing Form FC-GPR?",
        answer:
          "Form FC-GPR must be filed on the RBI FIRMS portal within 30 days from the date of allotment of shares or convertible instruments to foreign investors."
      },
      {
        question: "Is Form FC-GPR required for shares subscribed by a foreign parent at company incorporation?",
        answer:
          "Yes. Even initial MOA subscription shares allotted to a foreign parent or NRI on repatriable basis must be reported in Form FC-GPR within 30 days once inward remittance arrives and shares are allotted."
      },
      {
        question: "Does an NRI investing from an NRO account (non-repatriable basis) require Form FC-GPR?",
        answer:
          "Investments made by NRIs/OCIs on a non-repatriable basis (Schedule IV of NDI Rules) are treated as domestic investments and do NOT require FC-GPR reporting — only repatriable (NRE/foreign inward) investments require FC-GPR."
      },
      {
        question: "What if an earlier FDI allotment was never reported to RBI?",
        answer:
          "Delayed reporting can be regularised on the FIRMS portal by paying the prescribed RBI Late Submission Fee (LSF) (for delays up to 3 years) or via RBI FEMA compounding for older defaults."
      }
    ]
  },
  {
    slug: "odi-filing",
    title: "ODI Filing (Overseas Direct Investment)",
    categorySlug: "nri-fema-compliance",
    tagline:
      "Complete FEMA Overseas Investment compliance — Form FC, UIN allotment, ODI valuation and Annual Performance Report (APR) for Indian entities investing abroad.",
    overview:
      "Under the Foreign Exchange Management (Overseas Investment) Rules and Regulations, 2022, Indian companies, LLPs, partnerships and resident individuals investing in foreign subsidiaries or joint ventures (ODI) must file Form FC through their AD Bank to obtain a Unique Identification Number (UIN), followed by annual APR filings by 31st December each year.",
    overviewParagraphs: [
      "When an Indian company, LLP, registered partnership firm or resident individual incorporates a wholly-owned subsidiary abroad, invests in a foreign joint venture, or acquires 10%+ voting equity (or control) in an unlisted foreign entity, the transaction is regulated as Overseas Direct Investment (ODI) under the Foreign Exchange Management (Overseas Investment) Rules & Directions, 2022.",
      "Every ODI transaction must be routed through a single designated Authorised Dealer (AD) Bank by filing Form FC before remitting funds — generating an RBI Unique Identification Number (UIN). Crucially, ODI is not a one-time filing: the Indian investor must submit share certificates within 6 months, file an Annual Performance Report (APR) by 31st December every year, and report the overseas subsidiary in the annual FLA Return by 15th July."
    ],
    authority: "Reserve Bank of India (RBI) via Authorised Dealer (AD) Bank",
    timeline: "10–20 working days",
    benefits: [
      "Full compliance with FEMA Overseas Investment Rules, 2022 (OI Rules & OI Regulations)",
      "Accurate 400% net-worth financial commitment check, NOC verification and arm's-length valuation",
      "Timely Form FC filing, UIN generation, 6-month share-certificate reporting and annual APR by 31st December",
      "Prevents FEMA contraventions that can block future overseas remittances or disinvestment repatriation"
    ],
    eligibility: [
      "Indian Companies, LLPs and Registered Partnership Firms investing in foreign subsidiaries or JVs",
      "Resident Individuals making permitted ODI in a foreign operating entity (within the USD 2,50,000 LRS limit)"
    ],
    documents: [
      "Board / Partner Resolution approving the overseas investment and latest audited financial statements of the Indian entity",
      "Incorporation certificate, charter documents and shareholding details of the foreign entity",
      "Arm's-length Valuation Certificate (mandatory when acquiring/investing in an existing foreign entity)",
      "Statutory Auditor / CA Certificate confirming net worth and 400% financial commitment compliance",
      "Form FC, Form A2 and FEMA declarations for the designated AD Bank"
    ],
    process: [
      {
        step: "OI Rules 2022 Eligibility & Net-Worth Check",
        detail: "Confirm bona-fide business activity, 400% net-worth cap, round-tripping rules (max 2 layers of subsidiaries) and NOC status."
      },
      {
        step: "Form FC & Valuation Pack Preparation",
        detail: "Prepare Form FC, CA net-worth certificate and arm's-length valuation certificate for the AD Bank."
      },
      {
        step: "Remittance & RBI UIN Allotment",
        detail: "Coordinate AD Bank review, outward wire transfer and RBI UIN generation."
      },
      {
        step: "Post-Investment Reporting (Share Proof, APR & FLA)",
        detail: "Submit share certificates within 6 months, file Annual Performance Report (APR) by 31st December and FLA Return by 15th July."
      }
    ],
    keyConsiderations: [
      {
        title: "Round-Tripping & 2-Layer Subsidiary Cap (OI Rules 2022)",
        detail: "OI Rules 2022 now permit an Indian entity to invest in a foreign entity that has an Indian subsidiary ('round-tripping'), PROVIDED the structure does NOT have more than 2 layers of subsidiaries."
      },
      {
        title: "Individual ODI Under LRS (Operating Entity Only)",
        detail: "Resident individuals can make ODI within their USD 2,50,000 annual LRS cap ONLY in a foreign operating entity engaged in bona-fide business — not in a foreign shell/financial services entity — and without any step-down subsidiary if the individual acquires control."
      }
    ],
    customSections: [
      {
        heading: "Mandatory Ongoing Compliances After Making an ODI",
        bullets: [
          { label: "Evidence of Investment (Within 6 Months)", text: "Submit share certificates or documentary proof of investment in the foreign entity to the AD Bank within 6 months of remittance." },
          { label: "Annual Performance Report — APR (By 31st December)", text: "File annual APR with the AD Bank based on audited (or certified, where host country doesn't mandate audit) financial statements of the foreign entity." },
          { label: "Annual FLA Return (By 15th July)", text: "Report the foreign subsidiary's equity and loans on the RBI FLAIR portal every July." },
          { label: "Disinvestment / Restructuring Reporting", text: "Report any sale, liquidation or restructuring of the foreign entity in Form FC within 30 days and repatriate dues within 90 days." }
        ]
      }
    ],
    postCompliance: [
      "Maintain Single AD Bank: All subsequent remittances, APR filings and disinvestments under a UIN must be routed through the same designated AD Bank."
    ],
    faqs: [
      {
        question: "What is the Annual Performance Report (APR) in ODI?",
        answer:
          "Every Indian entity or resident individual holding an ODI (10%+ equity or control) in a foreign entity must file an APR with their AD Bank by 31st December every year reporting the foreign entity's financial performance and repatriations."
      },
      {
        question: "What is the maximum limit for an Indian company to invest abroad under ODI?",
        answer:
          "Under the automatic route, an Indian entity's total financial commitment (equity + loans + guarantees) in all foreign entities cannot exceed 400% of its net worth as per its last audited balance sheet."
      },
      {
        question: "Can an Indian resident individual set up a wholly-owned company in the US or UAE?",
        answer:
          "Yes, under the OI Rules 2022 within the USD 2,50,000 annual LRS limit — provided the foreign company conducts bona-fide operating business (not financial services) and does not hold step-down subsidiaries if the individual has control."
      },
      {
        question: "What happens if APR or Form FC is filed late?",
        answer:
          "Delayed ODI reporting attracts RBI Late Submission Fees (LSF) and blocks any further overseas financial commitment or disinvestment until all pending APRs are cleared."
      }
    ]
  },
  {
    slug: "fla-return-filing",
    title: "FLA Return Filing (Foreign Liabilities & Assets)",
    categorySlug: "nri-fema-compliance",
    tagline:
      "Mandatory annual RBI FLA Return filing by 15th July for all Indian companies and LLPs with FDI received or ODI made.",
    overview:
      "Every Indian company, LLP or SEBI-registered AIF that has received Foreign Direct Investment (FDI) or made Overseas Direct Investment (ODI) in the current or any previous year — and continues to hold foreign assets or liabilities as on 31st March — must file the annual Foreign Liabilities and Assets (FLA) Return on the RBI FLAIR portal on or before 15th July.",
    overviewParagraphs: [
      "Mandated under FEMA, 1999, the Annual Return on Foreign Liabilities and Assets (FLA Return) must be submitted electronically on the RBI FLAIR portal (flair.rbi.org.in) on or before 15th July every year by every Indian company, LLP, Partnership Firm or AIF that has ANY outstanding Foreign Direct Investment (FDI) received OR Overseas Direct Investment (ODI) made as on 31st March.",
      "A very common compliance mistake is assuming FLA is only needed in the year foreign money arrived. Even if FDI was received 10 years ago and there were ZERO cross-border transactions this year, the FLA Return is still mandatory every single July as long as foreign shares remain on your cap table."
    ],
    authority: "Reserve Bank of India (RBI — FLAIR Portal)",
    timeline: "3–5 working days (statutory due date: 15th July annually)",
    benefits: [
      "Ensures clean annual FEMA compliance and avoids RBI Late Submission Fees (₹7,500+ per delayed return) and compounding",
      "Accurate calculation of Own Fund of Book Value (OFVB) for unlisted equity and cross-border balances",
      "Handles both audited and provisional (unaudited) 15th July filings plus 30th September revisions if audited numbers change",
      "Seamless first-time RBI FLAIR portal user registration and prior-year backlog regularisation"
    ],
    eligibility: [
      "All Indian companies and LLPs with outstanding FDI received (repatriable) as on 31st March",
      "All Indian companies, LLPs and entities holding ODI (foreign subsidiaries / JVs) as on 31st March",
      "Note: Entities with ONLY non-repatriable NRI investments (and zero repatriable FDI/ODI) are exempt from FLA"
    ],
    documents: [
      "Audited or provisional Balance Sheet and Profit & Loss Statement as on 31st March",
      "Shareholding pattern showing resident vs non-resident equity, CCPS/CCD and face value",
      "Details of overseas subsidiaries/JVs (for ODI), foreign loans/ECBs, trade receivables/payables and export/import totals",
      "RBI FLAIR portal login credentials (or Entity CIN/LLPIN, PAN and Authority Letter for first-time registration)"
    ],
    process: [
      {
        step: "FLAIR Portal Access & Prior-Year Reconciliation",
        detail: "Register on RBI FLAIR (if first-time filer) and verify opening foreign liability/asset balances from prior filings."
      },
      {
        step: "OFVB Valuation & Cross-Border Data Compilation",
        detail: "Compute paid-up capital, reserves, Own Fund of Book Value (OFVB), inter-company loans and trade balances."
      },
      {
        step: "Online Submission Before 15th July",
        detail: "Validate all FLAIR sections, submit before 15th July and deliver the RBI system acknowledgement."
      },
      {
        step: "Optional Revised FLA (By 30th September)",
        detail: "If filed on provisional accounts in July and audited numbers differ later, file the revised FLA Return by 30th September."
      }
    ],
    keyConsiderations: [
      {
        title: "Don't Wait for Statutory Audit to Finish!",
        detail: "Because most Indian companies finish statutory audit in August–September, RBI explicitly requires filing the FLA Return by 15th July using PROVISIONAL (unaudited) accounts — and filing a Revised FLA by 30th September if audited figures change."
      },
      {
        title: "Non-Repatriable NRI Shareholding Exemption",
        detail: "If an Indian company's only foreign shareholders are NRIs who invested strictly on a non-repatriable basis (from NRO accounts under Schedule IV), FLA Return is NOT required."
      }
    ],
    customSections: [
      {
        heading: "What Information Is Reported in the RBI FLA Return?",
        bullets: [
          { label: "Section I — Identification & Financials", text: "CIN/LLPIN, NIC code, total sales, purchases, exports, imports and domestic/foreign shareholding percentages." },
          { label: "Section II — Foreign Direct Investment in India (FDI)", text: "Paid-up capital, reserves & surplus, Own Fund of Book Value (OFVB) of unlisted foreign equity and inter-company debt." },
          { label: "Section III — Overseas Direct Investment (ODI)", text: "Equity, retained earnings, reserves and loans held in foreign subsidiaries or joint ventures." },
          { label: "Section IV — Other Foreign Liabilities & Assets", text: "Trade credits, foreign vendor payables, export receivables and other cross-border financial assets/liabilities." }
        ]
      }
    ],
    postCompliance: [
      "Track September Revision Window: Compare audited Balance Sheet against your July provisional FLA and submit Revised FLA by 30th September if figures changed."
    ],
    faqs: [
      {
        question: "What if our statutory audit is not completed by 15th July?",
        answer:
          "RBI mandates filing the FLA Return by 15th July using unaudited/provisional accounts, and then filing a Revised FLA Return by 30th September once audited financials are finalised (if numbers differ)."
      },
      {
        question: "Do we need to file FLA Return if we received FDI 4 years ago and had zero foreign transactions this year?",
        answer:
          "Yes. As long as foreign equity or ODI remains outstanding on your Balance Sheet as on 31st March, filing the FLA Return every July is mandatory."
      },
      {
        question: "What is the penalty for missing the 15th July FLA Return deadline?",
        answer:
          "Late filing of the FLA Return is a FEMA contravention attracting an RBI Late Submission Fee (LSF) of ₹7,500 per delayed return (or compounding for prolonged non-compliance)."
      },
      {
        question: "Are LLPs with foreign partners required to file the FLA Return?",
        answer:
          "Yes. Both Companies and LLPs that have received repatriable FDI or made ODI must file the FLA Return annually by 15th July."
      }
    ]
  },
  {
    slug: "15ca-15cb-form-145-146",
    title: "15CA / 15CB (Form 145 / 146) Filing",
    categorySlug: "nri-fema-compliance",
    tagline:
      "CA-certified foreign remittance declarations (Form 15CA/15CB, transitioning to Form 145/146) for NRI repatriation, property proceeds and overseas payments.",
    overview:
      "Remitting funds outside India — whether an NRI repatriating property sale proceeds or NRO savings, or an Indian resident paying a foreign entity — requires online filing of Form 15CA and, where aggregate taxable remittances exceed ₹5 lakh in a financial year, a Chartered Accountant's UDIN-backed certificate in Form 15CB (mapped to Form 145/146 under the new Income-tax Rules framework). We verify source of funds, DTAA relief and TDS compliance so your bank clears the wire smoothly.",
    overviewParagraphs: [
      "Every overseas wire transfer from India — including NRI repatriation of NRO balances, property sale proceeds, inherited funds, or Indian business payments to foreign vendors — goes through strict Authorised Dealer (AD) Bank compliance checks under Section 195(6) and Rule 37BB. Banks require electronic Form 15CA (remitter's declaration) and, where aggregate taxable remittances exceed ₹5 lakh in a financial year, a UDIN-verified Chartered Accountant's certificate in Form 15CB.",
      "Under India's updated Income-tax Act, 2025 / Draft Income-tax Rules, 2026 numbering, Form 15CA and Form 15CB map to Form 145 and Form 146 respectively. Our NRI & FEMA practice ensures your remittance always uses the exact active portal form, accurately applies DTAA treaty rates (where TRC & Form 10F apply), verifies prior tax paid on Indian source funds and delivers a bank-ready clearance pack within 1–3 working days."
    ],
    authority: "Income Tax Department & Authorised Dealer (AD) Banks",
    timeline: "1–3 working days",
    benefits: [
      "Seamless compliance across current Form 15CA/15CB and updated Form 145/146 portal requirements",
      "UDIN-verified Practising Chartered Accountant certification accepted by all major Indian AD banks",
      "Thorough verification of source-of-funds tax compliance and DTAA treaty rates preventing bank rejections",
      "Covers NRO-to-NRE transfers, USD 1 million NRI repatriation, property proceeds, inheritance and foreign vendor invoices"
    ],
    eligibility: [
      "NRIs and OCIs transferring NRO balances to NRE or overseas bank accounts",
      "Indian residents and companies making overseas remittances outside Rule 37BB exempt categories"
    ],
    documents: [
      "Remitter PAN, Income Tax portal credentials and Indian bank account / SWIFT details",
      "Source-of-funds trail (property sale deed, NRO bank statements, filed ITRs, Form 16A/26AS, Will/inheritance proof or vendor invoice)",
      "Beneficiary overseas details + Tax Residency Certificate (TRC) and Form 10F (if claiming DTAA benefits)",
      "TDS challan or Lower Deduction Certificate (Form 13), if applicable"
    ],
    process: [
      {
        step: "Source-of-Funds & Tax Discharge Audit",
        detail: "Verify that Indian income tax / capital gains tax on the funds being remitted has been properly paid or is exempt."
      },
      {
        step: "CA Certification (Form 15CB / Form 146)",
        detail: "Generate UDIN-certified Form 15CB / 146 on the Income Tax portal citing exact Income Tax & DTAA provisions."
      },
      {
        step: "Remitter Declaration (Form 15CA / Form 145)",
        detail: "File the matching Part (Part A, B, C or D) of Form 15CA / 145 linked to the CA certificate acknowledgement."
      },
      {
        step: "Bank Wire Clearance Handover",
        detail: "Deliver signed copies along with Form A2 & FEMA declaration guidance for immediate submission to your Indian bank."
      }
    ],
    keyConsiderations: [
      {
        title: "NRO-to-NRE Transfers Also Require 15CA / 15CB",
        detail: "Even though you are moving money between your own Indian accounts (NRO to NRE), converting non-repatriable NRO funds into freely repatriable NRE funds counts towards your USD 1 million annual limit and requires Form 15CA + CA-certified Form 15CB."
      },
      {
        title: "Form 15CA Parts A, B, C & D",
        detail: "Part A: Taxable ≤ ₹5L (no 15CB); Part B: Taxable > ₹5L with AO Form 13 certificate; Part C: Taxable > ₹5L with CA Form 15CB (most common); Part D: Non-taxable remittances outside Rule 37BB exemptions."
      }
    ],
    customSections: [
      {
        heading: "Common NRI & Business Scenarios Requiring 15CA / 15CB (Form 145 / 146)",
        bullets: [
          { label: "Property Sale Proceeds Repatriation", text: "Remitting net sale proceeds after Form 13 / Section 195 TDS and capital gains tax discharge." },
          { label: "NRO Savings, Rent, Dividends & FD Maturity", text: "Moving accumulated NRO balances to your NRE or overseas bank account under the USD 1 million scheme." },
          { label: "Inherited Bank Balances & Assets", text: "Repatriating inherited Indian funds backed by Will/succession proof and tax clearance." },
          { label: "Foreign Vendor / SaaS / Royalty Payments", text: "Indian businesses remitting technical, consulting or licensing fees abroad after Section 195 / DTAA review." }
        ]
      }
    ],
    postCompliance: [
      "Retain Bank Wire & SWIFT Copies: Keep signed 15CA/15CB copies alongside bank debit advice for future Income Tax or FEMA inquiries."
    ],
    faqs: [
      {
        question: "Why are Form 145 and Form 146 mentioned alongside Form 15CA and 15CB?",
        answer:
          "Under India's updated Income-tax Rules framework, the foreign remittance declaration and CA certificate (traditionally Form 15CA and Form 15CB) correspond to Form 145 and Form 146. We ensure your filing uses the exact active form mandated on the Income Tax portal."
      },
      {
        question: "Is 15CA/15CB required when transferring funds from my own NRO account to my NRE account?",
        answer:
          "Yes. Indian banks require Form 15CA and CA-certified Form 15CB before allowing NRO-to-NRE transfers to confirm that Indian taxes on those funds have been fully discharged."
      },
      {
        question: "Can Form 15CA/15CB be completed remotely while I am living abroad?",
        answer:
          "Yes. The entire verification, UDIN certification and portal upload is 100% digital — you simply share scanned source proofs and portal access."
      },
      {
        question: "What if my bank asks for a revision in purpose code or remittance amount after filing?",
        answer:
          "Form 15CA can be withdrawn online within 7 days of submission if the wire has not been executed, allowing a fresh corrected Form 15CB and 15CA to be issued."
      }
    ]
  },
  {
    slug: "lower-deduction-certificate",
    title: "Lower Deduction Certificate (Form 13)",
    categorySlug: "nri-fema-compliance",
    tagline:
      "Save working capital and avoid huge tax refunds by obtaining an Income Tax Officer's Form 13 certificate for Lower or NIL TDS on NRI property sales and income.",
    overview:
      "When an NRI sells property in India, buyers are legally required under Section 195 to deduct TDS at 12.5%–30%+ (plus surcharge and cess) on the entire sale consideration — even if the actual capital gain is small or exempt under Section 54/54EC. Applying for a Lower or NIL Deduction Certificate in Form 13 on the TRACES portal instructs the buyer to deduct TDS only on the actual computed tax liability.",
    overviewParagraphs: [
      "Under Section 195 of the Income Tax Act, whenever a resident buys Indian property from an NRI seller, the buyer cannot compute the seller's capital gains on their own — by default, they must deduct TDS on the ENTIRE gross sale value (12.5% + surcharge + cess for Long-Term property, or 30% + surcharge + cess for Short-Term property). On a ₹3 crore property with ₹60 lakh actual gain, that locks up ₹35–₹45 lakh extra as excess TDS for 6 to 15 months until you file an ITR and chase a refund.",
      "Applying for a Lower or NIL Deduction Certificate (LDC) under Section 197 in Form 13 on the TRACES portal solves this completely. The International Taxation TDS Assessing Officer verifies your actual purchase cost, improvement costs and planned Section 54/54EC reinvestments, and issues a binding digital certificate authorising the buyer to deduct TDS at a drastically reduced rate (often 1%–5%, or even NIL)."
    ],
    authority: "Income Tax Department (International Taxation TDS Circle — TRACES Portal)",
    timeline: "15–30 working days (apply 30–45 days before sale deed registration)",
    benefits: [
      "Prevents 15%–25%+ of your gross property sale proceeds from being blocked as excess TDS",
      "Eliminates waiting a year for an Income Tax refund and losing forex exchange/interest value",
      "Computes exact capital gains, 2001 FMV / indexation comparisons and Section 54/54EC exemptions upfront",
      "Legally insulates BOTH the NRI seller and the Indian buyer (TAN holder) from Section 201 short-deduction notices"
    ],
    eligibility: [
      "NRIs and OCIs selling residential or commercial immovable property in India",
      "NRIs or foreign companies receiving rental income, interest, royalties or technical fees subject to high Section 195 TDS"
    ],
    documents: [
      "PAN, Passport, OCI/visa copies and TRACES portal registration of the NRI seller",
      "Signed Agreement to Sell (ATS) clearly mentioning sale price, payment schedule and buyer's TAN & PAN",
      "Original Purchase Deed, stamp duty/registration receipts, payment proofs and improvement bills (or 1st April 2001 Fair Market Valuation report if bought pre-2001)",
      "Last 3 years' Income Tax Returns (or income declaration) and Form 26AS / AIS",
      "Proof of proposed Section 54 residential reinvestment or Section 54EC bond commitment (if claiming NIL/lower exemption)"
    ],
    process: [
      {
        step: "Capital Gains & Optimal Rate Computation",
        detail: "Calculate exact capital gains, check Grandfathering/Section 54/54EC eligibility and determine the target lower/NIL TDS rate."
      },
      {
        step: "Buyer TAN Verification & TRACES Form 13 Filing",
        detail: "Ensure the buyer holds a valid TAN, register seller on TRACES and file Form 13 with indexed property & cost annexures."
      },
      {
        step: "AO Scrutiny & Clarification Handling",
        detail: "Respond promptly to all Assessing Officer queries on TRACES (such as bank payment trails, circle rate or inheritance proofs)."
      },
      {
        step: "Certificate Issuance & Closing Coordination",
        detail: "Download the digitally verified Form 13 Certificate from TRACES and guide the buyer on reduced TDS challan deposit and Form 27Q."
      }
    ],
    keyConsiderations: [
      {
        title: "Buyer MUST Have a TAN Before Filing Form 13",
        detail: "Because Form 13 is issued against the buyer's 10-digit TAN (not PAN), the buyer must apply for a TAN immediately upon signing the Agreement to Sell — we also assist buyers with quick TAN registration and Form 27Q."
      },
      {
        title: "Valid Only for Payments Made AFTER Certificate Date",
        detail: "A Form 13 certificate applies prospectively to sale instalments paid on or after its issue date — apply early (right after booking/token) before major balance payments are released."
      }
    ],
    customSections: [
      {
        heading: "Illustrative Example — Why Form 13 Saves Lakhs in Upfront Cash Flow",
        intro:
          "Consider an NRI selling an Indian apartment for ₹2.50 Crore that was originally purchased for ₹1.90 Crore (long-term capital gain = ₹60 Lakh):",
        bullets: [
          { label: "Without Form 13 (Default Section 195 TDS)", text: "Buyer deducts ~14.95% (12.5% + 15% surcharge + 4% cess) on the FULL ₹2.50 Crore sale value = ~₹37.38 Lakh blocked as TDS." },
          { label: "With Form 13 (Lower Deduction Certificate)", text: "TDS is calculated only on the actual ₹60 Lakh gain (~₹8.5–₹9 Lakh, or even NIL if reinvested under Section 54/54EC) — freeing ₹28+ Lakh immediately at closing." }
        ]
      }
    ],
    postCompliance: [
      "Buyer Form 27Q & Form 16A: Verify that the buyer deposits the reduced TDS quoting your Form 13 certificate number and issues Form 16A.",
      "Mandatory NRI ITR-2 Filing: File your Indian ITR-2 for the year of sale reporting actual capital gains, Section 54/54EC claims and Form 16A credit."
    ],
    faqs: [
      {
        question: "When should an NRI apply for Form 13 before a property sale?",
        answer:
          "Apply as soon as the Agreement to Sell is signed and the buyer obtains a TAN — ideally 30 to 45 days before the final sale deed registration and balance payout."
      },
      {
        question: "Does the buyer need a TAN for Form 13?",
        answer:
          "Yes. Because the seller is an NRI, TDS falls under Section 195, so the buyer must obtain a valid TAN to link the Form 13 certificate and file Form 27Q."
      },
      {
        question: "What if there are multiple co-owners (e.g., husband and wife) selling the property?",
        answer:
          "Each NRI co-owner must file a separate Form 13 application for their respective ownership share (linked to the buyer's TAN)."
      },
      {
        question: "Can Form 13 give a 0% (NIL) TDS certificate if I reinvest gains in Section 54EC bonds or another house?",
        answer:
          "Yes. Where the entire capital gain is reinvested in a residential house (Section 54) or specified 54EC bonds (up to ₹50 lakh) with supporting evidence/undertaking, the AO can grant a NIL or near-zero TDS certificate."
      }
    ]
  },
  {
    slug: "nri-taxation",
    title: "NRI Taxation",
    categorySlug: "nri-fema-compliance",
    tagline:
      "End-to-end Indian direct tax compliance and advisory for Non-Resident Indians — residential status, DTAA relief, NRO/NRE taxation and ITR filing.",
    overview:
      "Taxation for Non-Resident Indians (NRIs) and Returning NRIs (RNOR) involves distinct rules for residential status under Section 6, Double Taxation Avoidance Agreements (DTAA), NRE vs NRO interest taxability, foreign asset reporting and Section 195 TDS. Our partners specialise in helping NRIs stay fully compliant in India while avoiding double taxation.",
    overviewParagraphs: [
      "Indian taxation for Non-Resident Indians (NRIs), Overseas Citizens of India (OCIs) and Returning NRIs hinges first on determining your exact residential status under Section 6 of the Income Tax Act — Resident & Ordinarily Resident (ROR), Resident but Not Ordinarily Resident (RNOR), or Non-Resident (NR) — independently for every financial year. Notably, FEMA residential status (which governs NRE/NRO bank accounts) follows different rules from Income Tax residential status.",
      "While an NRI is taxed in India ONLY on income earned, accrued or received in India (foreign salary and overseas investments remain completely exempt in India), Indian banks and tenants routinely deduct steep 30%+ Section 195 TDS on NRO interest, rent and dividends. Proper DTAA treaty application (TRC + Form 10F) and timely ITR-2 filing let you recover excess TDS refunds and avoid Section 148A non-filing notices."
    ],
    authority: "Income Tax Department (CBDT) & India DTAA Treaty Network",
    timeline: "3–7 working days (ITR due date: 31st July annually)",
    benefits: [
      "Exact Section 6 residential status day-count analysis (NR vs RNOR vs ROR) every financial year",
      "DTAA treaty relief (TRC & Form 10F) lowering Indian tax on NRO interest (typically to 10%–15%), dividends and rent",
      "Recovers excess 30%+ Section 195 TDS deducted by banks, mutual funds and tenants via ITR-2 refunds",
      "Strategic RNOR transition planning for Returning NRIs (protecting foreign income for up to 2–3 years after moving back)"
    ],
    eligibility: [
      "Non-Resident Indians (NRIs) and OCIs holding Indian bank accounts, property, shares, mutual funds or business income",
      "Indians departing abroad for employment/business (year-of-departure split-year planning)",
      "Returning NRIs relocating back to India (RNOR tax-planning window)"
    ],
    documents: [
      "PAN, Passport entry/exit stamp summary (for exact India day-count) and OCI card",
      "Indian NRO & NRE bank interest certificates, FD statements and Form 26AS / AIS / TIS",
      "Rental agreements, broker/AMC capital gains statements and property sale/purchase deeds",
      "Tax Residency Certificate (TRC) from country of residence and electronic Form 10F (if claiming DTAA)"
    ],
    process: [
      {
        step: "Residential Status & Income Classification",
        detail: "Compute exact Section 6 status (NR / RNOR / ROR) and separate taxable Indian income from exempt NRE/foreign income."
      },
      {
        step: "DTAA & Refund Optimisation",
        detail: "Apply beneficial DTAA treaty rates (US, UK, UAE, Singapore, Canada, Australia, EU), file Form 10F and reconcile 26AS."
      },
      {
        step: "ITR-2 / ITR-3 Preparation & Review",
        detail: "Prepare complete NRI schedules (with no Schedule FA requirement for NR/RNOR) and review Old vs New Regime."
      },
      {
        step: "E-Filing & Refund Credit Tracking",
        detail: "E-file, e-verify and track direct refund credit to your pre-validated Indian NRO/NRE bank account."
      }
    ],
    keyConsiderations: [
      {
        title: "Deemed Residency Rule (Section 6(1A))",
        detail: "An Indian citizen earning total Indian income exceeding ₹15 lakh who is NOT liable to tax in any other country (such as UAE/Gulf zero-tax jurisdictions) can be deemed an RNOR — requiring careful annual review."
      },
      {
        title: "FEMA vs Income Tax Residential Status",
        detail: "You become an NRI under FEMA the very day you leave India for overseas employment/business (triggering NRO redesignation), whereas Income Tax status depends strictly on physical day-counts across the April–March financial year."
      }
    ],
    customSections: [
      {
        heading: "How Common Indian Incomes Are Taxed for NRIs",
        bullets: [
          { label: "NRE & FCNR Bank Interest", text: "100% exempt from Indian Income Tax under Section 10(4)(ii) as long as you remain a 'person resident outside India' under FEMA (including during RNOR years for FCNR)." },
          { label: "NRO Savings & FD Interest", text: "Taxable in India; banks deduct ~31.2% TDS by default, which can be reduced to 10%–15% under most DTAA treaties by furnishing TRC + Form 10F." },
          { label: "Rental Income From Indian Property", text: "Taxable after 30% standard deduction and municipal taxes; tenant must deduct ~31.2% TDS (unless Form 13 Lower TDS Certificate is obtained)." },
          { label: "Returning NRI (RNOR) Advantage", text: "Qualifying Returning NRIs enjoy RNOR status for 2–3 years after moving back — keeping foreign interest, foreign dividends, US 401(k)/IRA and overseas capital gains exempt from Indian tax while transitioning." }
        ]
      }
    ],
    postCompliance: [
      "Pre-Validate NRO/NRE Bank Account: Keep your active Indian bank account linked and pre-validated on the Income Tax portal for direct refund receipt.",
      "Annual TRC & Form 10F Renewal: Renew your Tax Residency Certificate and electronic Form 10F every financial year to continue receiving lower DTAA TDS rates from Indian banks."
    ],
    faqs: [
      {
        question: "Is interest earned on an NRE bank account taxable in India?",
        answer:
          "Interest on an NRE account is 100% exempt from Income Tax in India as long as you qualify as a 'person resident outside India' under FEMA, whereas NRO account interest is taxable in India."
      },
      {
        question: "Does an NRI have to disclose foreign bank accounts or overseas salary in Indian ITR?",
        answer:
          "No. Non-Residents (NR) and Resident but Not Ordinarily Residents (RNOR) are NOT required to fill Schedule FA or pay Indian tax on foreign-sourced income."
      },
      {
        question: "Can an NRI claim the Section 87A tax rebate?",
        answer:
          "No. The Section 87A tax rebate is available only to Resident individuals — NRIs are taxed starting above the basic exemption limit (₹3 lakh / ₹4 lakh under the New Regime, ₹2.5 lakh under the Old Regime)."
      },
      {
        question: "Why should an NRI file an Indian ITR even if income is below the basic exemption limit?",
        answer:
          "Because banks deduct 31.2% TDS on NRO interest from the very first rupee — filing ITR-2 is the ONLY way to claim a full refund of that excess TDS and keep your AIS clean."
      }
    ]
  },
  {
    slug: "nri-capital-gains-tax-filing",
    title: "Capital Gains and Tax Filing (NRI)",
    categorySlug: "nri-fema-compliance",
    tagline:
      "Precise capital gains computation, Section 54/54EC exemption planning and ITR filing for NRIs selling Indian real estate, shares or mutual funds.",
    overview:
      "Capital gains from selling Indian real estate, listed/unlisted shares or mutual funds attract specific holding-period rules, currency-fluctuation adjustments (for certain shares), Section 195 TDS and reinvestment exemptions under Sections 54, 54F and 54EC. We compute exact gains, advise on timely Capital Gains Account Scheme (CGAS) deposits and file your ITR accurately.",
    overviewParagraphs: [
      "Selling Indian real estate, inherited property, listed/unlisted equity shares or mutual funds as an NRI triggers nuanced capital gains rules — especially following the Finance (No. 2) Act, 2024 overhaul of holding periods (12 months for listed securities; 24 months for real estate and unlisted shares) and uniform 12.5% LTCG / 20% STCG (listed equity) tax rates.",
      "Crucially, note that the resident-only grandfathering option of choosing between 20% with indexation vs 12.5% without indexation on pre-July 2024 real estate does NOT apply to NRIs — making accurate cost-of-acquisition documentation (1st April 2001 FMV for old properties), improvement proofs, and timely Section 54 / 54F / 54EC exemptions essential to legally minimise tax."
    ],
    authority: "Income Tax Department (CBDT)",
    timeline: "3–7 working days",
    benefits: [
      "Accurate post-2024 LTCG & STCG computation across real estate, listed/unlisted shares, PMS and mutual funds",
      "Structured Section 54, 54F and Section 54EC (NHAI/REC/PFC/IRFC bonds up to ₹50 lakh) exemption planning",
      "Timely Capital Gains Account Scheme (CGAS) deposit guidance before the 31st July ITR due date",
      "Recovers excess TDS deducted by property buyers or mutual fund AMCs via clean Schedule CG filing"
    ],
    eligibility: [
      "NRIs and OCIs who have sold Indian residential/commercial property, inherited assets, equity shares, ESOPs or mutual funds"
    ],
    documents: [
      "Original purchase deed / inheritance proof, sale deed, stamp duty receipts and cost-of-improvement invoices",
      "1st April 2001 Registered Valuer FMV report (if property was acquired before 01.04.2001)",
      "Broker / CAMS / KFintech capital gains statements for shares and mutual funds",
      "Form 16A / Form 26AS / AIS showing TDS deducted by buyer or fund house",
      "Proof of reinvestment in residential house (Sec 54/54F), 54EC bond allotment or CGAS deposit receipt"
    ],
    process: [
      {
        step: "Holding Period & Cost Basis Audit",
        detail: "Verify exact acquisition date (including previous owner's period for inherited assets), cost basis and Section 50C stamp valuation."
      },
      {
        step: "Exemption & Loss Set-Off Optimisation",
        detail: "Evaluate Section 54, 54F and 54EC exemptions, CGAS deadlines and set-off of short-term/long-term capital losses."
      },
      {
        step: "ITR-2 Schedule CG Filing",
        detail: "Prepare and e-file ITR-2 with reconciled Form 16A/26AS TDS credits and complete capital gains disclosures."
      },
      {
        step: "Refund & Repatriation Alignment",
        detail: "Track excess TDS refund credit and align tax computation for subsequent Form 15CA/15CB repatriation."
      }
    ],
    keyConsiderations: [
      {
        title: "No Indexation Option for NRIs on Property Sold After 23 July 2024",
        detail: "For properties transferred on or after 23rd July 2024, NRIs are taxed at a flat 12.5% (+ surcharge & cess) without indexation — making Section 54 / 54EC reinvestment planning and verified cost-of-improvement records even more valuable."
      },
      {
        title: "Section 50C Stamp Duty Value Rule",
        detail: "If the sale price is below the local circle rate / stamp duty valuation by more than 10%, the stamp duty value is deemed to be the sale consideration for capital gains tax."
      }
    ],
    customSections: [
      {
        heading: "Key Capital Gains Exemptions Available to NRIs",
        bullets: [
          { label: "Section 54 (Sale of Residential House)", text: "Reinvest the Long-Term Capital Gain (capped at ₹10 crore) in ONE residential house in India within 1 year before or 2 years after sale (3 years for construction)." },
          { label: "Section 54EC (Capital Gains Bonds)", text: "Invest Long-Term Capital Gain from land or building up to ₹50 lakh in specified NHAI/REC/PFC/IRFC bonds (5-year lock-in) within 6 months of transfer." },
          { label: "Section 54F (Sale of Plot / Shares / Mutual Funds)", text: "Reinvest the NET SALE PROCEEDS (capped at ₹10 crore) in one residential house in India, subject to owning not more than one other residential house on the transfer date." },
          { label: "Capital Gains Account Scheme (CGAS)", text: "If the new house is not yet purchased by the 31st July ITR due date, park unutilised funds in a designated public-sector bank CGAS account before 31st July to protect your exemption." }
        ]
      }
    ],
    postCompliance: [
      "Lock-In Tracking: Do not sell a Section 54/54F replacement house within 3 years (or withdraw/pledge 54EC bonds within 5 years), or the exempted capital gain becomes taxable."
    ],
    faqs: [
      {
        question: "Can an NRI claim Section 54 exemption by buying a house outside India?",
        answer:
          "No. Under Sections 54 and 54F, the replacement residential property MUST be purchased or constructed in India."
      },
      {
        question: "Can an NRI claim the ₹1.25 lakh annual LTCG exemption on Indian listed shares & equity mutual funds?",
        answer:
          "Yes. Under Section 112A, long-term capital gains up to ₹1.25 lakh per financial year on STT-paid listed equity shares and equity mutual funds are exempt for NRIs as well (gains above ₹1.25 lakh are taxed at 12.5% + surcharge & cess)."
      },
      {
        question: "Can an NRI invest in Section 54EC bonds to save tax on Indian property sale?",
        answer:
          "Yes. NRIs can invest up to ₹50 lakh of long-term capital gains from land or building into specified Section 54EC bonds (5-year lock-in) within 6 months from the date of transfer."
      },
      {
        question: "Why did my mutual fund house deduct TDS when I redeemed units even though I had a loss or small gain?",
        answer:
          "AMCs are statutorily required to deduct TDS on every NRI mutual fund redemption showing positive FIFO gain without considering losses in other folios or the ₹1.25 lakh Section 112A exemption — filing ITR-2 lets you claim the excess TDS back as a refund."
      }
    ]
  },
  {
    slug: "nri-notice-handling",
    title: "NRI Notice Handling & Representation",
    categorySlug: "nri-fema-compliance",
    tagline:
      "Dedicated CA representation for NRIs facing Income Tax notices (148A, 148, 143(2), 142(1), 139(9)) on property sales, NRO/NRE credits or non-filing.",
    overview:
      "NRIs frequently receive automated Income Tax notices under Section 148A/148 or 142(1) when high-value Indian property sales, NRO/NRE fixed deposits or mutual fund redemptions appear in AIS without a matching ITR. We reconstruct your documentation remotely, establish non-resident status and foreign source of funds, and represent you before the International Taxation / Faceless Assessment wing.",
    overviewParagraphs: [
      "Non-Resident Indians and OCIs frequently receive surprise Income Tax notices — particularly Section 148A(b) / 148 reassessment notices — years after buying or selling Indian property, transferring overseas savings into NRE fixed deposits, or redeeming mutual funds without filing an Indian ITR. Because automated Income Tax analytics do not automatically see your passport stamps or foreign salary, legitimate NRE deposits are often flagged as 'unexplained cash credits' under Section 68/69.",
      "Our partners handle NRI proceedings completely digitally through the Income Tax e-Proceedings portal — verifying jurisdictional validity (International Taxation Ward vs regular ward), proving Non-Resident status through passport travel logs, documenting overseas banking trails/FIRCs and presenting crisp legal submissions so assessments close cleanly without travel to India."
    ],
    authority: "Income Tax Department (International Taxation Ward / NFAC / CIT Appeals)",
    timeline: "3–7 working days (prioritised strictly by statutory reply date)",
    benefits: [
      "Specialised representation for International Taxation Ward and Section 148A/148 reassessment notices",
      "Methodical proof-building for Non-Resident status, NRE foreign inward remittances and property source of funds",
      "100% digital e-Proceedings representation — no physical visit to India required",
      "Support for Section 154 rectifications, ex-parte order appeals (CIT(A) Form 35) and stay of demand"
    ],
    eligibility: [
      "NRIs and OCIs who have received Income Tax intimations, AIS verification notices, 148A/148 reopenings or outstanding tax demands"
    ],
    documents: [
      "Copy of the Income Tax notice / order (with DIN) and Income Tax portal credentials",
      "Complete Passport copy (all entry/exit stamp pages) proving Non-Resident status for the relevant assessment year",
      "Indian NRO/NRE bank statements, FIRCs/SWIFT copies, property purchase/sale deeds and prior ITRs (if filed)"
    ],
    process: [
      {
        step: "Notice, Jurisdiction & Limitation Check",
        detail: "Examine DIN, statutory time-barring limits, AIS triggers and whether the notice was validly issued by the International Taxation Ward."
      },
      {
        step: "Cross-Border Evidence Reconstruction",
        detail: "Compile passport day-count sheet, foreign inward remittance trails, bank statements and capital gains workings."
      },
      {
        step: "Written Submission on e-Proceedings",
        detail: "Draft a legally reasoned response with indexed annexures and file online before the due date."
      },
      {
        step: "Hearing & Order Closure",
        detail: "Handle video-conference hearings (if needed) and track final drop/assessment order or appeal filing."
      }
    ],
    keyConsiderations: [
      {
        title: "Update Your PAN Jurisdiction to International Taxation Ward",
        detail: "Many NRIs still have their PAN mapped to an old domestic ward in India — updating your jurisdictional AO to the International Taxation circle ensures future notices and Form 13 certificates route cleanly."
      },
      {
        title: "Ex-Parte Orders Sent to Old Indian Addresses",
        detail: "If an old ex-parte order was passed because notices went to an outdated email or Indian address, we can evaluate condonation and CIT(A) appeal remedies."
      }
    ],
    customSections: [
      {
        heading: "Top 4 Triggers of Income Tax Notices for NRIs",
        bullets: [
          { label: "Property Purchase Using Foreign / NRE Funds Without ITR", text: "Sub-registrar reports the high-value purchase in SFT/AIS; resolved by proving NRI status and tracing NRE/overseas bank transfer trails." },
          { label: "Large NRE Fixed Deposit Creation or Renewal", text: "Banks report FD creations above ₹10 lakh; resolved by submitting NRE account statements and SWIFT inward credits." },
          { label: "Property Sale Without Filing ITR-2", text: "Even if the buyer deducted full Section 195 TDS, non-filing triggers Section 148A; resolved by computing actual capital gains and claiming TDS credit." },
          { label: "High-Value Mutual Fund / Equity Redemptions", text: "AMCs/depositories report gross redemption proceeds; resolved via CAMS/broker capital gains statements." }
        ]
      }
    ],
    postCompliance: [
      "Keep Email & Mobile Updated on IT Portal: Ensure your active overseas/Indian email and mobile are updated on e-Filing so you never miss a digital notice."
    ],
    faqs: [
      {
        question: "Why did I receive a Section 148A notice even though I only bought property in India using overseas salary?",
        answer:
          "Sub-registrars automatically report property purchases above ₹30 lakh to the Income Tax Department. If no ITR was filed for that year, the system flags the purchase as unexplained investment — which is resolved by submitting passport proof of NRI status and NRE/overseas bank remittance trails."
      },
      {
        question: "Do I need to travel to India to attend an Income Tax hearing?",
        answer:
          "No. Submissions, evidence uploads and video-conference hearings are handled completely remotely through the Income Tax e-Proceedings portal."
      },
      {
        question: "What if the officer already passed a high-pitched ex-parte demand order while I was abroad?",
        answer:
          "We review the assessment order and file an appeal before CIT(Appeals) in Form 35 (with condonation of delay if notices weren't properly served) along with a stay-of-demand petition."
      }
    ]
  },
  {
    slug: "gift-city-investment",
    title: "GIFT City Investment Advisory & Compliance",
    categorySlug: "nri-fema-compliance",
    tagline:
      "Tax, FEMA and Net Worth certification advisory for NRIs, family offices and resident investors investing via GIFT City (IFSC).",
    overview:
      "Gujarat International Finance Tec-City (GIFT City — IFSC) offers NRIs and global investors unique USD-denominated banking, Alternative Investment Funds (AIFs), PMS, global securities and tax-neutral structures regulated by IFSCA. We advise on Indian tax exemptions, FEMA/LRS rules, PAN/KYC documentation and CA-certified Net Worth Certificates required for GIFT City onboarding.",
    overviewParagraphs: [
      "GIFT City (Gujarat International Finance Tec-City) is India's sole operational International Financial Services Centre (IFSC), regulated by IFSCA and treated as a 'foreign jurisdiction' under FEMA. For NRIs, OCIs and global Indians, GIFT City unlocks USD/GBP/EUR-denominated fixed deposits (with zero Indian tax on interest), India-focused and global Category I/II/III AIFs, PMS products and international securities — without rupee depreciation risk or NRO repatriation caps.",
      "Because each GIFT City investment vehicle (IBU USD Deposit vs Category III AIF vs Retail Fund vs Resident LRS Feeder) carries distinct Income Tax exemptions (Section 10(4D), 10(4E), 115A), PAN/ITR relaxation conditions and home-country tax rules (such as US PFIC considerations), we provide clear pre-investment tax & FEMA clarity along with CA-certified Net Worth Certificates for accredited-investor onboarding."
    ],
    authority: "IFSCA (GIFT City), Income Tax Department & Reserve Bank of India (FEMA)",
    timeline: "3–7 working days (advisory & Net Worth certification)",
    benefits: [
      "Clear Indian tax & FEMA evaluation of GIFT City USD FDs, Category I/II/III AIFs and offshore funds",
      "Clarifies PAN and Indian ITR exemption eligibility under Section 10(4D) / Section 115A",
      "CA-certified Net Worth Certificates (UDIN verified) for Accredited Investor / AIF onboarding",
      "FEMA & RBI LRS (USD 2,50,000 limit) guidance for Resident Indian HNIs investing into GIFT City"
    ],
    eligibility: [
      "NRIs, OCIs and foreign nationals investing in GIFT City IBU deposits, AIFs, PMS or global funds",
      "Resident Indian HNIs and family offices investing in GIFT City under RBI's Liberalised Remittance Scheme (LRS) / Overseas Portfolio Investment (OPI)"
    ],
    documents: [
      "PAN (if held), Passport / OCI card and overseas residential address proof",
      "Fund / product term sheet or Private Placement Memorandum (PPM) of the proposed GIFT City investment",
      "Asset & liability statements (when a CA-certified Net Worth Certificate is required for onboarding)"
    ],
    process: [
      {
        step: "Vehicle Tax & FEMA Review",
        detail: "Analyse Indian taxability, withholding exemptions, repatriability and FEMA/LRS eligibility of your shortlisted GIFT City product."
      },
      {
        step: "Onboarding & Net Worth Certification",
        detail: "Assist with KYC declarations, PAN (where needed) and CA-certified UDIN Net Worth Certificate."
      },
      {
        step: "Annual Reporting Alignment",
        detail: "Advise on Indian ITR disclosures (including Schedule FA for Resident Indian LRS investors) and repatriation."
      }
    ],
    keyConsiderations: [
      {
        title: "Home-Country Tax Rules (e.g., US PFIC Warning)",
        detail: "While many GIFT City funds are tax-exempt or fund-level taxed in India, US tax residents must evaluate PFIC (Passive Foreign Investment Company) implications before investing in pooled Indian/IFSC funds."
      },
      {
        title: "Resident Indian Investors — Schedule FA Applies",
        detail: "Because GIFT City is treated as an offshore jurisdiction under FEMA, Resident Indians investing via LRS must properly report GIFT City holdings in Schedule FA of their Indian ITR."
      }
    ],
    customSections: [
      {
        heading: "Key GIFT City Investment Vehicles & Their Indian Tax Treatment for NRIs",
        bullets: [
          { label: "IFSC Banking Unit (IBU) USD / Foreign Currency FDs", text: "Interest earned by non-residents on deposits with GIFT City IBUs is exempt from Indian Income Tax under Section 10(4E) / 10(15) and freely repatriable in USD." },
          { label: "Category III AIFs (Specified Funds — Sec 10(4D))", text: "Eligible income from derivatives, offshore securities and debt enjoys exemptions at the fund level, and qualifying NRIs may be exempt from filing an Indian ITR if this is their only Indian income." },
          { label: "Inbound & Outbound PMS / Retail Funds", text: "Allows seamless global diversification or USD-denominated India equity exposure without NRO repatriation bottlenecks." }
        ]
      }
    ],
    postCompliance: [
      "Annual Review: Reconfirm non-resident status and Schedule FA reporting (if returning to India or investing as a Resident Indian under LRS)."
    ],
    faqs: [
      {
        question: "Are NRIs exempt from filing an Indian ITR if they only invest in eligible GIFT City Category III AIFs?",
        answer:
          "Subject to conditions under Section 10(4D) and Section 115A, certain specified GIFT City IFSC fund incomes enjoy Indian tax exemptions and relaxed ITR/PAN requirements — we review the exact fund structure before you invest."
      },
      {
        question: "Is there any USD 1 million repatriation limit on GIFT City investments?",
        answer:
          "No. Because GIFT City is treated as an international financial centre under FEMA, funds invested from abroad into GIFT City USD accounts or IFSC funds are freely repatriable without NRO limits."
      },
      {
        question: "Can Resident Indians also invest in GIFT City?",
        answer:
          "Yes. Resident individuals can invest in permitted GIFT City overseas funds/securities under RBI's Liberalised Remittance Scheme (LRS) up to USD 2,50,000 per financial year (subject to applicable TCS and Schedule FA reporting)."
      }
    ]
  },
  {
    slug: "repatriation-of-funds",
    title: "Repatriation of Funds from India",
    categorySlug: "nri-fema-compliance",
    tagline:
      "Smooth, FEMA-compliant repatriation of up to USD 1 million per financial year from NRO accounts, property sales, inheritance and Indian investments.",
    overview:
      "Under FEMA regulations, NRIs and OCIs can repatriate up to USD 1 million per financial year (April–March) from balances held in their NRO accounts — including proceeds from inherited assets, sale of Indian real estate, fixed deposits and investments — once all applicable Indian taxes are paid and supported by Form 15CA/15CB and bank documentation.",
    overviewParagraphs: [
      "Moving money out of India legally requires aligning two distinct frameworks simultaneously: FEMA Remittance of Assets Regulations (governing how much you can remit and from which account) and the Income Tax Act (requiring proof that all Indian taxes on the underlying funds have been paid, certified via Form 15CA and CA-certified Form 15CB).",
      "Under RBI's USD 1 Million Scheme, NRIs and OCIs can freely repatriate up to USD 1,000,000 per financial year (April–March) from their NRO account — covering proceeds of inherited assets, sale of immovable property, pre-NRI Indian savings, fixed deposits and investments — directly to an overseas bank account OR via an NRO-to-NRE account transfer."
    ],
    authority: "Reserve Bank of India (FEMA) & Authorised Dealer (AD) Banks",
    timeline: "3–7 working days",
    benefits: [
      "Full compliance with RBI's USD 1 million per financial year repatriation scheme",
      "Accurate verification of two-residential-property rules, inherited-asset trails and NRO-to-NRE transfers",
      "Integrated Form 15CA/15CB (Form 145/146), Form A2 and FEMA undertaking preparation",
      "Proactive bank-branch coordination eliminating repeated SWIFT rejections or wire holds"
    ],
    eligibility: [
      "NRIs and OCIs repatriating NRO balances to an overseas bank account or transferring NRO to NRE",
      "Foreign nationals / widows of Indian citizens repatriating eligible Indian assets (subject to specific FEMA norms)"
    ],
    documents: [
      "PAN, Passport / OCI card and NRO / NRE bank account statements tracing source of funds",
      "Underlying source proof (property sale deed, original purchase deed, Will/probate/inheritance proof, FD maturity or dividend trail)",
      "Filed Income Tax Returns, Form 16A / 26AS or tax payment challans confirming all Indian taxes paid",
      "Bank Form A2, FEMA repatriation declaration and signed Form 15CA / 15CB"
    ],
    process: [
      {
        step: "Repatriation Eligibility & USD 1M Quota Check",
        detail: "Verify FEMA rules for your asset class (inherited vs purchased vs NRO savings) and remaining annual USD 1 million limit."
      },
      {
        step: "Indian Tax Discharge Verification",
        detail: "Confirm capital gains tax / income tax has been fully paid or exempted on the source funds."
      },
      {
        step: "Form 15CA / 15CB & Bank Pack",
        detail: "Issue UDIN-certified Form 15CB, file Form 15CA and prepare Form A2 & FEMA declarations."
      },
      {
        step: "AD Bank Submission & Wire Credit",
        detail: "Coordinate bank queries until net funds reflect cleanly in your NRE or overseas account."
      }
    ],
    keyConsiderations: [
      {
        title: "NRE Account = Unlimited Free Repatriation",
        detail: "Funds already held in an NRE or FCNR account (principal + interest) are 100% freely repatriable without any USD 1 million cap and generally without Form 15CA/15CB. The USD 1 million cap applies specifically to NRO balances."
      },
      {
        title: "Need to Remit More Than USD 1 Million in One Year?",
        detail: "You can either split the repatriation across two financial years (e.g., March + April = USD 2 million in 2 weeks) OR apply to RBI through your AD Bank for special permission in genuine hardship/large-estate cases."
      }
    ],
    customSections: [
      {
        heading: "FEMA Repatriation Rules by Source of Funds",
        bullets: [
          { label: "Current Income (Rent, Dividends, Pension, Interest)", text: "Freely repatriable AFTER payment of Indian income tax (outside the USD 1M capital cap, supported by CA certificate)." },
          { label: "Inherited Property / Assets & NRO Savings", text: "Repatriable up to USD 1 million per financial year from NRO account with documentary inheritance/source proof and 15CA/15CB." },
          { label: "Residential Property Purchased From NRE / Foreign Funds", text: "Sale proceeds up to the original foreign exchange amount remitted are repatriable for up to 2 residential properties; excess capital gains are repatriable within the USD 1M NRO limit." }
        ]
      }
    ],
    postCompliance: [
      "Preserve SWIFT & 15CA/15CB Records: Retain bank wire advices and CA certificates for both Indian tax records and home-country banking compliance."
    ],
    faqs: [
      {
        question: "Is there any limit on repatriating funds already lying in an NRE account?",
        answer:
          "No. Both principal and interest held in an NRE account are freely repatriable without any USD 1 million cap; the USD 1 million per financial year limit applies to NRO account balances."
      },
      {
        question: "Is TCS (Tax Collected at Source) applicable when an NRI repatriates funds from an NRO account?",
        answer:
          "No. LRS TCS under Section 206C(1G) applies ONLY to Resident Indians remitting money under LRS — NRIs repatriating their own NRO/NRE funds are NOT subject to LRS TCS."
      },
      {
        question: "Can I transfer money from my NRO account to my NRE account instead of wiring it abroad immediately?",
        answer:
          "Yes. Transferring from NRO to NRE converts the money into freely repatriable funds (counting towards your USD 1 million annual limit) and requires Form 15CA and CA-certified Form 15CB."
      },
      {
        question: "How long does an Indian bank take to process an NRO repatriation once 15CA/15CB is submitted?",
        answer:
          "Once complete documents (15CA/15CB, Form A2, source proof and tax proof) are submitted, most major Indian AD banks process the transfer within 2 to 5 working days."
      }
    ]
  },
  {
    slug: "portfolio-investment-scheme",
    title: "Portfolio Investment Scheme (PIS) Advisory",
    categorySlug: "nri-fema-compliance",
    tagline:
      "FEMA and tax advisory for NRIs investing in Indian listed equities and mutual funds via PIS and Non-PIS NRE/NRO demat routes.",
    overview:
      "NRIs wishing to invest in Indian listed equity shares on a repatriable (NRE) basis require a Portfolio Investment Scheme (PIS) permission from an RBI-designated Authorised Dealer bank, whereas Non-PIS NRO accounts and mutual funds follow distinct FEMA reporting and TDS rules. We guide you on choosing the right account structure, converting resident demat accounts upon becoming an NRI, and staying compliant on capital gains.",
    overviewParagraphs: [
      "Under Schedule III of the FEMA (Non-Debt Instruments) Rules, 2019, NRIs and OCIs can actively invest in Indian listed equity shares, ETFs and mutual funds — but MUST use properly designated NRI bank and demat accounts rather than legacy resident savings/demat accounts.",
      "Understanding the practical difference between an NRE-PIS account (needed for repatriable secondary-market stock purchases), an NRO Non-PIS account (simpler and cheaper for Indian-sourced funds, inherited shares, IPOs and pre-NRI holdings) and mutual fund investments (which do NOT require PIS at all) saves significant banking fees and prevents accidental FEMA violations."
    ],
    authority: "Reserve Bank of India (FEMA), SEBI & Designated AD Banks",
    timeline: "5–10 working days (advisory & account transition roadmap)",
    benefits: [
      "Clear comparison of NRE-PIS vs NRO Non-PIS accounts — avoiding unnecessary PIS bank charges where not needed",
      "Compliant redesignation roadmap for existing resident savings, demat and mutual fund holdings when moving abroad",
      "Prevents inadvertent FEMA violations (such as speculative intraday equity trading or continuing resident accounts as an NRI)",
      "Clean reconciliation of bank/broker TDS deductions and annual NRI Schedule CG ITR-2 filing"
    ],
    eligibility: [
      "NRIs and OCIs investing in Indian listed stocks, IPOs, ETFs and mutual funds",
      "Resident Indians relocating abroad who must convert existing resident demat and bank accounts to NRO status"
    ],
    documents: [
      "PAN, Passport, OCI / valid overseas visa and overseas residential address proof",
      "Existing Indian bank, demat (CDSL/NSDL) and mutual fund consolidated statements (if redesignating)",
      "AD Bank & SEBI broker KYC forms"
    ],
    process: [
      {
        step: "Holdings & Account Structure Audit",
        detail: "Review existing resident demat/MF holdings and map the exact NRE-PIS / NRO Non-PIS setup you need."
      },
      {
        step: "PIS Permission & Redesignation Guidance",
        detail: "Guide AD Bank PIS letter application (only one designated bank allowed at a time) and resident-to-NRO demat conversion."
      },
      {
        step: "Tax & TDS Compliance Alignment",
        detail: "Track automatic TDS deducted by PIS banks/AMCs and file annual ITR-2 to claim loss set-offs and ₹1.25L LTCG refunds."
      }
    ],
    keyConsiderations: [
      {
        title: "One PIS Bank Rule & Mandatory Delivery-Only Trading",
        detail: "An NRI can hold PIS permission with ONLY ONE designated AD bank across India at a time, and secondary-market equity purchases must strictly be delivery-based — speculative intraday trading and short-selling in cash equities are prohibited for NRIs under FEMA."
      },
      {
        title: "Mutual Funds Do NOT Require a PIS Account",
        detail: "NRIs can invest in Indian mutual funds directly through regular NRE or NRO bank accounts without opening a PIS account or paying per-trade PIS reporting fees (note: US/Canada NRIs must pick AMCs accepting FATCA declarations)."
      }
    ],
    customSections: [
      {
        heading: "NRE-PIS vs NRO Non-PIS Demat Account Compared",
        bullets: [
          { label: "NRE-PIS Account", text: "Funded from overseas/NRE earnings; 100% freely repatriable; required for buying listed shares on stock exchanges on a repatriable basis; bank reports every trade to RBI and deducts TDS on gains." },
          { label: "NRO Non-PIS Account", text: "Funded from Indian income or pre-NRI holdings; NO PIS permission letter or per-trade bank reporting fees; proceeds repatriable up to USD 1M/year via 15CA/15CB; also permitted for IPOs, ESOPs and inherited shares." }
        ]
      }
    ],
    postCompliance: [
      "Annual ITR-2 Filing: Reconcile broker/PIS bank TDS certificates (Form 16A) and claim refunds for excess TDS or carry forward capital losses."
    ],
    faqs: [
      {
        question: "Can an NRI continue using their old resident savings and demat account after moving abroad?",
        answer:
          "No. Under FEMA, once your status changes to NRI, resident savings accounts must be redesignated as NRO accounts and existing resident demat holdings must be transferred into an NRO Non-PIS demat account."
      },
      {
        question: "Can NRIs trade F&O (Futures & Options) in India?",
        answer:
          "NRIs can trade exchange-traded equity derivatives (F&O) ONLY on a non-repatriable basis through an NRO Non-PIS account with a Custodian Participant (CP) code allotted by the clearing corporation — not through a standard NRE-PIS account."
      },
      {
        question: "Do I need a PIS account to invest in Indian Mutual Funds or IPOs?",
        answer:
          "No. Mutual funds and primary-market IPOs do NOT require a PIS permission letter and can be subscribed directly through regular NRE or NRO bank accounts."
      }
    ]
  },
  {
    slug: "nri-consultation",
    title: "NRI Consultation",
    categorySlug: "nri-fema-compliance",
    tagline:
      "Dedicated one-on-one session with our NRI taxation & FEMA specialist Chartered Accountant on property sales, DTAA, repatriation and returning-to-India planning.",
    overview:
      "Cross-border tax and FEMA mistakes can be expensive and hard to unwind. Book a focused consultation with our partner specialising in NRI taxation to review your specific situation — whether you are selling ancestral property, moving abroad, returning to India (RNOR planning), managing Indian investments or responding to a tax notice.",
    overviewParagraphs: [
      "Non-Resident Indians and OCIs navigate two overlapping legal systems — Indian Income Tax (Section 6 residency, Section 195 TDS, Capital Gains, DTAA treaties) and RBI FEMA regulations (NRE/NRO banking, property acquisition/sale rules, USD 1M repatriation and GIFT City). A single unplanned move — such as signing a property sale deed before applying for Form 13, or failing to redesignate accounts upon moving abroad — can lock up lakhs in avoidable TDS or trigger compliance notices.",
      "Speak directly with our partner specialising in NRI taxation and FEMA compliance over video or phone call across your time zone to get clear, practical answers tailored to your exact country of residence and Indian asset profile."
    ],
    authority: "ICAI Practising Chartered Accountants",
    timeline: "Scheduled within 1 business day (US, UK, UAE, EU & APAC time-zone friendly)",
    benefits: [
      "Direct partner-level advice from an ICAI Chartered Accountant specialising in NRI taxation & FEMA",
      "Flexible online video/call slots across global time zones",
      "Pre-transaction clarity before signing property agreements, wiring funds or relocating back to India",
      "Covers DTAA treaties (US, UK, UAE, Singapore, Canada, Australia, Europe) and RNOR transition planning"
    ],
    eligibility: [
      "NRIs, OCIs and foreign citizens holding or inheriting assets in India",
      "Resident Indians preparing to relocate abroad (pre-departure FEMA & tax checklist)",
      "Returning NRIs planning relocation back to India (RNOR 2–3 year tax optimisation)"
    ],
    documents: [
      "Brief note summarising your query, country of tax residence and timeline",
      "Relevant property deeds, bank/investment summaries, prior ITRs or tax notices (optional pre-read)"
    ],
    process: [
      {
        step: "Share Brief Background",
        detail: "Reach out via our contact page or WhatsApp with your topic and convenient time-zone window."
      },
      {
        step: "Partner Pre-Read",
        detail: "Our NRI specialist partner reviews your facts and any background documents ahead of the call."
      },
      {
        step: "Live 1-on-1 Advisory Session",
        detail: "Discuss exact tax impact, FEMA rules, DTAA relief and practical options in plain language."
      },
      {
        step: "Actionable Next-Step Roadmap",
        detail: "Walk away with a clear execution sequence, with optional end-to-end filing support by our team."
      }
    ],
    customSections: [
      {
        heading: "Popular Topics Covered in an NRI Consultation",
        bullets: [
          { label: "Indian Property Sale & Form 13", text: "Buyer TAN, Lower TDS Certificate strategy, Section 54/54EC exemptions and net proceeds repatriation." },
          { label: "Returning to India (RNOR Planning)", text: "Timing your return date to maximise 2–3 years of RNOR tax exemption on overseas 401(k), foreign bank interest and global equities." },
          { label: "Moving Abroad Checklist", text: "Redesignating savings/demat/PPF accounts, split-year tax residency and ongoing Indian compliance." },
          { label: "Inheritance, Wills & GIFT City", text: "Transmitting inherited Indian assets, USD 1M repatriation and evaluating GIFT City IFSC investments." }
        ]
      }
    ],
    faqs: [
      {
        question: "Can I schedule a consultation from outside India?",
        answer:
          "Yes. We routinely conduct online consultations via Zoom/Google Meet or WhatsApp/phone call for NRIs across the US, UK, UAE, Singapore, Canada, Australia and Europe."
      },
      {
        question: "When is the best time to consult a CA before returning to India permanently?",
        answer:
          "Ideally 6 to 12 months before your planned move — timing your arrival date in the April–March financial year can add an entire extra year of RNOR tax exemption on foreign income."
      },
      {
        question: "Can you execute the filings discussed during the consultation (like Form 13, ITR-2 or 15CA/15CB)?",
        answer:
          "Yes. If you decide to proceed after the consultation, our team handles end-to-end execution remotely."
      }
    ]
  },
  {
    slug: "nri-property-sale-investment-taxation",
    title: "Property Sale & Investment Taxation in India (NRI)",
    categorySlug: "nri-fema-compliance",
    tagline:
      "Complete end-to-end tax & FEMA handholding for NRIs buying or selling Indian real estate — from Form 13 Lower TDS to Section 54 exemptions and repatriation.",
    overview:
      "Buying or selling real estate in India as an NRI involves multiple intersecting laws — FEMA rules on permitted properties, Section 195 TDS on the buyer, Form 13 Lower Deduction Certificates, capital gains calculation, Section 54/54EC reinvestment rules, Capital Gains Account Scheme (CGAS) and final Form 15CA/15CB overseas repatriation. We manage the entire transaction lifecycle seamlessly.",
    overviewParagraphs: [
      "Real estate is the single largest Indian asset class for most NRI and OCI families — and also where the costliest tax and FEMA mistakes happen. Unlike resident property sales (where a simple 1% Form 26QB TDS applies), an NRI property sale triggers Section 195 TDS on gross sale value (12.5%–30%+ plus surcharge and cess), mandatory buyer TAN registration, Form 13 Lower Deduction Certificates, post-2024 capital gains rules, Section 54/54EC reinvestment deadlines and RBI FEMA repatriation limits.",
      "We act as your single-point Chartered Accountant across the entire property lifecycle — from pre-sale tax modelling and Agreement-to-Sell review through Form 13 TRACES representation, buyer Form 27Q/16A verification, ITR-2 filing and final Form 15CA/15CB wire transfer abroad."
    ],
    authority: "Income Tax Department & Reserve Bank of India (FEMA)",
    timeline: "End-to-end across the property transaction lifecycle",
    benefits: [
      "Single-point CA coordination from Agreement to Sell all the way to overseas repatriation",
      "Prevents massive upfront TDS blockage via timely Form 13 Lower/NIL Deduction Certificate",
      "Guides both NRI seller and Indian buyer (TAN, challan, Form 27Q & Form 16A) so closing never stalls",
      "Optimises Section 54 / 54EC / CGAS capital gains exemptions and verifies FEMA permissibility"
    ],
    eligibility: [
      "NRIs and OCIs buying, selling or inheriting residential or commercial property in India",
      "Resident Indian buyers purchasing property from an NRI seller (Section 195 compliance)"
    ],
    documents: [
      "Original purchase deed / allotment letter / inheritance proof (Will/probate) and stamp duty receipts",
      "Draft or executed Agreement to Sell (ATS) and buyer KYC / TAN details",
      "PAN, Passport / OCI card and Indian NRO / NRE bank account details",
      "Cost-of-improvement invoices, 1st April 2001 valuation report (if pre-2001) and reinvestment plans (Sec 54 / 54EC)"
    ],
    process: [
      {
        step: "Pre-Sale Tax, FEMA & Agreement Review",
        detail: "Verify FEMA permissibility, compute exact capital gains, check Section 50C circle rate and structure payment milestones in the ATS."
      },
      {
        step: "Buyer TAN & Form 13 Lower TDS Certificate",
        detail: "Coordinate buyer TAN allotment and file Form 13 on TRACES so TDS is restricted strictly to actual tax liability."
      },
      {
        step: "Closing, Buyer 27Q & Exemption Execution",
        detail: "Verify buyer's TDS deposit and Form 16A credit, and guide Section 54 house purchase, Section 54EC bonds (within 6 months) or CGAS deposit (before 31st July)."
      },
      {
        step: "NRI ITR-2 & Form 15CA / 15CB Repatriation",
        detail: "File your NRI ITR-2 and complete Form 15CA/15CB + Form A2 bank documentation to remit net sale proceeds abroad."
      }
    ],
    keyConsiderations: [
      {
        title: "What Properties Can NRIs / OCIs Buy or Sell Under FEMA?",
        detail: "NRIs and OCIs can freely purchase residential and commercial properties in India (funded via NRE/NRO/FCNR or home loan), but CANNOT purchase agricultural land, plantation property or farmhouses — though they CAN inherit them from a resident Indian and later sell them to a resident Indian."
      },
      {
        title: "Joint Ownership (Resident + NRI Co-Owners)",
        detail: "If a property is co-owned by a Resident and an NRI, TDS applies separately to each owner's share — 1% (Sec 194-IA) on the resident's share and Section 195 (or Form 13 rate) on the NRI's share."
      }
    ],
    customSections: [
      {
        heading: "End-to-End NRI Property Sale Tax & Repatriation Checklist",
        bullets: [
          { label: "Holding Period & Tax Rate (Post-July 2024)", text: "Held > 24 months = Long-Term Capital Gain (12.5% + surcharge & cess, without indexation for NRIs); Held ≤ 24 months = Short-Term Capital Gain (taxed at slab rates up to 30% + surcharge & cess)." },
          { label: "Credit Sale Proceeds to NRO Account", text: "Sale consideration from an Indian resident buyer must be credited to the NRI seller's NRO account (never directly to an NRE account)." },
          { label: "Repatriation Rules", text: "Up to USD 1 million per financial year can be repatriated from the NRO account (for NRO-funded/inherited properties), or up to the original foreign exchange remitted for up to 2 residential properties bought from NRE funds — backed by Form 15CA/15CB." }
        ]
      }
    ],
    postCompliance: [
      "Verify Form 16A & 26AS: Always collect Form 16A from the buyer after their quarterly Form 27Q filing before filing your NRI ITR-2."
    ],
    faqs: [
      {
        question: "Can an NRI or OCI buy agricultural land or a farmhouse in India?",
        answer:
          "Under FEMA, NRIs and OCIs can purchase residential and commercial properties in India, but cannot purchase agricultural land, plantation property or farmhouses (though they may inherit them from a resident Indian)."
      },
      {
        question: "How many residential properties' sale proceeds can an NRI repatriate abroad?",
        answer:
          "For residential property purchased using foreign exchange / NRE funds, direct repatriation of the original foreign-exchange cost is restricted to up to two residential properties; proceeds of inherited or NRO-funded properties fall under the USD 1 million per financial year NRO repatriation scheme."
      },
      {
        question: "Can an NRI sell property in India without visiting India physically?",
        answer:
          "Yes. An NRI can execute a Special Power of Attorney (PoA) in favour of a trusted family member/representative in India — notarised and apostilled/consularised abroad and adjudicated/stamped in India — to complete sale deed registration."
      },
      {
        question: "What happens if the buyer mistakenly deducts only 1% TDS (Form 26QB) on an NRI seller?",
        answer:
          "Deducting 1% under Section 194-IA instead of Section 195 is invalid for an NRI seller and exposes the buyer to short-deduction tax, interest and penalty demands from TRACES. Always ensure the buyer obtains a TAN and follows Section 195 (ideally with Form 13)."
      }
    ]
  }
];
