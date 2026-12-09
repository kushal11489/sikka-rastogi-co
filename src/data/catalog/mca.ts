import type { CatalogCategory, CatalogService } from "./types";

export const mcaCategory: CatalogCategory = {
  slug: "mca-services",
  label: "MCA",
  heading: "MCA & ROC Compliance Services",
  description:
    "Complete Ministry of Corporate Affairs (MCA) compliance, annual ROC filings, event-based changes, director updates, capital restructuring and closure services for Private Limited Companies, OPCs and LLPs.",
  dropdownColumns: 2,
  faqs: [
    {
      question: "Are annual MCA / ROC filings mandatory even if my company or LLP had no revenue?",
      answer:
        "Yes. Every active registered Company (AOC-4, MGT-7/7A) and LLP (Form 8, Form 11) must file annual returns with the Registrar of Companies every year, regardless of turnover or profit.",
    },
    {
      question: "What happens if MCA forms are filed after the due date?",
      answer:
        "Late MCA filings attract statutory additional fees (typically ₹100 per day per form with no upper cap for annual filings) and can lead to director disqualification or company strike-off notices.",
    },
    {
      question: "Can you manage both event-based changes and annual ROC compliance together?",
      answer:
        "Yes. We maintain your annual ROC compliance calendar alongside all event-based filings such as director changes, registered office shifts, share transfers and capital increases.",
    },
  ],
};

export const mcaServices: CatalogService[] = [
  {
    slug: "company-annual-filing",
    title: "Company Annual Compliance (ROC Filing)",
    categorySlug: "mca-services",
    tagline:
      "End-to-end annual MCA compliance for Private Limited Companies — AOC-4, MGT-7/7A, board minutes, registers and AGM documentation.",
    overview:
      "Every Private Limited Company in India must hold an Annual General Meeting (AGM), get its financial statements audited, and file Form AOC-4 (financial statements) and Form MGT-7 / MGT-7A (annual return) with the Registrar of Companies every financial year, along with maintaining statutory registers and board meeting minutes.",
    overviewParagraphs: [
      "Every Private Limited Company incorporated under the Companies Act, 2013 must complete mandatory annual Registrar of Companies (ROC) filings regardless of whether it earned revenue, made a profit, or remained completely inactive during the year. Core filings include Form AOC-4 (audited financial statements), Form MGT-7 or MGT-7A (annual return), Form ADT-1 (auditor appointment), Form DPT-3 (return of deposits/exempted borrowings) and annual DIR-3 KYC for all directors.",
      "Missing annual ROC filings carries an uncapped statutory additional fee of ₹100 per day per form (Section 403), and continuous non-filing for 3 consecutive financial years triggers automatic Director Disqualification under Section 164(2) for 5 years plus suo-motu company strike-off under Section 248."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "Annually (AGM by 30 Sep; AOC-4 within 30 days & MGT-7/7A within 60 days of AGM)",
    benefits: [
      "Keeps company status 'Active & Compliant' on MCA master data for banks, tenders and investors",
      "Prevents uncapped ₹100/day per-form MCA additional fees and Section 164(2) director disqualification",
      "Complete secretarial documentation — Board Meeting notices/minutes, AGM notice, Directors' Report and statutory registers",
      "Seamlessly aligned with Statutory Audit and Corporate ITR-6 filing"
    ],
    eligibility: [
      "All Private Limited Companies registered under the Companies Act, 2013 (active, newly incorporated or NIL-revenue)"
    ],
    documents: [
      "Audited Balance Sheet, Profit & Loss Statement, Cash Flow (if non-small) and Statutory Auditor's Report",
      "Shareholding pattern, share transfer details and List of Directors",
      "Details of Board Meetings, AGM and related-party transactions (AOC-2) during the year",
      "Active Class-3 DSC of an authorised Director"
    ],
    process: [
      {
        step: "Board & AGM Documentation",
        detail: "Draft Board Meeting minutes, Directors' Report, AOC-2, AGM notice and financial adoption resolutions."
      },
      {
        step: "Form AOC-4 Filing (Within 30 Days of AGM)",
        detail: "File audited financial statements, Auditor's Report and Directors' Report on MCA (typically by 29th October)."
      },
      {
        step: "Form MGT-7 / MGT-7A Filing (Within 60 Days of AGM)",
        detail: "File the Annual Return detailing shareholding, directors, meetings and compliance (typically by 28th November)."
      },
      {
        step: "Statutory Registers & Compliance Dossier",
        detail: "Deliver approved MCA SRNs, payment challans and updated registers for permanent corporate records."
      }
    ],
    keyConsiderations: [
      {
        title: "Small Company Exemptions (Huge Compliance Relief)",
        detail: "A Private Limited Company with paid-up capital ≤ ₹4 crore AND turnover ≤ ₹40 crore (not a holding, subsidiary or Section 8 company) qualifies as a 'Small Company' — requiring only 2 Board Meetings per year (instead of 4), no Cash Flow Statement, abridged MGT-7A and reduced MCA fees."
      },
      {
        title: "First AGM Timeline for Newly Incorporated Companies",
        detail: "A newly incorporated company has 9 months from the close of its first financial year (up to 31st December) to hold its first AGM, whereas subsequent AGMs must be held within 6 months (by 30th September)."
      }
    ],
    customSections: [
      {
        heading: "Annual Private Limited Company Compliance Calendar at a Glance",
        bullets: [
          { label: "30th June — Form DPT-3", text: "Annual return reporting outstanding bank loans, director loans, ICDs and advances as on 31st March." },
          { label: "30th September — AGM & DIR-3 KYC", text: "Hold Annual General Meeting (within 6 months of FY close) and complete annual DIN KYC for every director." },
          { label: "Within 15 Days of AGM — Form ADT-1", text: "Intimate Statutory Auditor appointment/reappointment (required in the year of appointment/5-year renewal)." },
          { label: "Within 30 Days of AGM — Form AOC-4", text: "File audited financial statements and Directors' Report (late fee: ₹100/day uncapped)." },
          { label: "Within 60 Days of AGM — Form MGT-7 / MGT-7A", text: "File Annual Return (late fee: ₹100/day uncapped)." }
        ]
      }
    ],
    postCompliance: [
      "Quarterly/Half-Yearly Board Meetings: Conduct at least 4 board meetings per year (2 per year for Small Companies, one in each half-year with a 90-day minimum gap)."
    ],
    faqs: [
      {
        question: "What is the difference between MGT-7 and MGT-7A?",
        answer:
          "Small Companies and One Person Companies file the simpler abridged Form MGT-7A, while non-small Private and Public Limited Companies file the full Form MGT-7 (and Form MGT-8 CS certification where capital ≥ ₹10 Cr or turnover ≥ ₹50 Cr)."
      },
      {
        question: "When must a newly incorporated company hold its first AGM?",
        answer:
          "A newly incorporated company must hold its first AGM within 9 months from the close of its first financial year (for a company incorporated on or after 1st January, its first financial year extends to 31st March of the NEXT calendar year)."
      },
      {
        question: "Does a Private Limited Company with zero turnover still need to file AOC-4 and MGT-7A?",
        answer:
          "Yes. Every active company must undergo statutory audit and file AOC-4 and MGT-7/7A every year regardless of turnover."
      }
    ]
  },
  {
    slug: "llp-annual-filing",
    title: "LLP Annual Compliance (Form 8 & Form 11)",
    categorySlug: "mca-services",
    tagline:
      "Timely annual MCA filing of Form 11 (Annual Return) and Form 8 (Statement of Account & Solvency) for Limited Liability Partnerships.",
    overview:
      "Every LLP registered in India must file two mandatory annual forms with the MCA — Form 11 (Annual Return) by 30th May and Form 8 (Statement of Account & Solvency) by 30th October — along with its Income Tax Return (ITR-5), irrespective of whether the LLP conducted business during the year.",
    overviewParagraphs: [
      "Limited Liability Partnerships enjoy lighter compliance than Private Limited Companies — no mandatory AGM, no board-meeting minutes and no statutory audit below ₹40 lakh turnover and ₹25 lakh contribution. However, MCA enforces two strict, non-negotiable annual filings for every active LLP: Form 11 (Annual Return by 30th May) and Form 8 (Statement of Account & Solvency by 30th October).",
      "Under the LLP Rules, missing either deadline triggers an uncapped ₹100 per day per form late fee (₹36,500+ per year per form), making a disciplined annual compliance calendar essential even for NIL-turnover LLPs."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "Form 11 by 30th May; Form 8 by 30th October annually",
    benefits: [
      "Prevents uncapped ₹100/day per-form statutory MCA late fees",
      "Maintains clean LLP compliance history for bank credit, tenders, conversions and Form 24 closure",
      "Includes CA-certified Statement of Account & Solvency and partner declarations",
      "Aligned seamlessly with ITR-5 and annual DIR-3 KYC of designated partners"
    ],
    eligibility: [
      "All active Limited Liability Partnerships (including NIL-turnover or newly incorporated LLPs)"
    ],
    documents: [
      "LLP Agreement (and any supplementary deeds filed in Form 3) and partner contribution details",
      "Balance Sheet and Statement of Income & Expenditure as on 31st March",
      "Active Class-3 DSC of two Designated Partners",
      "Statutory Audit Report (required only if turnover > ₹40 lakh OR capital contribution > ₹25 lakh)"
    ],
    process: [
      {
        step: "Form 11 Filing (By 30th May)",
        detail: "Compile partner KYC, contribution figures and management summary and file Form 11 on MCA V3."
      },
      {
        step: "Accounts Finalisation & Audit Check",
        detail: "Prepare Statement of Assets & Liabilities and Income & Expenditure (with statutory audit if thresholds are crossed)."
      },
      {
        step: "Form 8 Filing (By 30th October)",
        detail: "Prepare and file Statement of Account & Solvency digitally signed by two Designated Partners and certified by a Practising CA."
      },
      {
        step: "Compliance Archive",
        detail: "Deliver approved MCA SRNs and signed financial statements."
      }
    ],
    keyConsiderations: [
      {
        title: "First Financial Year Rule for Newly Incorporated LLPs",
        detail: "If an LLP is incorporated ON OR AFTER 1st October of a year, it can opt to close its first financial year on 31st March of the NEXT-TO-NEXT calendar year (giving up to 18 months before its first Form 11/Form 8)."
      },
      {
        title: "Small LLP Concession",
        detail: "An LLP with contribution ≤ ₹25 lakh AND turnover ≤ ₹40 lakh qualifies as a 'Small LLP' with reduced statutory MCA filing fees and simplified penalties."
      }
    ],
    customSections: [
      {
        heading: "LLP Form 11 vs Form 8 — Key Differences",
        bullets: [
          { label: "Form 11 (Annual Return — Due 30th May)", text: "Reports partner names, DPINs, agreed/received capital contributions and partner changes — does NOT require finalised financial accounts." },
          { label: "Form 8 (Statement of Account & Solvency — Due 30th October)", text: "Reports the LLP's Balance Sheet, Income & Expenditure, solvency declaration and contingent liabilities — requires Practising CA certification." },
          { label: "DIR-3 KYC (Due 30th September)", text: "Mandatory annual DIN/DPIN KYC for every Designated Partner (flat ₹5,000 late fee if missed)." }
        ]
      }
    ],
    postCompliance: [
      "Coordinate ITR-5: Ensure figures reported in LLP Form 8 match your Income Tax Return (ITR-5) exactly."
    ],
    faqs: [
      {
        question: "Does an inactive LLP with zero transactions still need to file Form 8 and Form 11?",
        answer:
          "Yes. Until an LLP is formally struck off via Form 24, filing NIL Form 11 and Form 8 every year is mandatory."
      },
      {
        question: "Is there any upper cap on LLP Form 8 / Form 11 late fees?",
        answer:
          "No. Under the LLP Rules, late filing attracts ₹100 per day per form with no upper cap."
      },
      {
        question: "When is statutory audit mandatory for an LLP?",
        answer:
          "Only if annual turnover exceeds ₹40 lakh OR total partner capital contribution exceeds ₹25 lakh."
      }
    ]
  },
  {
    slug: "opc-compliance",
    title: "OPC Annual Compliance",
    categorySlug: "mca-services",
    tagline:
      "Tailored annual ROC compliance for One Person Companies — AOC-4, MGT-7A, board resolutions and statutory audit support.",
    overview:
      "Although One Person Companies enjoy exemptions from holding an AGM, they are still required to conduct statutory audit of annual accounts, record at least two board resolutions per year, file Form AOC-4 within 180 days from financial year end, and file Form MGT-7A along with ITR-6.",
    overviewParagraphs: [
      "A One Person Company (OPC) benefits from major corporate-governance relaxations under the Companies Act, 2013 — including complete exemption from holding an Annual General Meeting (AGM) and no Cash Flow Statement requirement. However, an OPC is still a registered company and MUST undergo mandatory annual statutory audit and file Form AOC-4 (within 180 days of financial year close, i.e., by 27th September) and Form MGT-7A (abridged annual return).",
      "Many solo founders mistakenly assume that OPCs have the same 30th October AOC-4 deadline as Private Limited Companies — missing the earlier 27th September OPC AOC-4 due date triggers ₹100/day MCA additional fees."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "AOC-4 by 27th September (180 days from 31 Mar); MGT-7A within 60 days thereafter",
    benefits: [
      "Built around OPC-specific statutory due dates (including the earlier 27th September AOC-4 deadline)",
      "Includes Statutory Audit coordination, Directors' Report, AOC-4, MGT-7A, DPT-3 and DIR-3 KYC",
      "Maintains spotless ROC standing for smooth bank lending or future conversion to Private Limited Company"
    ],
    eligibility: [
      "All One Person Companies (OPCs) incorporated under the Companies Act, 2013 (active or NIL-revenue)"
    ],
    documents: [
      "Audited Balance Sheet, Profit & Loss Statement and Statutory Auditor's Report",
      "Accounting books and bank statements for the financial year",
      "Sole director's active Class-3 DSC and nominee confirmation"
    ],
    process: [
      {
        step: "Accounts Finalisation & Statutory Audit",
        detail: "Complete bookkeeping review, statutory audit and abridged OPC Directors' Report."
      },
      {
        step: "Form AOC-4 Filing (By 27th September)",
        detail: "File audited financial statements within 180 days from financial year end."
      },
      {
        step: "Form MGT-7A Filing",
        detail: "File the abridged Annual Return for OPC within 60 days from the deemed adoption date."
      },
      {
        step: "Minutes & Annual Pack",
        detail: "Record half-yearly board/member resolutions in the minutes book and deliver all SRN receipts."
      }
    ],
    keyConsiderations: [
      {
        title: "Earlier AOC-4 Due Date for OPCs (27th September)",
        detail: "Because an OPC does not hold an AGM, Section 137(1) mandates filing Form AOC-4 within 180 days from 31st March (27th September) — about a month earlier than regular Private Limited Companies."
      }
    ],
    customSections: [
      {
        heading: "OPC Statutory Exemptions vs Mandatory Requirements",
        bullets: [
          { label: "Exemptions Enjoyed by OPCs", text: "No AGM required; no Cash Flow Statement required; no board meeting required if there is only 1 director (resolutions simply signed and entered in minutes book)." },
          { label: "Mandatory Annual Filings", text: "Statutory Audit, Form AOC-4 (27 Sep), Form MGT-7A, Corporate ITR-6 (31 Oct), Form DPT-3 (30 Jun if loans/advances exist) and DIR-3 KYC (30 Sep)." }
        ]
      }
    ],
    postCompliance: [
      "Track Nominee Status: If the sole member replaces the nominee or the nominee withdraws consent, file Form INC-4 within 30 days."
    ],
    faqs: [
      {
        question: "Does an OPC need to hold an Annual General Meeting (AGM)?",
        answer:
          "No. OPCs are exempt from holding an AGM; financial statements are adopted by the sole member signing and entering the resolution in the minutes book."
      },
      {
        question: "What is the exact due date for OPC Form AOC-4?",
        answer:
          "Within 180 days from the closure of the financial year — 27th September (or 26th September in a leap year)."
      },
      {
        question: "Does an OPC with only one director need to hold two board meetings a year?",
        answer:
          "If an OPC has ONLY ONE director, Section 173(5) exempts it from holding board meetings — resolutions are simply communicated, signed and entered in the minutes book. If there are 2+ directors, at least one board meeting in each half-year is required."
      }
    ]
  },
  {
    slug: "company-name-change",
    title: "Company Name Change",
    categorySlug: "mca-services",
    tagline:
      "Legally rename your Private Limited Company or OPC via RUN reservation, EGM special resolution, MGT-14 and INC-24.",
    overview:
      "Rebranding or pivoting your business requires formal approval from both the shareholders and the Central Government (ROC). We manage name availability checks, RUN name reservation, board & shareholder resolutions, MOA/AOA alteration and Form INC-24 filing until a fresh Certificate of Incorporation is issued.",
    overviewParagraphs: [
      "Changing a company's registered name under Section 13(2) of the Companies Act, 2013 — whether due to rebranding, trademark conflict, acquisition or business pivot — is a regulated four-step MCA process involving RUN name reservation, an Extraordinary General Meeting (EGM) Special Resolution, Form MGT-14 filing and Central Government approval via Form INC-24.",
      "Note that changing the company's name does NOT alter its Corporate Identification Number (CIN), PAN, legal existence, existing contracts or historical liabilities — it simply issues a fresh Certificate of Incorporation reflecting the new name."
    ],
    authority: "Ministry of Corporate Affairs (MCA — Central Registration Centre / ROC)",
    timeline: "15–25 working days",
    benefits: [
      "Thorough MCA & Trademark conflict screening before spending RUN application fees",
      "Complete drafting of Board Resolution, EGM Notice, Special Resolution and altered MOA & AOA",
      "End-to-end RUN, MGT-14 and INC-24 filing until Fresh Certificate of Incorporation is issued",
      "Post-approval checklist for updating PAN, GST, bank accounts, stationery and Section 12 name display"
    ],
    eligibility: [
      "Active Private Limited Companies and OPCs with up-to-date annual ROC filings (AOC-4 & MGT-7) and no matured unpaid deposits/debentures (Rule 29)"
    ],
    documents: [
      "Proposed new company names (with business significance / trademark NOC if applicable)",
      "Existing Certificate of Incorporation, MOA and AOA",
      "Board Resolution and EGM Special Resolution approving the name change",
      "Active Class-3 DSC of an authorised Director"
    ],
    process: [
      {
        step: "Board Approval & MCA RUN Reservation",
        detail: "Pass Board Resolution and apply via MCA RUN (Reserve Unique Name) — approved name stays valid for 60 days."
      },
      {
        step: "EGM & Special Resolution",
        detail: "Convene Extraordinary General Meeting to approve the new name and alter the Name Clause of MOA & AOA."
      },
      {
        step: "Form MGT-14 & Form INC-24 Filing",
        detail: "File Form MGT-14 within 30 days of the Special Resolution, followed by Form INC-24 for Central Government approval."
      },
      {
        step: "Fresh Certificate of Incorporation (INC-25)",
        detail: "Receive the updated COI in Form INC-25 and initiate PAN, GST and bank name updates."
      }
    ],
    keyConsiderations: [
      {
        title: "Rule 29 Restriction on Defaulting Companies",
        detail: "A company that has NOT filed overdue annual returns (MGT-7) or financial statements (AOC-4) is barred under Rule 29 from changing its name until pending ROC defaults are cleared."
      },
      {
        title: "2-Year Former Name Display Rule (Section 12)",
        detail: "After renaming, Section 12(3) requires printing BOTH the new name and the former name ('formerly known as ...') on your letterhead, invoices, website and name board for 2 years."
      }
    ],
    postCompliance: [
      "Update PAN, TAN, GSTIN (Core Amendment), Bank Accounts, Udyam, EPFO/ESIC and Company Stationery within 15–30 days of receiving the fresh COI."
    ],
    faqs: [
      {
        question: "Does changing the company name change the CIN or PAN?",
        answer:
          "No. Your CIN and PAN number remain identical; you simply update the name printed on the PAN card, GST certificate and bank accounts using the fresh Certificate of Incorporation."
      },
      {
        question: "How long does a reserved RUN name stay valid for an existing company?",
        answer:
          "For an existing company changing its name, a RUN approval remains valid for 60 days, within which MGT-14 and INC-24 must be filed."
      },
      {
        question: "Do existing customer/vendor contracts need to be re-signed after a company name change?",
        answer:
          "No. Because the legal entity (CIN) remains unchanged, all existing contracts, rights and obligations continue automatically; simply send a formal intimation attaching the fresh COI."
      }
    ]
  },
  {
    slug: "registered-office",
    title: "Registered Office Change (INC-22)",
    categorySlug: "mca-services",
    tagline:
      "Update your company's registered office address on MCA — within the same city, across ROC jurisdictions or across states.",
    overview:
      "Every company must maintain an active, verifiable registered office address on MCA records. Depending on whether you are shifting within the same local limits (INC-22), outside local limits within the same ROC (MGT-14 + INC-22), or to another state/ROC (Regional Director approval via INC-23), we manage the complete statutory sequence.",
    overviewParagraphs: [
      "Under Section 12 of the Companies Act, 2013, every company must maintain a physical, verifiable Registered Office capable of receiving official MCA, Income Tax and court notices. Leaving an old vacated office on MCA master data risks physical verification failure and suo-motu strike-off proceedings under Section 12(9).",
      "The exact MCA procedure depends on the distance and jurisdiction of the move — ranging from a quick Board Resolution + Form INC-22 (same city) to an EGM Special Resolution (outside city limits) or a full Regional Director approval via Form INC-23 (shifting from one State to another, e.g., Delhi to Gurugram/Haryana)."
    ],
    authority: "Ministry of Corporate Affairs (MCA / Regional Director)",
    timeline: "5–10 working days (same city/ROC); 45–90 days (inter-state RD shift)",
    benefits: [
      "Keeps MCA master data current so official notices never go to a vacated address",
      "Correctly executes all 4 shift scenarios (same city, different city/same ROC, different ROC, inter-state)",
      "Vets utility bills, lease deeds and owner NOCs to prevent MCA resubmission remarks",
      "Coordinates follow-up GST address amendment (or fresh state GSTIN for inter-state moves)"
    ],
    eligibility: [
      "Any Private Limited Company, OPC or LLP shifting its registered office address"
    ],
    documents: [
      "Latest utility bill (electricity / water / gas / telephone, not older than 2 months) of the new premises",
      "Rent agreement / lease deed or property ownership deed",
      "Signed No Objection Certificate (NOC) from the property owner",
      "Board Resolution / EGM Special Resolution (depending on shift type) and active Director DSC",
      "For Inter-State Shift: List of creditors/debentures, newspaper advertisements (INC-26) and altered MOA"
    ],
    process: [
      {
        step: "Jurisdiction & Route Classification",
        detail: "Identify whether the move is within the same city, outside city within same ROC, different ROC or inter-state."
      },
      {
        step: "Resolutions & RD Approvals (if Inter-State)",
        detail: "Draft Board/EGM resolutions; for inter-state moves, publish INC-26 newspaper notices, obtain creditor NOCs and file Form INC-23 with the Regional Director."
      },
      {
        step: "Form INC-22 Filing (Within 30 Days)",
        detail: "File Form INC-22 (and MGT-14 / INC-28 where applicable) on MCA V3 with premises proofs."
      },
      {
        step: "Master Data & Downstream Updates",
        detail: "Confirm updated address on MCA master data and guide GST, bank and stationery updates."
      }
    ],
    customSections: [
      {
        heading: "4 Types of Registered Office Shifts & Required MCA Forms",
        bullets: [
          { label: "1. Within Same City / Town / Village", text: "Simplest route — Board Resolution + Form INC-22 within 30 days." },
          { label: "2. Outside City Limits, Within Same ROC & Same State", text: "Board Resolution + EGM Special Resolution + Form MGT-14 + Form INC-22." },
          { label: "3. Same State, Different ROC (e.g., Mumbai to Pune)", text: "Special Resolution + MGT-14 + Regional Director approval (Form INC-23) + Form INC-28 + Form INC-22." },
          { label: "4. One State to Another State (e.g., Delhi to Haryana)", text: "MOA alteration via Special Resolution + MGT-14 + Newspaper Ad (INC-26) + Creditor NOCs + RD Approval (INC-23) + INC-28 + INC-22 (issues fresh CIN)." }
        ]
      }
    ],
    postCompliance: [
      "Update Name Board & Stationery: Display new address and CIN outside the new office and update invoices, website, GSTIN and bank records."
    ],
    faqs: [
      {
        question: "Within how many days must INC-22 be filed after shifting the registered office?",
        answer:
          "Form INC-22 must be filed with the ROC within 30 days of the effective date of change of registered office."
      },
      {
        question: "Does shifting from Delhi to Gurugram (Haryana) count as an inter-state shift even though both are in NCR?",
        answer:
          "Yes — Delhi and Haryana are two separate States/UTs with different state codes (though both fall under ROC Delhi & Haryana), so moving between Delhi and Gurugram requires MOA alteration and Regional Director approval via Form INC-23, resulting in a fresh CIN."
      },
      {
        question: "Can a company shift its registered office to a director's residential home?",
        answer:
          "Yes, provided a recent utility bill (within 2 months) and a signed NOC from the property owner are attached in Form INC-22."
      }
    ]
  },
  {
    slug: "dir-3-kyc",
    title: "DIN eKYC Filing (DIR-3 KYC / Web)",
    categorySlug: "mca-services",
    tagline:
      "Mandatory annual Director Identification Number KYC verification on MCA before 30th September to keep your DIN active.",
    overview:
      "Every individual holding a Director Identification Number (DIN) or Designated Partner Identification Number (DPIN) allotted on or before 31st March of a financial year must complete annual KYC on the MCA portal by 30th September — using Form DIR-3 KYC (first time or when updating mobile/email/address) or DIR-3 KYC Web (when details are unchanged).",
    overviewParagraphs: [
      "Under Rule 12A of the Companies (Appointment and Qualification of Directors) Rules, every individual who holds a Director Identification Number (DIN) or LLP Designated Partner Identification Number (DPIN) allotted on or before 31st March of a financial year MUST complete annual KYC verification on the MCA portal on or before 30th September.",
      "Missing the 30th September deadline has immediate consequences: MCA automatically marks your DIN as 'Deactivated due to non-filing of DIR-3 KYC' on 1st October, blocking you from signing any company/LLP form, and imposes a flat ₹5,000 statutory late fee to reactivate it."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "1–2 working days (statutory due date: 30th September annually)",
    benefits: [
      "Keeps your DIN / DPIN status permanently 'Approved' across all companies and LLPs",
      "Avoids the flat ₹5,000 MCA late fee charged from 1st October onwards",
      "Fast OTP validation for DIR-3 KYC Web and CA digital certification for full e-Form filings"
    ],
    eligibility: [
      "Every individual holding an allotted DIN or DPIN (including disqualified directors and individuals who have resigned from all companies)"
    ],
    documents: [
      "DIN / DPIN number, PAN card and Aadhaar card (or apostilled Passport for foreign nationals)",
      "Director's own unique personal mobile number and personal email ID (cannot be shared with another director)",
      "Latest residential address proof (bank statement / utility bill — required for full e-Form DIR-3 KYC)",
      "Active Class-3 DSC of the director (required for full e-Form DIR-3 KYC)"
    ],
    process: [
      {
        step: "Web vs Full e-Form Check",
        detail: "Verify prior KYC history to confirm whether quick DIR-3 KYC Web or full e-Form DIR-3 KYC applies."
      },
      {
        step: "Dual OTP & KYC Verification",
        detail: "Verify director's personal email and mobile number via MCA OTPs and validate PAN/Aadhaar match."
      },
      {
        step: "MCA Portal Submission & SRN",
        detail: "Submit on MCA V3 (with Practising CA certification for full e-Form) and deliver the zero-fee SRN receipt."
      }
    ],
    customSections: [
      {
        heading: "DIR-3 KYC e-Form vs DIR-3 KYC Web — Which One Applies?",
        bullets: [
          { label: "DIR-3 KYC Web (Quick OTP Service)", text: "Applies if you ALREADY filed full DIR-3 KYC in an earlier year AND there is NO change in your mobile number, email ID or residential address." },
          { label: "Full e-Form DIR-3 KYC (DSC + CA Certification)", text: "Mandatory if you are filing DIN KYC for the FIRST TIME, OR if you need to update your mobile number, email address or residential address." }
        ]
      }
    ],
    postCompliance: [
      "Annual Reminder: Repeat DIR-3 KYC every year between April and 30th September for as long as you hold a DIN."
    ],
    faqs: [
      {
        question: "Do I need to file DIR-3 KYC even if I resigned from all companies?",
        answer:
          "Yes. Annual DIR-3 KYC is tied to holding an allotted DIN — not to holding an active directorship — unless the DIN itself has been formally surrendered via Form DIR-5."
      },
      {
        question: "Can two directors (e.g., husband and wife) use the same mobile number or email ID for DIR-3 KYC?",
        answer:
          "No. MCA strictly mandates a unique personal mobile number and unique personal email ID for every DIN holder."
      },
      {
        question: "Do foreign national directors of Indian subsidiaries also have to file DIR-3 KYC?",
        answer:
          "Yes. Foreign directors holding an Indian DIN must complete DIR-3 KYC annually (using their foreign mobile/email and apostilled passport/address proof for first-time or update filings)."
      }
    ]
  },
  {
    slug: "din-reactivation",
    title: "DIN Reactivation",
    categorySlug: "mca-services",
    tagline:
      "Reactivate a DIN marked 'Deactivated due to non-filing of DIR-3 KYC' cleanly on the MCA V3 portal.",
    overview:
      "If you missed the annual 30th September DIR-3 KYC deadline, the MCA marks your DIN as 'Deactivated due to non-filing of DIR-3 KYC', preventing you from signing any ROC filings or becoming a director in a new company. Filing Form DIR-3 KYC with the applicable MCA reactivation fee restores your DIN to Active status.",
    overviewParagraphs: [
      "When a Director or LLP Designated Partner misses the 30th September DIR-3 KYC deadline, the MCA system automatically switches the DIN status to 'Deactivated due to non-filing of DIR-3 KYC'. While deactivated, you cannot digitally sign AOC-4, MGT-7, Form 8, Form 11 or DIR-12, nor can you be appointed as a director in any new company.",
      "Reactivation is straightforward once diagnosed: you file the overdue DIR-3 KYC (or DIR-3 KYC Web if no details changed) on MCA V3 along with the one-time statutory ₹5,000 MCA late fee, after which the DIN automatically returns to 'Approved' status — typically within 24–48 hours."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "2–4 working days",
    benefits: [
      "Restores DIN to 'Approved' status rapidly so blocked company/LLP annual filings can resume",
      "Updates outdated mobile numbers, email IDs or residential addresses in the same filing",
      "Properly distinguishes KYC deactivation (₹5,000 fix) from Section 164(2) disqualification"
    ],
    eligibility: [
      "Directors or Designated Partners whose DIN/DPIN status shows 'Deactivated due to non-filing of DIR-3 KYC' on MCA"
    ],
    documents: [
      "Deactivated DIN / DPIN number, PAN card and Aadhaar card (or apostilled Passport for foreign nationals)",
      "Latest residential address proof (utility bill / bank statement within 2 months)",
      "Unique personal email ID and mobile number for MCA OTP verification",
      "Valid Class-3 DSC of the director (if filing full e-Form DIR-3 KYC)"
    ],
    process: [
      {
        step: "MCA DIN Status Diagnosis",
        detail: "Check MCA master data to confirm deactivation is due to pending KYC (and not Section 164 disqualification)."
      },
      {
        step: "KYC Preparation & Dual OTP Verification",
        detail: "Prepare DIR-3 KYC / Web form and validate personal mobile and email OTPs."
      },
      {
        step: "MCA Filing & Statutory Fee Challan",
        detail: "Submit on MCA V3 with Practising CA certification (where required) and statutory ₹5,000 MCA late fee."
      },
      {
        step: "Active DIN Confirmation",
        detail: "Verify 'Approved' status on MCA Enquiry DIN Status and deliver the SRN acknowledgement."
      }
    ],
    keyConsiderations: [
      {
        title: "Deactivated DIN vs Disqualified DIN (Section 164)",
        detail: "A DIN deactivated solely for missing DIR-3 KYC is fixed in 2 days by filing DIR-3 KYC with ₹5,000 MCA fee. By contrast, a DIN disqualified under Section 164(2) (due to 3 years of non-filing by a company) lasts 5 years and cannot be lifted merely by DIR-3 KYC."
      }
    ],
    postCompliance: [
      "File On Time Next Year: Complete DIR-3 KYC Web before 30th September each subsequent year at zero MCA late fee."
    ],
    faqs: [
      {
        question: "How quickly does a deactivated DIN become active after filing DIR-3 KYC?",
        answer:
          "Once DIR-3 KYC is submitted and the ₹5,000 MCA statutory fee is paid, reactivation is generally processed automatically within 24 to 48 hours."
      },
      {
        question: "If I missed DIR-3 KYC for 3 consecutive years, do I have to pay ₹5,000 three times?",
        answer:
          "No. Under MCA rules, the ₹5,000 reactivation fee is a one-time statutory late fee paid once while filing the current DIR-3 KYC to reactivate the DIN."
      },
      {
        question: "Can I surrender my DIN permanently if I never plan to be a director again?",
        answer:
          "Yes — provided the DIN was NEVER used to sign any document or appoint you as a director in any company/LLP, it can be surrendered via Form DIR-5. Otherwise, annual DIR-3 KYC must be maintained."
      }
    ]
  },
  {
    slug: "appointment-of-director",
    title: "Director Change / Appointment (DIR-12)",
    categorySlug: "mca-services",
    tagline:
      "Appoint a new Director or change director designation smoothly with DIN allotment, DIR-2 consent and Form DIR-12 filing.",
    overview:
      "Adding an Additional Director, Regularising a Director at an AGM, or changing designation (such as appointing a Managing Director or Whole-time Director) requires passing proper Board/Shareholder resolutions, obtaining DIR-2 consent and DIR-8 non-disqualification declaration, and filing Form DIR-12 with the ROC within 30 days.",
    overviewParagraphs: [
      "Appointing a new Director — whether adding an Additional Director by the Board under Section 161(1), appointing a regular Director at an EGM/AGM under Section 152, or elevating a Director to Managing Director / Whole-time Director — requires strict statutory documentation and electronic filing of Form DIR-12 on MCA V3 within 30 days of the resolution.",
      "Before filing DIR-12, the incoming director must hold an active, KYC-compliant DIN (if they don't have one, we first apply for DIN via Form DIR-3 supported by a Board Resolution), sign Form DIR-2 (consent to act), Form DIR-8 (non-disqualification declaration) and Form MBP-1 (disclosure of interest in other entities)."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "3–7 working days (plus 2–3 days if new DIN via DIR-3 is needed)",
    benefits: [
      "Complete drafting of Board/EGM Resolutions, DIR-2 consent, DIR-8 declaration, MBP-1 and Appointment Letter",
      "Seamless DIN application (Form DIR-3) if the incoming director does not yet hold a DIN",
      "Timely Form DIR-12 filing within 30 days preventing progressive MCA late fees",
      "Properly updates the statutory Register of Directors & KMP and handles Additional-to-Regular director conversion"
    ],
    eligibility: [
      "Any Private Limited Company, OPC or Section 8 Company appointing a new director or changing director designation",
      "Incoming director must be a natural person (18+ years), hold an active DIN and not be disqualified under Section 164"
    ],
    documents: [
      "PAN, Aadhaar / Passport and recent residential address proof of the incoming director",
      "Existing active DIN (or KYC + Class-3 DSC to apply for a new DIN via DIR-3)",
      "Signed Form DIR-2 (consent), Form DIR-8 (non-disqualification) and Form MBP-1",
      "Board Resolution / Shareholder Resolution and active Class-3 DSC of an existing director"
    ],
    process: [
      {
        step: "DIN & Section 164 Eligibility Verification",
        detail: "Verify incoming director's DIN status (or file Form DIR-3 to allot a new DIN)."
      },
      {
        step: "Consent & Resolution Drafting",
        detail: "Prepare DIR-2, DIR-8, MBP-1, Board/EGM Notice, Resolution and Appointment Letter."
      },
      {
        step: "Form DIR-12 Filing (Within 30 Days)",
        detail: "Upload Form DIR-12 on MCA V3 with certified resolutions and consent attachments."
      },
      {
        step: "MCA Signatory List Verification",
        detail: "Confirm the newly appointed director reflects on MCA master data and advise on GST/bank signatory updates."
      }
    ],
    keyConsiderations: [
      {
        title: "Additional Director Must Be Regularised at the Next AGM",
        detail: "An Additional Director appointed by the Board holds office ONLY until the next Annual General Meeting — remember to pass an Ordinary Resolution at that AGM and file Form DIR-12 for 'Change in Designation' to regular Director."
      },
      {
        title: "Security Clearance for Nationals of Land-Bordering Countries",
        detail: "Under Companies (Appointment and Qualification of Directors) Rules, nationals of countries sharing a land border with India require prior Ministry of Home Affairs (MHA) security clearance before DIN/appointment."
      }
    ],
    postCompliance: [
      "Update Statutory Registers & GST/Bank: Record the appointment in the Register of Directors & KMP and update GST (Core Amendment) and bank mandates if they will sign cheques."
    ],
    faqs: [
      {
        question: "Can a person without a DIN be appointed as a director?",
        answer:
          "A DIN is mandatory before appointment. For an existing company, we first apply for a DIN via Form DIR-3 (backed by a Board Resolution) and then file Form DIR-12."
      },
      {
        question: "Can a foreign national or NRI be appointed as a director in an Indian Private Limited Company?",
        answer:
          "Yes, provided at least one director on the board remains an Indian resident (182+ days in India) and the foreign director's KYC documents are properly notarised and apostilled/consularised."
      },
      {
        question: "What is the maximum number of companies a person can be a director in?",
        answer:
          "Under Section 165 of the Companies Act, an individual can hold directorships in up to 20 companies at a time (of which at most 10 can be Public Companies)."
      }
    ]
  },
  {
    slug: "resignation-of-director",
    title: "Remove / Resign Director (DIR-12 & DIR-11)",
    categorySlug: "mca-services",
    tagline:
      "Execute compliant director resignation or removal with Board/EGM documentation and MCA Form DIR-12 / DIR-11 filings.",
    overview:
      "When a director resigns from a company or is removed by shareholders under Section 169, the company must record the resignation/removal properly and file Form DIR-12 with the ROC within 30 days. The resigning director may also file Form DIR-11 to place the resignation directly on MCA record.",
    overviewParagraphs: [
      "Whether a director steps down voluntarily under Section 168 or is removed by shareholders through an Ordinary Resolution under Section 169, MCA records must be updated cleanly within 30 days via Form DIR-12. Leaving a former director listed as an active signatory on MCA master data exposes them to ongoing statutory notices and personal liability for post-resignation defaults.",
      "Resignation takes effect from the date the notice is received by the company (or a later date specified in the resignation letter), while shareholder removal under Section 169 requires strict adherence to Special Notice (14 days) and the outgoing director's statutory right to be heard before voting."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "3–7 working days (resignation); 20–30 working days (Section 169 removal)",
    benefits: [
      "Cleanly removes the outgoing director from MCA master data and statutory signatory records",
      "Verifies minimum director count (2 for Private Limited, 1 for OPC) and resident-director compliance before filing",
      "Handles both company-side Form DIR-12 and optional director-side Form DIR-11",
      "Protects outgoing directors from liability for company actions occurring after resignation"
    ],
    eligibility: [
      "Any company recording a voluntary director resignation or executing shareholder removal under Section 169",
      "Note: A Private Limited Company must retain at least 2 directors (including 1 Indian resident) — if only 2 exist, appoint a replacement director simultaneously"
    ],
    documents: [
      "Signed Resignation Letter specifying effective date (or Special Notice & EGM minutes for Section 169 removal)",
      "Proof of dispatch/receipt of resignation and Board Resolution taking note of resignation",
      "Active Class-3 DSC of a continuing director (for DIR-12) and resigning director (if filing DIR-11)"
    ],
    process: [
      {
        step: "Minimum Board Composition Check",
        detail: "Confirm statutory minimum director count and resident-director requirement remain satisfied (or pair with a simultaneous appointment)."
      },
      {
        step: "Resignation / Section 169 Documentation",
        detail: "Draft Resignation Letter, Board Resolution (or Section 169 Special Notice, representation notice & EGM Ordinary Resolution)."
      },
      {
        step: "Form DIR-12 (and Optional DIR-11) Filing",
        detail: "Submit Form DIR-12 on MCA V3 within 30 days of resignation/removal."
      },
      {
        step: "Master Data & Bank/GST Signatory Update",
        detail: "Verify removal on MCA master data and guide removal from bank mandates and GST records."
      }
    ],
    keyConsiderations: [
      {
        title: "Resignation Does NOT Wipe Past Liability",
        detail: "Under Section 168(2), a resigning director remains accountable for offences or statutory defaults that occurred DURING their tenure, but is shielded from liabilities arising AFTER the effective date of resignation."
      },
      {
        title: "When Should the Outgoing Director File Form DIR-11?",
        detail: "While Form DIR-11 is optional once the company files DIR-12, if there is a founder dispute or the company refuses to file DIR-12, the resigning director should proactively file Form DIR-11 within 30 days to put their resignation officially on MCA record."
      }
    ],
    postCompliance: [
      "Continue Annual DIR-3 KYC: Even after resigning from all companies, the former director must continue filing annual DIR-3 KYC by 30th September each year."
    ],
    faqs: [
      {
        question: "Is filing Form DIR-11 mandatory for a resigning director?",
        answer:
          "No — DIR-11 is optional once the company files DIR-12 within 30 days. However, it is a valuable safeguard if the company delays or refuses to file DIR-12 during a dispute."
      },
      {
        question: "Can a director resign if there are only 2 directors in a Private Limited Company?",
        answer:
          "Yes, a director can resign, but the company cannot function with fewer than 2 directors — another director should be appointed before or simultaneously with the resignation to keep the board valid."
      },
      {
        question: "Does a resigning director automatically lose their shareholding in the company?",
        answer:
          "No. Directorship (management) and shareholding (ownership) are completely separate — resigning as a director does NOT transfer or extinguish your equity shares unless a separate Share Transfer (Form SH-4) is executed."
      }
    ]
  },
  {
    slug: "adt-1-filing",
    title: "ADT-1 Filing (Auditor Appointment)",
    categorySlug: "mca-services",
    tagline:
      "Notify the Registrar of Companies of your Statutory Auditor's appointment in Form ADT-1 within 15 days of the AGM.",
    overview:
      "Under Section 139 of the Companies Act, 2013, every company must appoint a Practising Chartered Accountant as its Statutory Auditor and intimate the Registrar of Companies by filing Form ADT-1 within 15 days of the meeting in which the auditor is appointed (first auditor or 5-year AGM appointment).",
    overviewParagraphs: [
      "Under Section 139(1) of the Companies Act, 2013, every newly incorporated company must appoint its First Statutory Auditor (an ICAI Practising Chartered Accountant or CA firm) within 30 days of incorporation to hold office until the conclusion of the first Annual General Meeting (AGM). Thereafter, at the first AGM (and every 5th AGM), shareholders appoint a Statutory Auditor for a 5-year term.",
      "Filing Form ADT-1 with the ROC within 15 days of the AGM (and best practice for the first auditor as well) formally places the auditor's ICAI Firm Registration Number (FRN) and tenure on MCA records — a mandatory prerequisite for filing annual financial statements in Form AOC-4."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "1–3 working days (due within 15 days of AGM / appointment meeting)",
    benefits: [
      "Ensures clean compliance with Section 139(1) within the strict 15-day statutory window",
      "Includes drafting of Board/AGM Resolution, Auditor Written Consent and Section 141 Eligibility Certificate",
      "Prevents progressive MCA late fees and ensures smooth AOC-4 annual filing"
    ],
    eligibility: [
      "All newly incorporated companies and existing Private Limited, OPC and Section 8 Companies appointing or re-appointing a Statutory Auditor"
    ],
    documents: [
      "Statutory Auditor's Written Consent and Eligibility Certificate under Section 139 & Section 141",
      "Certified copy of Board Resolution (first auditor) or AGM Ordinary Resolution (5-year appointment)",
      "Formal Appointment Intimation Letter issued by the company to the auditor",
      "Auditor's ICAI Membership/Firm Registration Number (FRN), PAN and office address + active Director DSC"
    ],
    process: [
      {
        step: "Auditor Consent & Section 141 Verification",
        detail: "Obtain written consent and non-disqualification / ceiling-limit certificate from the Practising CA."
      },
      {
        step: "Board / AGM Resolution & Intimation Letter",
        detail: "Pass the appointment resolution and issue the formal appointment letter to the auditor."
      },
      {
        step: "Form ADT-1 Filing (Within 15 Days)",
        detail: "Submit Form ADT-1 on MCA V3 within 15 days of the meeting and deliver the approved SRN receipt."
      }
    ],
    keyConsiderations: [
      {
        title: "No Annual ADT-1 Needed During the 5-Year Term",
        detail: "Once a Statutory Auditor is appointed for a 5-year term at an AGM and Form ADT-1 is filed, you do NOT need to ratify or re-file ADT-1 every year until the 5-year term concludes (unless the auditor resigns via Form ADT-3)."
      }
    ],
    postCompliance: [
      "Casual Vacancy (Resignation): If an auditor resigns mid-term, the auditor files Form ADT-3 within 30 days and the company must appoint a new auditor (via Board + EGM within 3 months) and file a fresh ADT-1."
    ],
    faqs: [
      {
        question: "How long is a Statutory Auditor appointed for at an AGM?",
        answer:
          "At the first AGM (and every 5th AGM thereafter), a Statutory Auditor is appointed for a full 5-year term — from the conclusion of that AGM until the conclusion of the 6th AGM."
      },
      {
        question: "Is Form ADT-1 required for a One Person Company (OPC)?",
        answer:
          "Yes. Every OPC must appoint a Statutory Auditor and file Form ADT-1 with the ROC."
      },
      {
        question: "What if Form ADT-1 is filed after the 15-day due date?",
        answer:
          "Delayed ADT-1 attracts slab-based MCA additional fees ranging from 2x to 12x of the normal filing fee depending on the length of delay."
      }
    ]
  },
  {
    slug: "dpt-3-filing",
    title: "DPT-3 Filing (Return of Deposits)",
    categorySlug: "mca-services",
    tagline:
      "Annual MCA Form DPT-3 filing by 30th June reporting outstanding loans, advances and money not considered as deposits.",
    overview:
      "Every company (other than a Government company) that has any outstanding receipt of money or loan — including bank loans, director loans, inter-corporate borrowings, security deposits or customer advances — as of 31st March must file Form DPT-3 with the ROC on or before 30th June every year.",
    overviewParagraphs: [
      "Under Rule 16 and Rule 16A of the Companies (Acceptance of Deposits) Rules, 2014, every Private Limited Company, OPC and Public Limited Company (other than Government companies) that has ANY outstanding loan, borrowing or advance as on 31st March — even completely exempted borrowings like bank term loans, CC/OD facilities, director unsecured loans, inter-corporate deposits (ICDs) or customer advances — MUST file Form DPT-3 on MCA on or before 30th June every year.",
      "Proper classification under Rule 2(1)(c) is vital because misclassifying a loan from a director's relative or an overdue customer advance (exceeding 365 days without supply) can inadvertently turn an exempted receipt into an illegal 'Deposit' attracting harsh Section 73/76 penalties."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "3–5 working days (statutory due date: 30th June annually)",
    benefits: [
      "Accurate Rule 2(1)(c) classification separating exempted borrowings from regulated deposits",
      "Flags overdue customer advances (> 365 days) or non-exempt loans early before MCA scrutiny",
      "Reconciled directly with your 31st March Trial Balance / Audited Financial Statements",
      "Prevents Section 73/76A heavy penalties on the company and every officer in default"
    ],
    eligibility: [
      "All Private Limited Companies, OPCs and Public Limited Companies having any outstanding loan, borrowing, security deposit or customer advance as on 31st March"
    ],
    documents: [
      "Trial Balance / Audited or Provisional Balance Sheet as on 31st March (plus previous year audited financials for net-worth calculation)",
      "Itemised schedule of bank loans, NBFC loans, director loans (with director declaration of own funds), ICDs, security deposits and customer advances (with ageing)",
      "Statutory Auditor's Certificate (mandatory when reporting actual deposits or combined return)",
      "Active Class-3 DSC of an authorised Director"
    ],
    process: [
      {
        step: "Balance-Sheet Credit Balance Audit",
        detail: "Scrutinise every loan, borrowing, deposit and customer advance as on 31st March under Rule 2(1)(c)."
      },
      {
        step: "Net Worth & DPT-3 Computation",
        detail: "Compute statutory net worth and classify exact exempted-receipt categories in Form DPT-3."
      },
      {
        step: "MCA V3 Filing Before 30th June",
        detail: "Submit Form DPT-3 on MCA V3 (with Auditor's Certificate where applicable) and deliver SRN acknowledgement."
      }
    ],
    customSections: [
      {
        heading: "Common Exempted Receipts That STILL Must Be Reported in Form DPT-3",
        bullets: [
          { label: "Bank & Financial Institution Loans", text: "Term loans, vehicle loans, working-capital CC/OD limits and NBFC borrowings." },
          { label: "Unsecured Loans From Directors (or Relatives in Private Ltd)", text: "Must be backed by a written declaration confirming the funds were NOT borrowed by the director from others." },
          { label: "Inter-Corporate Deposits (ICDs)", text: "Loans received from another body corporate." },
          { label: "Customer Advances & Security Deposits", text: "Advances for supply of goods/services (note: advances remaining unadjusted beyond 365 days risk becoming 'deposits'!)." },
          { label: "Share Application Money Pending Allotment", text: "Any share application money not yet allotted as on 31st March." }
        ]
      }
    ],
    postCompliance: [
      "Director Loan Declaration: Always collect and file in company records the director's Rule 2(1)(c)(viii) written declaration whenever a director lends money to the company."
    ],
    faqs: [
      {
        question: "Do we need to file DPT-3 if the company only has a loan from its own directors or a bank?",
        answer:
          "Yes. Even exempted borrowings such as bank loans and director loans must be reported annually in Form DPT-3 under 'Particulars of transactions by a company not considered as deposit'."
      },
      {
        question: "Do we need to file a NIL DPT-3 if the company has zero loans and zero customer advances as on 31st March?",
        answer:
          "If there is truly ZERO outstanding loan, borrowing, security deposit or customer advance on the Balance Sheet as on 31st March, DPT-3 is not mandatory."
      },
      {
        question: "Is an Auditor's Certificate mandatory for every Form DPT-3 filing?",
        answer:
          "No. An Auditor's Certificate is mandatory only if the company is reporting actual 'Deposits' (or a combined return). If reporting solely 'Particulars of transactions not considered as deposit' (Radio button 4), no Auditor's Certificate is required."
      }
    ]
  },
  {
    slug: "llp-form-11",
    title: "LLP Form 11 Filing (Annual Return)",
    categorySlug: "mca-services",
    tagline:
      "Mandatory annual summary of partners and capital contributions for every LLP — due on or before 30th May each year.",
    overview:
      "Form 11 is the Annual Return of a Limited Liability Partnership, required to be filed with the Registrar of Companies within 60 days from the close of the financial year (i.e. by 30th May). It reports partner details, total capital contribution and any changes in management during the year.",
    overviewParagraphs: [
      "Under Section 35 of the Limited Liability Partnership Act, 2008, every LLP registered in India must file its Annual Return in Form 11 on the MCA V3 portal within 60 days from the end of every financial year — i.e., on or before 30th May — regardless of whether the LLP conducted business, earned zero revenue, or finalised its financial accounts yet.",
      "Because Form 11 reports partner details and capital contributions (not Profit & Loss figures), there is no reason to delay it. Missing 30th May triggers an uncapped ₹100 per day statutory late fee, and Form 11 cannot be revised once submitted."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "2–4 working days (statutory due date: 30th May annually)",
    benefits: [
      "Prevents uncapped ₹100/day MCA late filing penalties",
      "Fast, clean filing — does not wait for year-end financial audit completion",
      "Keeps LLP partner, DPIN and contribution master data verified for banks and tenders"
    ],
    eligibility: [
      "Every LLP registered on or before 30th September of the financial year (LLPs incorporated on/after 1st October may opt for an extended first financial year)"
    ],
    documents: [
      "LLPIN and latest executed LLP Agreement (Form 3)",
      "Partner-wise agreed obligation of contribution and actual received contribution as on 31st March",
      "Details of any partner admission/cessation or penalties compounded during the year",
      "Active Class-3 DSC of a Designated Partner"
    ],
    process: [
      {
        step: "Partner & Contribution Cross-Check",
        detail: "Verify every partner's DPIN/KYC status, contribution figures and other directorships/partnerships against MCA records."
      },
      {
        step: "Form 11 Preparation & PCS Certification (if applicable)",
        detail: "Prepare Form 11 on MCA V3 (with Practising Company Secretary certification if total contribution > ₹50L or turnover > ₹5 Cr)."
      },
      {
        step: "MCA V3 Filing Before 30th May",
        detail: "Submit Form 11 using Designated Partner DSC and deliver the approved SRN receipt."
      }
    ],
    keyConsiderations: [
      {
        title: "No Revision After Filing",
        detail: "Form 11 cannot be revised once submitted on MCA — contribution received figures must match your actual bank records and upcoming Form 8."
      },
      {
        title: "When Is PCS Certification Required?",
        detail: "If the LLP's total partner contribution exceeds ₹50 lakh OR annual turnover exceeds ₹5 crore, Form 11 must additionally be certified by a Practising Company Secretary."
      }
    ],
    postCompliance: [
      "Next Deadlines: Complete Designated Partner DIR-3 KYC by 30th September, LLP Form 8 by 30th October and ITR-5 by 31st July / 31st October."
    ],
    faqs: [
      {
        question: "Do I need audited accounts ready before filing LLP Form 11?",
        answer:
          "No. Form 11 only reports partner particulars and capital contributions; financial statements are filed later in Form 8 by 30th October."
      },
      {
        question: "Can Form 11 be filed if a Designated Partner's DIN/DPIN is deactivated?",
        answer:
          "No. The signing Designated Partner must hold an active, KYC-compliant DPIN and valid Class-3 DSC."
      }
    ]
  },
  {
    slug: "dormant-company",
    title: "Dormant Company Status Filing (MSC-1)",
    categorySlug: "mca-services",
    tagline:
      "Pause annual compliance costs for an inactive company holding IP or assets by obtaining Dormant status under Section 455.",
    overview:
      "If your company was formed for a future project or to hold an asset/intellectual property and has had no significant accounting transactions, you can apply for 'Dormant Company' status via Form MSC-1. A dormant company retains its legal existence and name with minimal annual compliance (only Form MSC-3) instead of full ROC filings.",
    overviewParagraphs: [
      "Under Section 455 of the Companies Act, 2013, if a company was incorporated for a future project or solely to hold an asset/intellectual property (such as land, a brand trademark or software IP) and has had no 'significant accounting transactions' during the last two financial years, it does not have to be shut down or bear heavy full-company compliance costs.",
      "Applying for 'Dormant' status in Form MSC-1 legally pauses active status — protecting your company name, CIN and held assets while cutting annual ROC obligations down to a single simplified Form MSC-3 and just 2 board meetings per year. Whenever you are ready to launch operations again, Form MSC-4 restores 'Active' status cleanly."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "15–25 working days",
    benefits: [
      "Preserves company name, CIN, real estate and intellectual property while commercial operations are paused",
      "Eliminates full annual AOC-4 / MGT-7 compliance overhead — replaced by a simple annual Form MSC-3",
      "Prevents ROC from initiating involuntary strike-off for inactivity",
      "Easily reactivated anytime within 5 years via Form MSC-4 when business resumes"
    ],
    eligibility: [
      "Inactive company with no 'significant accounting transactions' in the last 2 financial years, OR formed specifically for a future project / holding an asset or IP",
      "No pending inspection/inquiry/prosecution, no unpaid public deposits/loans, no unpaid statutory dues or employee dues, and no overdue ROC filings"
    ],
    documents: [
      "Special Resolution (filed via Form MGT-14) or written consent of at least 3/4th shareholders in value",
      "Statement of Affairs duly certified by a Practising Chartered Accountant / Statutory Auditor",
      "Latest audited financial statements and annual returns (all past ROC filings must be up to date)",
      "Director declarations (no disputes, no unpaid statutory dues, no public deposits) and active Director DSC"
    ],
    process: [
      {
        step: "Eligibility & Pending Dues Audit",
        detail: "Verify zero disqualifying liabilities, no pending ROC defaults and no significant accounting transactions."
      },
      {
        step: "Shareholder Approval & CA Statement of Affairs",
        detail: "Pass Special Resolution (file MGT-14) and prepare CA-certified Statement of Affairs."
      },
      {
        step: "Form MSC-1 Submission",
        detail: "File Form MSC-1 on MCA with all mandatory declarations and resolutions."
      },
      {
        step: "Certificate of Dormant Status (MSC-2)",
        detail: "Receive Form MSC-2 granting Dormant status on MCA master data."
      }
    ],
    keyConsiderations: [
      {
        title: "What Counts as a 'Significant Accounting Transaction'?",
        detail: "Any transaction OTHER THAN (a) MCA filing fee payments, (b) statutory compliance payments, (c) share allotment to fulfil statutory requirements, and (d) payments for maintaining office & records."
      },
      {
        title: "5-Year Maximum Dormant Limit",
        detail: "A company cannot remain Dormant for more than 5 consecutive financial years — before 5 years expire, it must either apply for reactivation (Form MSC-4) or strike-off (Form STK-2)."
      }
    ],
    postCompliance: [
      "Annual Form MSC-3: File the simplified Return of Dormant Company (audited by a CA) within 30 days from the end of each financial year (by 30th April).",
      "Board Meetings: Hold at least 1 board meeting in each half of the calendar year (minimum 90-day gap) and maintain DIR-3 KYC."
    ],
    faqs: [
      {
        question: "What annual filing is required after a company becomes Dormant?",
        answer:
          "A dormant company only needs to file a simplified Return of Dormant Company in Form MSC-3 within 30 days of financial year close (by 30th April), along with ITR-6 and DIR-3 KYC."
      },
      {
        question: "Dormant Status (MSC-1) vs Strike-Off (STK-2) — Which should I choose?",
        answer:
          "Choose Dormant Status (MSC-1) if the company holds land/IP or you plan to revive the brand within 5 years. Choose Strike-Off (STK-2) if you have no assets and want to permanently end all compliance forever."
      }
    ]
  },
  {
    slug: "memorandum-of-association-amendment",
    title: "MOA Amendment",
    categorySlug: "mca-services",
    tagline:
      "Alter your company's Memorandum of Association — Object Clause, Name, Registered Office State or Capital Clause.",
    overview:
      "Your Memorandum of Association (MOA) defines your company's legal charter and permitted business activities. Whenever you expand into a new line of business, increase authorised capital, rename the company or shift states, the MOA must be formally amended via a Board and Shareholder Resolution and filed with the ROC.",
    overviewParagraphs: [
      "The Memorandum of Association (MOA) is the supreme charter document of every company, defining five core clauses: Name Clause, Registered Office (State) Clause, Main Objects Clause, Liability Clause and Authorised Capital Clause. Conducting a new business line outside your MOA's Main Objects is legally 'ultra vires' (beyond the company's powers) and frequently gets flagged by banks, payment gateways, GST officers and investors.",
      "Under Section 13 of the Companies Act, 2013, altering the MOA — most commonly adding or modifying business verticals in the Object Clause — requires a Board Resolution, an Extraordinary General Meeting (EGM) Special Resolution, and electronic filing of Form MGT-14 along with the revised MOA within 30 days."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "7–15 working days (Object / Capital Clause)",
    benefits: [
      "Legally authorises new business verticals, software products, trading lines or consulting services",
      "Prevents ultra-vires contract challenges, bank credit rejections and investor due-diligence red flags",
      "Complete drafting of new Main Object clauses, Board Resolution, EGM Notice, Explanatory Statement and altered MOA"
    ],
    eligibility: [
      "Any active Private Limited Company, OPC or Section 8 Company modifying its MOA clauses (note: Section 8 Companies require prior Regional Director approval)"
    ],
    documents: [
      "Existing Certificate of Incorporation, MOA and AOA",
      "Clear description of proposed new business activities or capital/state changes",
      "Board Resolution, EGM Notice with Section 102 Explanatory Statement and Special Resolution",
      "Active Class-3 DSC of an authorised Director"
    ],
    process: [
      {
        step: "Clause Drafting & Regulatory Check",
        detail: "Draft precise new MOA clauses (checking if any sectoral regulator like RBI/SEBI/IRDAI NOC is triggered)."
      },
      {
        step: "Board Meeting & EGM Special Resolution",
        detail: "Convene Board Meeting to approve draft altered MOA and pass Special Resolution at the EGM (or Ordinary Resolution for Capital Clause)."
      },
      {
        step: "Form MGT-14 / SH-7 Filing (Within 30 Days)",
        detail: "Upload Form MGT-14 (with altered MOA) on MCA V3 within 30 days of the resolution."
      },
      {
        step: "ROC Registration Confirmation",
        detail: "Receive ROC Certificate of Registration of Special Resolution (for Object Clause) and deliver updated MOA."
      }
    ],
    customSections: [
      {
        heading: "How Different MOA Clauses Are Amended (Section 13 Matrix)",
        bullets: [
          { label: "Object Clause (Adding New Business Lines)", text: "EGM Special Resolution + Form MGT-14 within 30 days (ROC issues registration certificate)." },
          { label: "Capital Clause (Increasing Authorised Capital)", text: "EGM Ordinary Resolution (if AOA permits) + Form SH-7 within 30 days." },
          { label: "Name Clause", text: "RUN Reservation + Special Resolution + MGT-14 + Form INC-24." },
          { label: "State / Situation Clause (Shifting States)", text: "Special Resolution + MGT-14 + Regional Director approval (INC-23) + INC-28 + INC-22." }
        ]
      }
    ],
    postCompliance: [
      "Update Every Copy of MOA (Section 15): Every copy of the MOA issued after alteration must incorporate the amended clauses; update GST HSN/SAC codes if launching a new product/service line."
    ],
    faqs: [
      {
        question: "Can a company start a completely new business activity without amending its MOA?",
        answer:
          "No. Conducting commercial activities outside the Main Objects stated in the MOA is legally ultra vires — amending the Object Clause via MGT-14 first takes only 1–2 weeks and keeps banking, GST and contracts completely clean."
      },
      {
        question: "Does amending the Object Clause require changing the company name?",
        answer:
          "Only if your existing company name specifically implies an unrelated industry (e.g., 'XYZ Textiles Private Limited' pivoting purely into software consulting) — otherwise your existing name can stay unchanged."
      }
    ]
  },
  {
    slug: "aoa-amendment",
    title: "AOA Amendment",
    categorySlug: "mca-services",
    tagline:
      "Update your Articles of Association to reflect investor rights, ESOP terms, board governance or share transfer rules.",
    overview:
      "The Articles of Association (AOA) govern the internal management of a company — including director powers, quorum, voting rights, share transfer restrictions and shareholder agreement clauses. Amending the AOA requires a Special Resolution at a General Meeting and filing Form MGT-14 with the ROC within 30 days.",
    overviewParagraphs: [
      "Under Section 14 of the Companies Act, 2013, the Articles of Association (AOA) serve as the legally binding internal rulebook between the company, its directors and its shareholders. Crucially, under settled Indian Supreme Court precedent, special investor or founder clauses signed in a Shareholders' Agreement (SHA) — such as reserved matters, affirmative voting rights, drag-along/tag-along, anti-dilution or ROFR — are enforceable against the company ONLY when expressly incorporated into the AOA.",
      "Amending the AOA (or adopting a brand-new set of restated Articles) requires a Board Resolution, an EGM Special Resolution and filing Form MGT-14 on MCA V3 within 30 days."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "5–10 working days",
    benefits: [
      "Makes Shareholders' Agreement (SHA) and investor term-sheet clauses legally enforceable against the company",
      "Enables clean adoption of Table F updates, entrenchment clauses or demat/ESOP provisions",
      "Timely Form MGT-14 filing within the 30-day statutory window"
    ],
    eligibility: [
      "Any Private Limited Company, OPC or Public Limited Company altering internal governance clauses or adopting restated Articles"
    ],
    documents: [
      "Existing Articles of Association and draft Shareholders' Agreement / proposed clause amendments",
      "Board Resolution, EGM Notice with Section 102 Explanatory Statement and signed Special Resolution",
      "Altered / Restated AOA and active Class-3 DSC of an authorised Director"
    ],
    process: [
      {
        step: "Clause Alignment & Companies Act Check",
        detail: "Review proposed AOA / SHA clauses to confirm zero conflict with mandatory Companies Act, 2013 provisions."
      },
      {
        step: "Board & EGM Special Resolution",
        detail: "Convene Board Meeting and pass the Special Resolution approving the altered/restated AOA."
      },
      {
        step: "Form MGT-14 Filing (Within 30 Days)",
        detail: "Upload Form MGT-14 with altered AOA and explanatory statement on MCA V3."
      },
      {
        step: "Approved Restated AOA Delivery",
        detail: "Confirm ROC approval and deliver the updated Articles for investor/corporate records."
      }
    ],
    keyConsiderations: [
      {
        title: "Entrenchment Clauses Require Unanimous Consent",
        detail: "Under Section 5(4), inserting 'entrenchment provisions' (making specific AOA clauses harder to amend than a regular Special Resolution) in a Private Limited Company requires the consent of ALL members (100%)."
      }
    ],
    postCompliance: [
      "Issue Updated Copies (Section 15): Ensure every subsequent copy of the AOA incorporates the amended clauses."
    ],
    faqs: [
      {
        question: "Why do investors insist on amending the AOA after signing a Shareholders' Agreement?",
        answer:
          "Under Indian corporate law, contractual rights in a Shareholders' Agreement (like veto rights, board seat guarantees and transfer restrictions) are binding on the company only when mirrored inside the Articles of Association."
      },
      {
        question: "Can AOA clauses override the Companies Act, 2013?",
        answer:
          "No. Under Section 6, any provision in the AOA that contradicts the Companies Act, 2013 is void to the extent of the contradiction."
      }
    ]
  },
  {
    slug: "authorized-capital",
    title: "Authorized Share Capital Increase (SH-7)",
    categorySlug: "mca-services",
    tagline:
      "Increase your company's authorised share capital via MOA alteration and MCA Form SH-7 before issuing new shares.",
    overview:
      "Before raising fresh equity investment, issuing bonus shares or expanding paid-up capital beyond your existing ceiling, you must increase your company's Authorised Share Capital. This involves checking AOA authority, passing a shareholder resolution, amending the Capital Clause of the MOA and filing Form SH-7 with applicable MCA fee and stamp duty.",
    overviewParagraphs: [
      "Under Section 61(1)(a) of the Companies Act, 2013, a company cannot allot new equity shares, preference shares (CCPS) or bonus shares beyond the maximum ceiling stated in Clause V (Capital Clause) of its Memorandum of Association. Whenever founders infuse additional capital, raise angel/VC funding or create an ESOP pool exceeding existing headroom, Authorised Share Capital must be increased first via Form SH-7.",
      "Because MCA charges incremental statutory fees AND state-specific stamp duty on the increase in authorised capital, planning the right capital headroom (including equity vs preference share classification) avoids paying repeated filing fees across funding tranches."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "5–10 working days",
    benefits: [
      "Creates legal headroom for equity/CCPS fundraising, rights issues, ESOP pools or founder capital infusion",
      "Accurate upfront calculation of MCA incremental fees and state-wise stamp duty",
      "Handles both capital increase AND reclassification (e.g., splitting into Equity + Preference shares) cleanly"
    ],
    eligibility: [
      "Any Private Limited Company, OPC or Public Limited Company whose AOA authorises capital alteration (otherwise AOA is amended alongside via MGT-14)"
    ],
    documents: [
      "Existing Certificate of Incorporation, MOA and AOA",
      "Existing and proposed Authorised Share Capital breakdown (Equity vs Preference shares & face value)",
      "Board Resolution, EGM Notice and Ordinary Resolution (plus Special Resolution if AOA also amended)",
      "Active Class-3 DSC of an authorised Director"
    ],
    process: [
      {
        step: "AOA Authority & Stamp-Duty Check",
        detail: "Verify AOA permits capital increase and compute exact incremental ROC fee and state stamp duty."
      },
      {
        step: "Board Meeting & EGM Resolution",
        detail: "Pass Board Resolution and EGM Ordinary Resolution altering Clause V of the MOA."
      },
      {
        step: "Form SH-7 Filing (Within 30 Days)",
        detail: "File Form SH-7 (with altered MOA and resolution) on MCA V3 — plus MGT-14 if AOA was also altered."
      },
      {
        step: "MCA Master Data Update",
        detail: "Confirm enhanced Authorised Capital on MCA master data so share allotment (PAS-3) can proceed."
      }
    ],
    keyConsiderations: [
      {
        title: "Equity vs Preference Share Reclassification",
        detail: "If your investors are subscribing to Compulsorily Convertible Preference Shares (CCPS) and your existing Authorised Capital consists solely of Equity Shares, you must explicitly carve out Preference Share capital in Clause V via SH-7."
      }
    ],
    postCompliance: [
      "Proceed to Share Allotment: Once SH-7 is approved, complete Rights Issue (Sec 62(1)(a)) or Private Placement (Sec 42 + Valuation + PAS-3 within 15 days of allotment)."
    ],
    faqs: [
      {
        question: "Does increasing Authorised Capital mean we have to immediately deposit that cash into the bank?",
        answer:
          "No. Authorised Capital is only the upper legal limit of share capital the company is permitted to issue; cash is deposited only when shares are actually subscribed and allotted."
      },
      {
        question: "Is a Special Resolution or Ordinary Resolution required to increase Authorised Capital?",
        answer:
          "Under Section 61, an Ordinary Resolution at an EGM is sufficient (provided the AOA authorises capital alteration), so Form MGT-14 is generally not required unless the AOA itself also needs amendment."
      }
    ]
  },
  {
    slug: "company-share-transfer",
    title: "Share Transfer (Form SH-4)",
    categorySlug: "mca-services",
    tagline:
      "Execute compliant equity share transfers between existing or incoming shareholders with SH-4, stamp duty and board approval.",
    overview:
      "Transferring shares in a Private Limited Company requires adhering to pre-emption clauses in the AOA, executing Share Transfer Deed Form SH-4 with applicable stamp duty (0.015% of consideration), passing a Board Resolution approving the transfer, endorsing share certificates and updating the Register of Members.",
    overviewParagraphs: [
      "Unlike a public listed company, shares of a Private Limited Company are subject to statutory transfer restrictions contained in the Articles of Association (such as Right of First Refusal / pre-emption notice to existing shareholders). Under Section 56 of the Companies Act, 2013, a valid share transfer requires executing Share Transfer Deed Form SH-4, affixing/paying statutory share-transfer stamp duty (0.015% of total consideration), obtaining Board approval and endorsing the original Share Certificate within 30 days.",
      "Beyond Companies Act mechanics, every unlisted share transfer must also be vetted for TWO crucial parallel laws: (1) Income Tax Section 56(2)(x) & Section 50CA Fair Market Value (Rule 11UA) to prevent tax additions on undervalued transfers, and (2) RBI FEMA Form FC-TRS (within 60 days) whenever either the buyer or seller is an NRI or foreign entity — plus Rule 9B mandatory demat checks for non-small private companies."
    ],
    authority: "Company Board, MCA (reported in MGT-7/7A) & RBI FIRMS (if Non-Resident involved)",
    timeline: "5–10 working days (domestic); 15–25 days (cross-border with FC-TRS)",
    benefits: [
      "Verifies AOA pre-emption notices, Rule 11UA Income Tax FMV and Rule 9B Demat applicability upfront",
      "Accurate Form SH-4 drafting, 0.015% stamp duty calculation and Share Certificate endorsement",
      "Seamless RBI Form FC-TRS and FEMA valuation coordination if an NRI or foreign shareholder is involved",
      "Clean updates to Register of Members (MGT-1) and Register of Share Transfers for annual MGT-7/7A filing"
    ],
    eligibility: [
      "Existing shareholders of a Private Limited Company transferring equity/preference shares to co-founders, family members or incoming investors"
    ],
    documents: [
      "Original Share Certificate(s) being transferred",
      "PAN and KYC proofs of Transferor (Seller) and Transferee (Buyer)",
      "Number of shares, transfer consideration and Rule 11UA / FEMA Valuation Report (where applicable)",
      "Executed & stamped Form SH-4 (valid for 60 days from execution), Transfer Notice and Board Resolution"
    ],
    process: [
      {
        step: "AOA, Rule 9B Demat & Tax/FEMA Check",
        detail: "Verify AOA transfer clauses, whether demat transfer (DIS) is mandatory under Rule 9B, Rule 11UA FMV and FEMA FC-TRS applicability."
      },
      {
        step: "Form SH-4 Execution & Stamp Duty (0.015%)",
        detail: "Draft Form SH-4, pay 0.015% stamp duty on consideration and obtain transferor/transferee/witness signatures."
      },
      {
        step: "Board Approval & Certificate Endorsement",
        detail: "Submit SH-4 to the company within 60 days, pass Board Resolution and endorse original Share Certificate within 1 month."
      },
      {
        step: "Register Updates & FC-TRS (if Cross-Border)",
        detail: "Update MGT-1 Register of Members and file RBI Form FC-TRS within 60 days if a non-resident is party to the transfer."
      }
    ],
    keyConsiderations: [
      {
        title: "Non-Small Private Companies MUST Transfer Only in Demat Form",
        detail: "Under MCA Rule 9B, shareholders of non-small Private Limited Companies (capital > ₹4 Cr or turnover > ₹40 Cr, or holding/subsidiary companies) can transfer shares ONLY in electronic dematerialised form — physical SH-4 transfers are no longer permitted for such companies."
      },
      {
        title: "Tax Warning on Below-FMV Transfers (Sec 50CA & 56(2)(x))",
        detail: "Transferring unlisted shares below Rule 11UA Fair Market Value triggers double tax exposure — deemed capital gains on the seller (Sec 50CA) AND gift tax on the buyer (Sec 56(2)(x)), unless it is an exempt gift to a specified relative."
      }
    ],
    postCompliance: [
      "Report in Next MGT-7 / MGT-7A: Disclose every share transfer (date, quantity, transferor/transferee) in the company's next Annual Return.",
      "File RBI FC-TRS (within 60 days) if either party is a Non-Resident (on repatriable basis)."
    ],
    faqs: [
      {
        question: "Do we need to file a separate MCA e-form immediately for a domestic share transfer?",
        answer:
          "For a domestic physical share transfer in a Small Private Company, no immediate ROC e-form is required — the transfer is approved by the Board, recorded in statutory registers and reported in the next annual return (MGT-7/7A)."
      },
      {
        question: "What is the stamp duty rate on Form SH-4 share transfers?",
        answer:
          "Under the amended Indian Stamp Act, uniform stamp duty on physical transfer of shares on a delivery basis is 0.015% of the total transfer consideration."
      },
      {
        question: "Can shares of a Private Limited Company be gifted to a spouse or children?",
        answer:
          "Yes (subject to AOA pre-emption compliance) — a gift of shares to specified 'relatives' is exempt from Income Tax under Section 56(2)(x) and executed via a Gift Deed + Form SH-4."
      }
    ]
  },
  {
    slug: "dematerialisation-shares",
    title: "Dematerialisation of Shares (PAS-6 & ISIN)",
    categorySlug: "mca-services",
    tagline:
      "Obtain ISIN, appoint an RTA and dematerialise company shares in compliance with MCA Rule 9B for private companies.",
    overview:
      "Under Rule 9B of the Companies (Prospectus and Allotment of Securities) Rules, non-small Private Limited Companies (and all Public Limited Companies) must issue new securities only in dematerialised form and facilitate dematerialisation of existing shares by obtaining an ISIN from NSDL/CDSL through a SEBI-registered Registrar & Transfer Agent (RTA), alongside half-yearly Form PAS-6 filings.",
    overviewParagraphs: [
      "MCA's landmark Rule 9B of the Companies (Prospectus and Allotment of Securities) Rules mandates that every Private Limited Company which is NOT a 'Small Company' — including all holding companies, subsidiary companies (even small Indian subsidiaries of foreign parents!), Section 8 companies and companies crossing ₹4 crore paid-up capital OR ₹40 crore turnover — must dematerialise all existing securities and issue any new securities strictly in electronic (demat) form.",
      "Without an active ISIN from NSDL/CDSL and an appointed SEBI-registered Registrar & Transfer Agent (RTA), a covered company is legally barred from issuing fresh shares, allotting ESOPs, conducting buybacks or processing shareholder transfers — making timely ISIN activation and half-yearly Form PAS-6 compliance essential."
    ],
    authority: "Ministry of Corporate Affairs (MCA), NSDL / CDSL & SEBI-Registered RTA",
    timeline: "20–35 working days (for RTA onboarding & ISIN activation)",
    benefits: [
      "100% compliance with MCA Rule 9B mandatory dematerialisation rules",
      "Unlocks lawful share allotments, fundraising rounds, rights issues, ESOPs and share transfers",
      "End-to-end coordination with SEBI-registered RTAs, NSDL/CDSL and Depository Participants",
      "Ongoing half-yearly Form PAS-6 Reconciliation of Share Capital Audit filings (due 30 May & 29 Nov)"
    ],
    eligibility: [
      "All Private Limited Companies other than 'Small Companies' (i.e., paid-up capital > ₹4 crore OR turnover > ₹40 crore)",
      "ALL Holding Companies, Subsidiary Companies (including Indian Subsidiaries of foreign parents) and Section 8 Companies — regardless of small turnover/capital",
      "All Unlisted Public Limited Companies (Rule 9A)"
    ],
    documents: [
      "Certificate of Incorporation, MOA, AOA (confirming demat authority) and Company PAN",
      "Latest audited financial statements, List of Directors and Register of Members / Shareholding Pattern",
      "Board Resolution approving dematerialisation, NSDL/CDSL admission and RTA appointment",
      "KYC proofs of authorised signatories and net-worth certificate (where requested by depository)"
    ],
    process: [
      {
        step: "Rule 9B Applicability & AOA Verification",
        detail: "Confirm whether your company is covered under Rule 9B and verify your AOA authorises electronic securities."
      },
      {
        step: "RTA Selection & Tripartite Agreement",
        detail: "Shortlist a SEBI-registered RTA, execute the Tripartite Agreement with NSDL/CDSL and submit admission documents."
      },
      {
        step: "ISIN Generation & Activation",
        detail: "Obtain separate active ISINs for each class of security (Equity, CCPS, CCDs)."
      },
      {
        step: "Shareholder Demat & Half-Yearly Form PAS-6",
        detail: "Guide promoters/shareholders on Demat Request Forms (DRF) and handle half-yearly Form PAS-6 certified by a Practising CA/CS."
      }
    ],
    keyConsiderations: [
      {
        title: "Indian Subsidiaries of Foreign Companies Are NOT 'Small Companies'",
        detail: "Under Section 2(85), a holding or subsidiary company NEVER qualifies as a Small Company — meaning even a tiny Indian Subsidiary of a foreign parent with ₹1 lakh capital is strictly covered by Rule 9B mandatory demat."
      },
      {
        title: "Promoter Shares Must Be Dematted Before Any New Share Issue",
        detail: "A covered company cannot issue new shares or buy back shares unless 100% of its promoters', directors' and KMPs' holdings have already been dematerialised."
      }
    ],
    postCompliance: [
      "Half-Yearly Form PAS-6: File Reconciliation of Share Capital Audit Report in Form PAS-6 within 60 days of each half-year — by 30th May (for Oct–Mar) and 29th November (for Apr–Sep)."
    ],
    faqs: [
      {
        question: "Are Small Private Limited Companies required to dematerialise their shares?",
        answer:
          "No. Qualifying Small Companies (paid-up capital ≤ ₹4 crore AND turnover ≤ ₹40 crore, and not a holding, subsidiary or Section 8 company) are exempt from mandatory Rule 9B dematerialisation."
      },
      {
        question: "Do we need a separate ISIN for Equity Shares and Preference Shares (CCPS)?",
        answer:
          "Yes. Each distinct class or series of security (e.g., Equity Shares, Series A CCPS, CCDs) requires its own unique ISIN from NSDL/CDSL."
      },
      {
        question: "What are the penalties for non-compliance with Rule 9B?",
        answer:
          "Under Section 450, non-compliance attracts penalties of ₹10,000 + ₹1,000/day (up to ₹2,00,000 on the company and ₹50,000 on every officer in default), alongside inability to transfer or allot shares."
      }
    ]
  },
  {
    slug: "llp-winding-up",
    title: "Winding Up / Strike Off — LLP (Form 24)",
    categorySlug: "mca-services",
    tagline:
      "Formally close an inactive Limited Liability Partnership with the MCA via Form 24 to permanently stop annual filing obligations.",
    overview:
      "If your LLP is no longer operating and has no pending assets or liabilities, simply stopping operations does not stop statutory Form 8 and Form 11 late fees. Closing the LLP cleanly via Form 24 (Fast Track Strike Off) removes it from the Register of LLPs and ends all future ROC and ITR-5 obligations.",
    overviewParagraphs: [
      "Many partners assume that closing the bank account or stopping invoicing ends an LLP's legal life. In reality, as long as an LLP remains 'Active' on MCA records, Form 11 (30th May) and Form 8 (30th October) continue accruing uncapped ₹100/day per-form late penalties indefinitely.",
      "Under Rule 37 of the LLP Rules, 2009, an inactive LLP with NIL assets and NIL liabilities can be cleanly and permanently closed via the Fast Track Exit route by filing Form 24 with the Registrar of Companies — eliminating all future MCA and Income Tax compliance forever."
    ],
    authority: "Ministry of Corporate Affairs (MCA — C-PACE / ROC)",
    timeline: "60–90 working days (including mandatory 30-day public notice)",
    benefits: [
      "Permanently ends recurring Form 8, Form 11 and ITR-5 annual filing obligations",
      "Protects Designated Partners from uncapped ₹100/day MCA penalties",
      "Includes CA-certified NIL Statement of Accounts, partner affidavits and indemnity bonds",
      "Much faster and simpler than formal Tribunal winding-up"
    ],
    eligibility: [
      "LLP has NOT carried on business for at least 1 year (or has never commenced business since incorporation)",
      "All assets realised/distributed, all liabilities settled (NIL assets & NIL liabilities) and bank account formally closed",
      "Overdue Form 8 & Form 11 filed up to the end of the financial year in which business ceased"
    ],
    documents: [
      "LLP Agreement and written consent of ALL partners approving strike-off",
      "Bank account closure confirmation letter showing zero balance",
      "CA-certified Statement of Accounts showing NIL assets and NIL liabilities (dated within 30 days of Form 24 filing)",
      "Affidavits and Indemnity Bonds signed by all Designated Partners (notarised/stamped)",
      "Copy of latest filed ITR-5 acknowledgement (if applicable) and active Designated Partner DSC"
    ],
    process: [
      {
        step: "Closure Readiness & Pending Filings Check",
        detail: "Confirm zero assets/liabilities, GST/bank account closure and filing of Form 8/11 up to cessation of operations."
      },
      {
        step: "Affidavits, Indemnity & CA NIL Statement",
        detail: "Prepare notarised partner affidavits, indemnity bonds, partner consent and CA-certified Statement of Accounts."
      },
      {
        step: "Form 24 Filing on MCA V3",
        detail: "Submit Form 24 with all statutory annexures on MCA."
      },
      {
        step: "Public Notice & Final Strike-Off Order",
        detail: "Track ROC/C-PACE scrutiny, 30-day public notice and final gazette notification confirming LLP strike-off."
      }
    ],
    keyConsiderations: [
      {
        title: "Surrender GSTIN First",
        detail: "If the LLP held a GST registration, surrender the GSTIN and file Final Return GSTR-10 before closing the bank account and filing Form 24."
      },
      {
        title: "30-Day Freshness Rule on CA Statement",
        detail: "The CA-certified NIL Statement of Accounts attached to Form 24 must NOT be older than 30 days on the date of filing."
      }
    ],
    postCompliance: [
      "Surrender PAN & Preserve Records: Once the final strike-off order is issued, file final ITR-5 up to closure date and surrender the LLP PAN."
    ],
    faqs: [
      {
        question: "Can we close an LLP via Form 24 without closing its bank account?",
        answer:
          "No. The LLP's bank account must be formally closed with zero balance and a bank closure letter attached to Form 24."
      },
      {
        question: "Do we need to file overdue Form 8 and Form 11 before applying for Form 24?",
        answer:
          "Overdue Form 8 and Form 11 must be filed up to the end of the financial year in which the LLP ceased commercial operations (if the LLP never commenced business since incorporation, pending filings are not required)."
      }
    ]
  },
  {
    slug: "winding-up-of-a-company",
    title: "Winding Up / Strike Off — Company (STK-2)",
    categorySlug: "mca-services",
    tagline:
      "Shut down an inactive Private Limited Company or OPC cleanly via Fast Track Exit (Form STK-2) and end future ROC compliance.",
    overview:
      "Leaving an inactive company open leads to mounting annual audit, AOC-4, MGT-7 and ITR-6 costs and penalties. Under Section 248(2) of the Companies Act, an inactive company with NIL assets and liabilities can apply for voluntary strike-off using Form STK-2 after passing a Special Resolution and clearing statutory prerequisites.",
    overviewParagraphs: [
      "Maintaining an inactive Private Limited Company or OPC drains time and money every single year — mandatory statutory audit, AOC-4, MGT-7A, ITR-6 and DIR-3 KYC never stop automatically just because you stopped invoicing. Ignoring them triggers uncapped ₹100/day MCA penalties and 5-year Director Disqualification under Section 164(2).",
      "Under Section 248(2) of the Companies Act, 2013, a solvent inactive company with zero assets and zero liabilities can permanently shut down through the centralised C-PACE (Centre for Processing Accelerated Corporate Exit) Fast Track Exit process by filing Form STK-2 — cleanly dissolving the company in 2–4 months."
    ],
    authority: "Ministry of Corporate Affairs (MCA — C-PACE)",
    timeline: "60–120 working days (including C-PACE review & STK-6 public notice)",
    benefits: [
      "Permanently terminates all recurring Statutory Audit, AOC-4, MGT-7, DPT-3 and ITR-6 obligations",
      "Protects directors from future non-compliance penalties and Section 164(2) disqualification",
      "Centralised C-PACE processing delivers faster, predictable strike-off timelines",
      "Complete preparation of STK-3 Indemnity, STK-4 Affidavits, CA-certified STK-8 and Form STK-2"
    ],
    eligibility: [
      "Company failed to commence business within 1 year of incorporation, OR has NOT carried on any business for the preceding 2 immediately preceding financial years",
      "All assets disposed/settled, all liabilities extinguished, bank account closed and all pending ROC charges (CHG-4) satisfied",
      "Overdue AOC-4 and MGT-7 filed up to the end of the financial year in which business ceased"
    ],
    documents: [
      "Bank account closure certificate showing zero balance",
      "CA-certified Statement of Accounts in Form STK-8 (dated within 30 days of STK-2 filing) showing NIL assets/liabilities",
      "Indemnity Bond (Form STK-3) and Affidavits (Form STK-4) executed by every director",
      "EGM Special Resolution (filed via Form MGT-14) or consent of 75% shareholders in paid-up share capital",
      "Active Class-3 DSC of an authorised Director"
    ],
    process: [
      {
        step: "Extinguishment of Liabilities & Bank/GST Closure",
        detail: "Settle all creditors, close bank account, surrender GSTIN (GSTR-10), satisfy any MCA charges (CHG-4) and clear overdue ROC returns."
      },
      {
        step: "Shareholder Consent & STK-3 / STK-4 / STK-8 Pack",
        detail: "Pass Special Resolution (file MGT-14), execute notarised STK-3/STK-4 and obtain CA-certified Form STK-8."
      },
      {
        step: "Form STK-2 Filing With C-PACE",
        detail: "Submit Form STK-2 on MCA V3 certified by a Practising CA/CS."
      },
      {
        step: "STK-6 Public Notice & STK-7 Dissolution",
        detail: "Track C-PACE review, 30-day STK-6 public notice (with Income Tax/GST NOC check) and final STK-7 dissolution order."
      }
    ],
    keyConsiderations: [
      {
        title: "3-Month Cooling-Off Restrictions (Section 249)",
        detail: "A company CANNOT apply for STK-2 if, during the preceding 3 months, it changed its name, shifted its registered office state, disposed of assets for value in the course of trade, or engaged in any activity other than closure formalities."
      },
      {
        title: "Section 8 Companies Cannot Use STK-2",
        detail: "Section 8 non-profit companies are statutorily barred from Fast Track Strike-Off under Section 248(2) and must follow conversion/winding-up procedures."
      }
    ],
    postCompliance: [
      "Final ITR-6 & PAN Surrender: File the company's final ITR-6 up to the date of dissolution and surrender the Company PAN."
    ],
    faqs: [
      {
        question: "Can a company with pending GST or Income Tax demands be struck off via STK-2?",
        answer:
          "All known tax dues and liabilities must be settled before applying for strike-off (C-PACE sends intimation to Income Tax and GST authorities during the 30-day STK-6 notice), and directors sign Form STK-3 Indemnity assuming liability for any undisclosed claims."
      },
      {
        question: "What if we incorporated a company 6 months ago and never started operations — can we close it immediately?",
        answer:
          "Under Section 248(1)(a), you must either wait until 1 year from incorporation with zero business commencement, OR if subscribers haven't paid subscription money and INC-20A hasn't been filed within 180 days, evaluate the exact statutory window with our CA."
      },
      {
        question: "Does voluntary strike-off via STK-2 disqualify the directors?",
        answer:
          "No. Voluntary closure via STK-2 is a completely clean legal exit — directors remain 100% eligible to serve on other boards or start new companies."
      }
    ]
  },
  {
    slug: "commencement-of-business-certificate",
    title: "Commencement of Business (Form INC-20A)",
    categorySlug: "mca-services",
    tagline:
      "Mandatory post-incorporation MCA declaration within 180 days of company registration confirming subscription capital receipt.",
    overview:
      "Under Section 10A of the Companies Act, 2013, every newly incorporated company having a share capital must file Form INC-20A within 180 days of incorporation, confirming that every subscriber to the MOA has deposited their agreed share capital into the company's bank account. Without INC-20A, the company cannot legally commence business or exercise borrowing powers.",
    overviewParagraphs: [
      "Receiving your Certificate of Incorporation (COI) is NOT the final step of setting up a Private Limited Company or One Person Company. Under Section 10A of the Companies Act, 2013, every newly incorporated company having share capital MUST obtain a Declaration of Commencement of Business by filing Form INC-20A on the MCA V3 portal within 180 days of incorporation.",
      "Form INC-20A confirms that every founding shareholder (subscriber to the MOA) has deposited their exact agreed share subscription money from their personal bank account into the company's newly opened current bank account. Missing the 180-day window carries harsh statutory consequences: a flat ₹50,000 penalty on the company, ₹1,000 per day penalty on every director (up to ₹1,00,000 each) and power for the ROC to strike off the company's name."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "2–4 working days (mandatory within 180 days of incorporation)",
    benefits: [
      "Legally authorises the company to commence commercial operations, invoice customers and borrow funds",
      "Prevents ₹50,000 company penalty + ₹1,000/day director penalty under Section 10A(2)",
      "Protects the newly incorporated company from suo-motu ROC strike-off",
      "Includes Practising Chartered Accountant verification and MCA V3 geo-tagged office photo guidance"
    ],
    eligibility: [
      "Every Private Limited Company, One Person Company (OPC) and Public Limited Company incorporated with share capital",
      "Must be filed within 180 days from the date of Certificate of Incorporation"
    ],
    documents: [
      "Company current bank account statement showing clear receipt of subscription money from EACH shareholder matching MOA figures",
      "Certificate of Incorporation (COI) and Memorandum of Association (MOA)",
      "Geo-tagged photograph of the Registered Office exterior & interior showing company name board + at least one director (MCA V3 requirement)",
      "Active Class-3 DSC of an authorised Director"
    ],
    process: [
      {
        step: "Subscription Deposit Verification",
        detail: "Verify that every subscriber transferred their exact subscribed amount via banking channels (NEFT/IMPS/RTGS/cheque) into the company's current account."
      },
      {
        step: "Form INC-20A Preparation & CA Certification",
        detail: "Prepare Form INC-20A with bank statement proof, geo-tagged office photograph and Practising CA digital certification."
      },
      {
        step: "MCA V3 Filing & STP Approval",
        detail: "Submit Form INC-20A on MCA V3 (Straight Through Processing) and deliver the approved SRN acknowledgement."
      }
    ],
    keyConsiderations: [
      {
        title: "Avoid Cash Deposits for Share Subscription Money",
        detail: "Always transfer each shareholder's exact subscribed capital via NEFT, IMPS, RTGS or cheque from their OWN personal bank account (for foreign parents, via inward SWIFT wire with FIRC) so the bank statement clearly proves subscriber-wise receipt."
      },
      {
        title: "Issue Stamped Share Certificates Within 60 Days",
        detail: "Under Section 56(4), issue duly stamped physical (or demat) share certificates to all founding subscribers within 60 days of incorporation."
      }
    ],
    postCompliance: [
      "Next Post-Incorporation Milestones: First Board Meeting & First Statutory Auditor Appointment (Form ADT-1 within 30 days), Share Certificate stamp duty & issuance (within 60 days) and annual ROC filings."
    ],
    faqs: [
      {
        question: "Can shareholders deposit subscription capital in cash?",
        answer:
          "No — subscription money should strictly be transferred from each subscriber's own personal bank account into the company's current bank account via banking channels (NEFT/IMPS/RTGS/cheque) to leave a verifiable audit trail."
      },
      {
        question: "Can a newly incorporated company file INC-20A after 180 days have passed?",
        answer:
          "Yes, MCA allows belated filing of Form INC-20A with progressive additional filing fees (up to 12x normal fee), though ROC may still initiate Section 10A adjudication penalties — file as early as possible."
      },
      {
        question: "Does an LLP need to file Form INC-20A?",
        answer:
          "No. Form INC-20A applies only to companies incorporated with share capital under the Companies Act, 2013; LLPs file Form 3 (LLP Agreement) within 30 days instead."
      }
    ]
  }
];
