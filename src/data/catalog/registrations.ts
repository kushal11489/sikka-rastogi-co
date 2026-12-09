import type { CatalogCategory, CatalogService } from "./types";

export const registrationsCategory: CatalogCategory = {
  slug: "registrations",
  label: "Registrations",
  heading: "Statutory, NGO & Business Registrations",
  description:
    "Obtain essential statutory, MSME, RERA, DSC and NGO tax-exemption registrations (12A/12AB, 80G and NGO Darpan) accurately prepared and filed by Chartered Accountants.",
  dropdownColumns: 1,
  faqs: [
    {
      question: "Which registrations do NGOs and charitable trusts need for tax exemption and donations?",
      answer:
        "Charitable Trusts, Societies and Section 8 Companies typically obtain Section 12A/12AB registration for income tax exemption, Section 80G approval for donor tax deductions, and NITI Aayog NGO Darpan registration for government and CSR grants.",
    },
    {
      question: "Who should obtain Udyam (MSME) Registration?",
      answer:
        "Micro, Small and Medium Enterprises across manufacturing, services and trading can obtain Udyam Registration to access priority-sector lending, government tender relaxations and 45-day buyer payment protection.",
    },
    {
      question: "Can I obtain multiple registrations simultaneously?",
      answer:
        "Yes. We map out the exact statutory registrations applicable to your business or NGO and file them in parallel wherever possible to save time.",
    },
  ],
};

export const registrationsServices: CatalogService[] = [
  {
    slug: "rera-registration-agents",
    title: "RERA Registration for Real Estate Agents",
    categorySlug: "registrations",
    tagline:
      "Mandatory State RERA registration (HRERA, UP-RERA, Delhi RERA, etc.) for real estate brokers, channel partners and property consultants.",
    overview:
      "Under Section 9 of the Real Estate (Regulation and Development) Act, 2016, no real estate agent or brokerage firm can facilitate the sale or purchase of any RERA-registered real estate project without first obtaining RERA Agent Registration from the respective State RERA authority.",
    overviewParagraphs: [
      "Under Section 9 of the Real Estate (Regulation and Development) Act, 2016 (RERA), every real estate agent, property consultant, channel partner or brokerage entity facilitating the sale or purchase of plots, apartments or buildings in any RERA-registered project must obtain prior registration from the respective State RERA Authority (such as HRERA Gurugram/Panchkula in Haryana, UP-RERA in Uttar Pradesh, or Delhi RERA).",
      "Operating without a valid RERA Agent Registration Number is illegal — developers are barred from releasing brokerage payouts to unregistered agents, and Section 62 empowers RERA authorities to impose steep daily penalties of ₹10,000 per day (up to 5% of the cost of the property involved).",
      "Because RERA is administered state-by-state, an agent working across NCR (for instance Gurugram, Noida and Delhi) must register with each state's RERA authority where they broker registered projects."
    ],
    authority: "State RERA Authority (e.g. HRERA Gurugram/Panchkula, UP-RERA, Delhi RERA)",
    timeline: "15–30 working days",
    benefits: [
      "Full legal authority to market, negotiate and broker RERA-registered residential and commercial projects",
      "Mandatory prerequisite for developer channel-partner empanelment and timely brokerage invoicing",
      "Builds buyer and investor confidence through a publicly verifiable RERA Registration Number",
      "Protects the agent or firm from Section 62 penalties (₹10,000/day up to 5% of property value)",
      "Valid across the entire state (or designated HRERA Gurugram/Panchkula jurisdiction) for 5 years"
    ],
    eligibility: [
      "Individual real estate agents and property consultants",
      "Sole Proprietorships, Partnership Firms, LLPs and Private Limited real estate brokerage companies",
      "Mandatory before facilitating any transaction in a RERA-registered project (irrespective of turnover)"
    ],
    documents: [
      "PAN card, Aadhaar card and passport-size photographs of individual agent / all partners / all directors",
      "Entity registration proof (Certificate of Incorporation, MOA/AOA, Partnership Deed / LLP Agreement, GST certificate)",
      "Income Tax Returns (ITRs) for the last 3 financial years (or signed self-declaration if newly established)",
      "Office address proof (latest electricity/utility bill + rent agreement/ownership deed + NOC)",
      "Signed affidavit/declaration confirming no pending criminal or RERA disciplinary proceedings",
      "Particulars of registration in any other state (if applicable)"
    ],
    process: [
      {
        step: "Jurisdiction & Entity Type Check",
        detail: "Identify the exact State RERA authority (e.g., HRERA Gurugram vs Panchkula, UP-RERA, Delhi RERA) and individual vs firm/company category."
      },
      {
        step: "ITR, Affidavit & KYC Compilation",
        detail: "Compile 3-year ITRs, business proofs, office address documentation and state-prescribed affidavits."
      },
      {
        step: "State RERA Portal Filing",
        detail: "Submit Form G / agent registration application online along with statutory state registration fees."
      },
      {
        step: "Authority Scrutiny & Clarifications",
        detail: "Track scrutiny remarks and respond promptly to any deficiency memo issued by the RERA office."
      },
      {
        step: "RERA Certificate & Registration Number",
        detail: "Deliver your official State RERA Agent Registration Certificate valid for 5 years."
      }
    ],
    keyConsiderations: [
      {
        title: "State-Specific Validity (NCR Example)",
        detail: "RERA registration is state-specific. A HRERA Gurugram registration does not cover Noida (UP-RERA) or Delhi (Delhi RERA) — agents active across NCR need registration in each respective state."
      },
      {
        title: "Individual vs Firm/Company Registration",
        detail: "If you invoice developers through a Private Limited Company, LLP or Partnership Firm, apply in the entity's name rather than your personal name so brokerage GST invoices match the RERA certificate."
      }
    ],
    customSections: [
      {
        heading: "Statutory Duties of a RERA-Registered Real Estate Agent (Section 10)",
        intro:
          "Once registered, Section 10 of the RERA Act requires every real estate agent to follow strict transparency standards:",
        bullets: [
          {
            label: "Quote RERA Number on Every Transaction",
            text: "Must mention your RERA Registration Number on every sale/booking facilitated, marketing collateral and brokerage invoice."
          },
          {
            label: "Broker Only RERA-Registered Projects",
            text: "Prohibited from facilitating the sale or purchase of any real estate project that is required to be registered under RERA but is unregistered."
          },
          {
            label: "Maintain Books & Records",
            text: "Must maintain proper books of accounts, transaction registers and client records as prescribed under state RERA rules."
          },
          {
            label: "No Unfair Trade Practices",
            text: "Strictly prohibited from making false representations about approvals, amenities, carpet area or delivery timelines."
          }
        ]
      },
      {
        heading: "Penalties for Operating Without RERA Registration",
        bullets: [
          {
            label: "Unregistered Broking (Section 62)",
            text: "Penalty of ₹10,000 per day for every day of default, extendable up to 5% of the cost of the plot, apartment or building involved."
          },
          {
            label: "Non-Compliance with RERA Orders (Section 65)",
            text: "Daily penalty up to 5% of the estimated cost of the property for failing to comply with RERA Authority directions."
          }
        ]
      }
    ],
    postCompliance: [
      "5-Year Renewal: Apply for RERA Agent Renewal at least 60 days prior to the expiry of the 5-year certificate.",
      "Update Changes: Report any change in office address, partners or directors to the State RERA Authority promptly.",
      "GST & Income Tax Compliance: Issue GST-compliant brokerage invoices (where GST applies) and reconcile Form 26AS/AIS TDS deducted by developers under Section 194H."
    ],
    faqs: [
      {
        question: "How long is a RERA Real Estate Agent Registration valid?",
        answer:
          "RERA agent registration is valid for 5 years from the date of grant and can be renewed for subsequent 5-year periods before expiry."
      },
      {
        question: "Do I need RERA registration if I only deal in secondary/resale properties?",
        answer:
          "RERA primarily governs primary sales of RERA-registered projects, though many developers and state authorities still require channel partners to hold RERA registration — and if you broker any under-construction or newly registered project, it is strictly mandatory."
      },
      {
        question: "Can a newly incorporated brokerage firm without 3 years of ITRs apply for RERA?",
        answer:
          "Yes. Newly formed firms or individuals who were not liable to file ITRs in prior years can submit a signed self-declaration explaining the same along with their incorporation and PAN proofs."
      },
      {
        question: "Does HRERA Gurugram cover all of Haryana?",
        answer:
          "Haryana has two separate RERA benches — HRERA Gurugram (covering Gurugram district) and HRERA Panchkula (covering the rest of Haryana). You should apply to the bench covering your operational jurisdiction."
      }
    ]
  },
  {
    slug: "12a-80g-registration",
    title: "12A and 80G Registration (Combined)",
    categorySlug: "registrations",
    tagline:
      "Secure both Section 12AB income tax exemption for your NGO and Section 80G tax deduction approval for your donors in a coordinated filing.",
    overview:
      "For Charitable Trusts, Societies and Section 8 Companies, obtaining 12AB and 80G registrations together is the cornerstone of NGO tax compliance — 12AB exempts the organisation's surplus applied to charity from income tax, while 80G lets donors claim 50% tax deduction on their contributions, dramatically improving fundraising and CSR eligibility.",
    overviewParagraphs: [
      "Registering a Charitable Trust, Society or Section 8 Company only creates the legal entity — it does not automatically exempt the organisation from Income Tax. Without Section 12A/12AB registration, an NGO's surplus receipts can be taxed at regular or maximum marginal slab rates just like a commercial enterprise.",
      "Filing for Section 12AB (NGO income tax exemption under Sections 11 & 12) and Section 80G (tax deduction benefit for individual and corporate donors) together creates a complete tax-exempt foundation. Both approvals are now issued digitally by the Principal Commissioner / Commissioner of Income Tax (Exemptions) with a 16-digit Unique Registration Number (URN).",
      "Under the revised Income Tax framework, newly formed NGOs first obtain Provisional Registration (valid for 3 years) via Form 10A and subsequently convert it to Regular Registration (valid for 5 years, or 10 years for qualifying small trusts) via Form 10AB once charitable activities commence."
    ],
    authority: "Income Tax Department — CIT (Exemptions)",
    timeline: "15–30 working days (Provisional Form 10A); 3–6 months (Regular Form 10AB)",
    benefits: [
      "Exempts charitable receipts applied towards approved objects from Income Tax under Sections 11 & 12",
      "Allows donors (individuals & corporates) to claim 50% tax deduction under Section 80G on eligible contributions",
      "Mandatory prerequisite for receiving corporate CSR funds (along with MCA Form CSR-1)",
      "Improves credibility with government ministries, grantmakers and philanthropic foundations",
      "Coordinated Form 10A / 10AB drafting eliminates inconsistencies between 12AB and 80G filings"
    ],
    eligibility: [
      "Registered Public Charitable Trusts, Registered Societies and Section 8 Companies",
      "Objects must be strictly charitable (education, medical relief, poverty relief, environment, general public utility) with no profit motive",
      "For 80G: Must not be formed solely for the benefit of any particular religious community or caste (religious expenditure capped at 5% of total income)",
      "Governing deed/MOA must contain mandatory irrevocable, non-profit and dissolution clauses"
    ],
    documents: [
      "Registered Trust Deed / MOA & AOA / Society Registration Certificate and NGO PAN card",
      "NGO Darpan Unique ID (strongly recommended before Form 10AB)",
      "List of all Trustees / Directors / Governing Body members with PAN, Aadhaar, address and contact details",
      "Registered office address proof (utility bill + rent agreement/NOC)",
      "Detailed activity report with photographs/bills and audited financial statements for up to 3 years (for Regular Form 10AB)",
      "Existing Provisional 10AC order (when applying for regular conversion/renewal)"
    ],
    process: [
      {
        step: "Governing Deed & Object Clause Audit",
        detail: "Scrutinise the Trust Deed / MOA for mandatory irrevocable, India-only application and dissolution clauses to prevent CIT(E) rejection."
      },
      {
        step: "Section Code & Form 10A / 10AB Selection",
        detail: "Identify the exact sub-clause under Section 12A(1)(ac) and Section 80G(5) — selecting the wrong clause is a common cause of summary rejection."
      },
      {
        step: "Coordinated Income Tax Portal Filing",
        detail: "Upload Form 10A (provisional) or Form 10AB (regular/renewal) with indexed annexures via DSC/EVC."
      },
      {
        step: "CIT(E) Verification & Query Replies",
        detail: "Respond to any CIT (Exemptions) notice requesting proof of genuine charitable activities, bank statements or donor trails."
      },
      {
        step: "12AB & 80G Orders (Form 10AC / 10AD)",
        detail: "Deliver approved Unique Registration Numbers (URNs) and guide you on compliant donation receipts and Form 10BD/10BE."
      }
    ],
    keyConsiderations: [
      {
        title: "Provisional vs Regular Conversion Deadline",
        detail: "An NGO holding Provisional 12AB/80G registration MUST apply for Regular conversion in Form 10AB at least 6 months before provisional expiry OR within 6 months of commencing charitable activities — whichever is earlier."
      },
      {
        title: "No Business Income Mixing",
        detail: "For 80G eligibility, any incidental business activity must have separate books of accounts and must not divert charitable funds for non-charitable purposes."
      }
    ],
    customSections: [
      {
        heading: "Provisional (Form 10A) vs Regular (Form 10AB) — Which Applies to You?",
        bullets: [
          {
            label: "Provisional Registration (Form 10A)",
            text: "For newly incorporated Trusts, Societies and Section 8 Companies that have NOT yet commenced charitable activities. Processed rapidly via CPC and valid for 3 assessment years."
          },
          {
            label: "Direct Regular Registration (Form 10AB)",
            text: "For existing NGOs that have ALREADY commenced charitable activities (and never claimed Section 11/12 exemption earlier), or NGOs converting from Provisional to Regular status. Scrutinised by CIT (Exemptions) with activity proof."
          },
          {
            label: "Renewal (Form 10AB)",
            text: "Must be filed at least 6 months prior to the expiry of existing 5-year (or 10-year small trust) regular 12AB/80G approval."
          }
        ]
      },
      {
        heading: "Common Reasons CIT (Exemptions) Rejects 12AB / 80G Applications",
        bullets: [
          {
            label: "Wrong Sub-Clause Selected",
            text: "Choosing the wrong statutory clause on Form 10A/10AB (e.g., provisional clause instead of existing-activity clause) leads to technical rejection."
          },
          {
            label: "Missing Mandatory Deed Clauses",
            text: "Absence of an irrevocable clause, dissolution-transfer clause or India-only application clause in the Trust Deed / MOA."
          },
          {
            label: "Insufficient Proof of Genuineness",
            text: "Failure to submit verifiable activity bills, beneficiary records, photographs and bank statements during Form 10AB verification."
          }
        ]
      }
    ],
    postCompliance: [
      "Annual ITR-7 Filing: Mandatory before the statutory due date every year to retain Section 11/12 exemption.",
      "Form 10B / 10BB Audit Report: Must be filed at least 1 month prior to the ITR-7 due date where applicable.",
      "Form 10BD & Form 10BE: Every 80G-registered NGO must file annual donor statement Form 10BD by 31st May and issue Form 10BE certificates to donors (late fee: ₹200/day under Section 234G).",
      "85% Application Rule: Apply at least 85% of annual income towards charitable objects (or file Form 9A/10 before due date)."
    ],
    faqs: [
      {
        question: "What is the difference between Provisional and Regular 12A/80G registration?",
        answer:
          "Newly formed NGOs that have not yet commenced activities first receive Provisional Registration (valid 3 years) via Form 10A, and must apply for Regular Registration (valid 5 years) via Form 10AB within 6 months of starting activities or 6 months before expiry, whichever is earlier."
      },
      {
        question: "Can an NGO apply for 12A and 80G simultaneously?",
        answer:
          "Yes. Both applications can be filed in parallel on the Income Tax portal so the organisation receives its tax exemption (12AB) and donor deduction approval (80G) together."
      },
      {
        question: "Does a religious trust qualify for 80G registration?",
        answer:
          "Purely religious trusts can obtain Section 12AB registration for their own tax exemption, but cannot obtain Section 80G approval if more than 5% of total income is spent on religious purposes."
      },
      {
        question: "Is NGO Darpan registration mandatory before applying for 12A and 80G?",
        answer:
          "While not technically mandatory for provisional Form 10A, obtaining an NGO Darpan ID is strongly recommended and frequently verified during Form 10AB regular approval and CSR-1 filings."
      },
      {
        question: "What happens if an NGO forgets to file Form 10BD for 80G donors?",
        answer:
          "Failure to file Form 10BD by 31st May attracts a mandatory late fee of ₹200 per day under Section 234G, potential penalty under Section 271K (₹10,000 to ₹1,00,000), and donors will not see the 80G deduction pre-filled in their ITR."
      }
    ]
  },
  {
    slug: "12a-registration",
    title: "12A / 12AB Registration",
    categorySlug: "registrations",
    tagline:
      "Obtain Section 12AB registration so your Trust, Society or Section 8 Company's charitable income is exempt from Income Tax.",
    overview:
      "Without Section 12AB registration, a charitable trust or NGO is taxed like a regular commercial entity on its surplus receipts. Filing Form 10A (provisional) or Form 10AB (regular/renewal) secures formal tax-exempt status under Sections 11 and 12 of the Income Tax Act.",
    overviewParagraphs: [
      "Section 12AB of the Income Tax Act, 1961 (the successor framework to legacy Section 12A/12AA) is the foundational tax-exemption registration for every Public Charitable Trust, Religious Trust, Registered Society and Section 8 Company in India. It entitles the organisation to claim exemption under Sections 11 and 12 on voluntary contributions and income applied towards approved charitable or religious objects.",
      "Without a valid 12AB Unique Registration Number (URN), even genuine donations and grants received by an NGO can be treated as taxable income. Section 12AB also allows the organisation to freely set aside up to 15% of its annual income as a reserve without tax, and accumulate surplus for up to 5 years for specific projects by filing Form 10.",
      "Under recent Finance Act amendments, smaller qualifying trusts (with total income before exemption up to ₹5 crore in each of the preceding two years) benefit from an extended 10-year validity period upon renewal, reducing recurring paperwork."
    ],
    authority: "Income Tax Department — CIT (Exemptions)",
    timeline: "15–30 working days (Provisional); 3–6 months (Regular)",
    benefits: [
      "Exempts income applied towards charitable or religious objects from Income Tax under Sections 11 & 12",
      "Permits 15% unrestricted annual income accumulation for building long-term corpus/reserves",
      "Allows project-specific surplus accumulation for up to 5 years via Form 10",
      "Exempts capital gains on trust property when reinvested in new capital assets under Section 11(1A)",
      "Mandatory gateway for Section 80G approval, FCRA registration and institutional/CSR grants"
    ],
    eligibility: [
      "Registered Public Charitable Trusts, Public Religious Trusts, Societies and Section 8 Companies",
      "Must hold a valid PAN and maintain regular books of accounts",
      "Objects must be non-profit and not structured for private benefit of founders/trustees"
    ],
    documents: [
      "Registered Trust Deed / MOA & AOA / Society Registration Certificate and Entity PAN",
      "KYC (PAN, Aadhaar, address) of all trustees, directors or managing committee members",
      "Audited Balance Sheet and Income & Expenditure Accounts for up to 3 years (for Regular Form 10AB)",
      "Note on charitable activities undertaken with documentary proofs (for Form 10AB)",
      "Existing 12A/12AA/12AB order (if applying for renewal or conversion)"
    ],
    process: [
      {
        step: "Eligibility & Clause Verification",
        detail: "Review governing deed clauses and confirm the exact statutory sub-clause under Form 10A or Form 10AB."
      },
      {
        step: "Income Tax Portal Filing",
        detail: "Prepare and upload Form 10A / 10AB along with certified charter documents, KYC and financials."
      },
      {
        step: "CIT(E) Verification Support",
        detail: "Address any verification notice from CIT (Exemptions) with clear activity and accounting records."
      },
      {
        step: "12AB Order (Form 10AC / 10AD)",
        detail: "Deliver your 16-digit 12AB Unique Registration Number and annual compliance calendar."
      }
    ],
    keyConsiderations: [
      {
        title: "Section 115TD Exit Tax Risk",
        detail: "If a 12AB-registered NGO fails to renew on time, merges with a non-charitable entity, or loses registration due to violations, accreted net assets can face steep exit tax under Section 115TD."
      },
      {
        title: "Specified Investments Under Section 11(5)",
        detail: "Accumulated or surplus funds of a 12AB trust must be parked only in approved Section 11(5) modes (e.g., scheduled bank FDs, post office savings, government securities) — holding prohibited investments can forfeit exemption."
      }
    ],
    customSections: [
      {
        heading: "How Section 11 & 12 Tax Exemption Works in Practice",
        bullets: [
          {
            label: "85% Annual Application Rule",
            text: "At least 85% of the NGO's annual income (excluding specific corpus donations) must be actually spent on charitable objects in India during the financial year."
          },
          {
            label: "15% Free Accumulation",
            text: "Up to 15% of annual income can be retained unconditionally as reserves without attracting tax."
          },
          {
            label: "Shortfall Relief via Form 9A & Form 10",
            text: "If actual spending falls below 85% due to late receipt of funds or a planned multi-year project (like building a school/clinic), filing Form 9A or Form 10 before the statutory due date preserves tax exemption."
          }
        ]
      }
    ],
    postCompliance: [
      "Annual ITR-7 Filing: Must be filed on or before the due date under Section 139(1) to legally claim Section 11/12 exemption.",
      "Form 10B / 10BB Audit: Required when gross receipts exceed basic exemption thresholds.",
      "Timely Renewal: File Form 10AB at least 6 months prior to the expiry of your 5-year (or 10-year small trust) 12AB validity.",
      "Object Modification Reporting: If the Trust Deed or MOA objects are altered, re-application in Form 10AB is required within 30 days."
    ],
    faqs: [
      {
        question: "Does 12AB registration need to be renewed periodically?",
        answer:
          "Yes. Regular 12AB registration is granted for 5 years (or 10 years for qualifying small trusts with income up to ₹5 crore) and must be renewed via Form 10AB at least 6 months before expiry."
      },
      {
        question: "Are corpus donations taxable for a 12AB-registered trust?",
        answer:
          "Voluntary contributions received with a specific written direction from the donor that they form part of the trust corpus are exempt under Section 11(1)(d), provided they are invested in Section 11(5) specified modes."
      },
      {
        question: "Can a newly created trust get 12AB registration before starting activities?",
        answer:
          "Yes. New trusts that have not yet started activities apply via Form 10A for Provisional 12AB Registration (valid for 3 years) and later convert to regular status via Form 10AB."
      },
      {
        question: "What happens if ITR-7 is filed late by a 12AB-registered NGO?",
        answer:
          "Under Section 12A(1)(ba), timely filing of ITR-7 (and Form 10B/10BB where applicable) is a mandatory condition for claiming Section 11/12 exemption; missing the due date can result in loss of exemption for that year."
      }
    ]
  },
  {
    slug: "80g-registration",
    title: "80G Registration",
    categorySlug: "registrations",
    tagline:
      "Enable individual and corporate donors to claim Income Tax deductions on donations made to your NGO under Section 80G.",
    overview:
      "Section 80G approval allows donors contributing to your registered Trust, Society or Section 8 Company to claim a deduction (typically 50%) from their taxable income, significantly increasing donor trust and corporate funding potential.",
    overviewParagraphs: [
      "Section 80G of the Income Tax Act, 1961 grants an approval certificate to eligible charitable Trusts, Societies and Section 8 Companies, allowing individuals, HUFs, firms and companies who donate to the NGO to deduct 50% of their qualifying donation from their gross total income (subject to the 10% adjusted gross total income cap for general charities).",
      "While Section 12AB protects the NGO's own income from tax, Section 80G directly incentivises donors and is treated as a standard hygiene requirement by corporate CSR teams, employee-giving platforms and philanthropic individuals.",
      "To prevent bogus donation claims, the Income Tax Department mandates that every 80G-registered NGO digitally report all donations received during the year in Form 10BD by 31st May and issue system-generated Form 10BE certificates to donors."
    ],
    authority: "Income Tax Department — CIT (Exemptions)",
    timeline: "15–30 working days (Provisional); 3–6 months (Regular)",
    benefits: [
      "Offers individual and corporate donors a direct 50% Income Tax deduction incentive",
      "Boosts fundraising conversions and credibility on donation and CSR portals",
      "Essential prerequisite for corporate CSR partnerships alongside 12AB and Form CSR-1",
      "Clean alignment of donation receipts, donor PAN records and Form 10BD/10BE reporting"
    ],
    eligibility: [
      "Public Charitable Trusts, Societies and Section 8 Companies holding valid Section 12AB registration",
      "Must be strictly charitable and NOT established for the benefit of any particular religious community or caste",
      "Expenditure of a religious nature must not exceed 5% of the organisation's total income in any year",
      "Must maintain separate books of accounts if carrying out any incidental business activity"
    ],
    documents: [
      "Valid Section 12AB Registration Order (Form 10AC/10AD), Trust Deed / MOA and Entity PAN",
      "KYC details (PAN & Aadhaar) of all trustees / directors / governing body members",
      "Activity report, donor list and audited financial statements (for Regular Form 10AB approval)",
      "Undertaking confirming compliance with Section 80G(5) conditions"
    ],
    process: [
      {
        step: "80G Eligibility & Clause Review",
        detail: "Verify 12AB validity and confirm the governing deed contains no disqualifying religious or commercial-diversion clauses."
      },
      {
        step: "Form 10A / 10AB Filing",
        detail: "Submit the Section 80G application online with supporting activity proofs and financial statements."
      },
      {
        step: "CIT(E) Scrutiny Handling",
        detail: "Respond to any clarification notice from CIT (Exemptions) regarding charitable expenditure and donor utilisation."
      },
      {
        step: "80G URN Approval & 10BD Setup",
        detail: "Deliver your 80G approval order (Form 10AC/10AD) and provide a compliant donation receipt format for Form 10BD."
      }
    ],
    keyConsiderations: [
      {
        title: "Old vs New Tax Regime for Donors",
        detail: "Note that individual donors opting for the Old Tax Regime can claim Section 80G deductions (while corporate donors under regular tax rates and CSR programmes still routinely require valid 80G registration as a governance benchmark)."
      },
      {
        title: "₹2,000 Cash Donation Cap",
        detail: "Under Section 80G(5D), donations made in cash exceeding ₹2,000 are NOT eligible for Section 80G deduction. Encourage donors to contribute via UPI, NEFT, cheque or bank transfer."
      }
    ],
    customSections: [
      {
        heading: "Mandatory Annual Donor Reporting: Form 10BD & Form 10BE",
        intro:
          "Obtaining 80G approval comes with a crucial annual compliance that directly affects your donors' tax returns:",
        bullets: [
          {
            label: "Collect Donor KYC on Every Receipt",
            text: "Record every donor's full name, address, PAN (or Aadhaar) and donation mode/type (corpus, specific grant or general) when issuing receipts."
          },
          {
            label: "File Form 10BD by 31st May",
            text: "Upload the consolidated annual statement of donations on the Income Tax portal on or before 31st May following the financial year."
          },
          {
            label: "Issue Form 10BE to Donors",
            text: "Download and share the system-generated Form 10BE certificate with each donor by 31st May — donors need Form 10BE to substantiate their 80G claim."
          },
          {
            label: "Late Fee & Penalty Warning",
            text: "Delayed Form 10BD attracts ₹200/day late fee under Section 234G plus discretionary penalty of ₹10,000 to ₹1,00,000 under Section 271K."
          }
        ]
      }
    ],
    postCompliance: [
      "Form 10BD & Form 10BE: Mandatory annually by 31st May for all donations received during the financial year.",
      "Provisional to Regular Conversion: File Form 10AB within 6 months of starting activities or 6 months before provisional expiry, whichever is earlier.",
      "5-Year Renewal: Renew regular 80G registration via Form 10AB at least 6 months prior to expiry."
    ],
    faqs: [
      {
        question: "Can cash donations qualify for 80G deduction for donors?",
        answer:
          "Only cash donations up to ₹2,000 qualify. Any donation exceeding ₹2,000 must be made via banking channels (UPI, NEFT, RTGS, cheque, card) to be eligible under Section 80G."
      },
      {
        question: "Can an NGO get 80G registration without 12A/12AB?",
        answer:
          "In practice, Section 12AB exemption (or Section 10(23C) approval) is required alongside Section 80G; both can be applied for simultaneously."
      },
      {
        question: "What if we received zero donations during a financial year — do we still need Form 10BD?",
        answer:
          "If zero donations were received, no Form 10BD entries are required to be reported for that year, though regular ITR-7 and 12AB compliances continue."
      },
      {
        question: "Are in-kind donations (food, clothes, equipment) eligible for 80G deduction?",
        answer:
          "No. Under Section 80G, only monetary donations qualify for income tax deduction; donations in kind are excluded."
      }
    ]
  },
  {
    slug: "darpan-registration",
    title: "NGO Darpan Registration (NITI Aayog)",
    categorySlug: "registrations",
    tagline:
      "Obtain your Unique NGO Darpan ID from NITI Aayog — essential for government grants, CSR funding and 12AB/80G/FCRA filings.",
    overview:
      "The NGO Darpan portal managed by NITI Aayog serves as the central interface between Indian Voluntary Organisations/NGOs and government ministries. Obtaining a Unique Darpan ID is mandatory to apply for central/state government grants and is widely required during 12AB, 80G and FCRA processes.",
    overviewParagraphs: [
      "NGO Darpan (ngodarpan.gov.in), administered by NITI Aayog in collaboration with the National Informatics Centre (NIC), is the Government of India's unified registry for Voluntary Organisations (VOs) and Non-Governmental Organisations (NGOs). Registration generates an official Unique ID (e.g., HR/2026/xxxxxxx) that serves as a national identifier across central ministries, state departments and public-sector undertakings.",
      "Having an active NGO Darpan Unique ID is mandatory before applying for any central or state government grant-in-aid scheme, is required during FCRA registration/renewal with the Ministry of Home Affairs, and is routinely requested on Income Tax Form 10A/10AB (12AB/80G) and corporate CSR due-diligence forms."
    ],
    authority: "NITI Aayog (Government of India)",
    timeline: "3–7 working days",
    benefits: [
      "Grants an official NITI Aayog Unique ID recognised across all Central and State Ministries",
      "Mandatory prerequisite for applying to government schemes, grants-in-aid and public partnerships",
      "Strengthens credibility for 12AB/80G approvals, FCRA filings and corporate CSR onboarding",
      "Direct access to ministry-wise grant notifications and online application tracking"
    ],
    eligibility: [
      "Registered Public Charitable Trusts, Registered Societies and Section 8 Companies",
      "Must hold an entity PAN card and have at least 3 key office bearers / trustees / directors with valid PAN and Aadhaar"
    ],
    documents: [
      "NGO PAN card (matching exact name on Registration Certificate)",
      "Registration Certificate / Registered Trust Deed / Section 8 Certificate of Incorporation",
      "PAN card and Aadhaar card of at least 3 executive committee members / trustees / directors (mobile-linked)",
      "Registered office address, key working sectors, operational states and active email/mobile"
    ],
    process: [
      {
        step: "PAN & Office-Bearer KYC Matching",
        detail: "Cross-check exact entity name on PAN vs Registration Certificate and verify PAN/Aadhaar of at least 3 office bearers."
      },
      {
        step: "Darpan Portal Profile Submission",
        detail: "Create the organisation profile, enter governing-body details, select key sectors/districts and upload charter proofs."
      },
      {
        step: "Verification & Unique ID Generation",
        detail: "Complete automated PAN/Aadhaar validations and deliver your official NITI Aayog NGO Darpan Unique ID."
      }
    ],
    keyConsiderations: [
      {
        title: "PAN Name vs Deed Name Mismatch",
        detail: "NGO Darpan validates entity PAN directly with Income Tax records. Even minor spelling differences between your PAN card and Trust Deed/MOA can delay approval — we verify alignment before filing."
      },
      {
        title: "Minimum 3 Office Bearers Required",
        detail: "The portal requires PAN and Aadhaar details of at least 3 key members (e.g., President/Managing Trustee, Secretary, Treasurer). For a 2-director Section 8 Company, an additional member/office bearer can be listed."
      }
    ],
    customSections: [
      {
        heading: "Where Is Your NGO Darpan Unique ID Used?",
        bullets: [
          {
            label: "Central & State Government Grants",
            text: "Mandatory identifier when applying for funding from ministries such as Women & Child Development, Social Justice, Education, Health or Skill Development."
          },
          {
            label: "FCRA Registration & Prior Permission",
            text: "The Ministry of Home Affairs requires a valid NGO Darpan ID linked to entity and office-bearer PAN/Aadhaar for FCRA applications."
          },
          {
            label: "12AB, 80G & Corporate CSR Due Diligence",
            text: "Quoted on Form 10A/10AB and verified by corporate CSR committees during NGO empanelment."
          }
        ]
      }
    ],
    postCompliance: [
      "Profile Updates: Keep trustee/director changes, office address, FCRA details and annual grant/source-of-funds disclosures updated on the Darpan portal.",
      "No Annual Renewal Fee: NGO Darpan registration has lifetime validity once allotted, provided profile particulars remain current."
    ],
    faqs: [
      {
        question: "Can an unregistered charitable group or informal club apply for NGO Darpan?",
        answer:
          "No. The organisation must first be legally registered as a Trust, Society or Section 8 Company and hold its own PAN card."
      },
      {
        question: "Is there any government fee or annual renewal required for NGO Darpan?",
        answer:
          "No. NITI Aayog does not charge a registration fee and the Unique ID does not expire, though you must update your governing body and grant details whenever changes occur."
      },
      {
        question: "Can the same individual be listed as an office bearer in more than one NGO on Darpan?",
        answer:
          "Yes, an individual's PAN/Aadhaar can appear across multiple registered NGOs where they genuinely serve as a trustee or director."
      },
      {
        question: "Does NGO Darpan registration grant tax exemption to our NGO?",
        answer:
          "No. NGO Darpan is a government registry ID; for Income Tax exemption and donor deductions, you must separately obtain Section 12AB and Section 80G registrations."
      }
    ]
  },
  {
    slug: "digital-signature",
    title: "Digital Signature Certificate (Class-3 DSC)",
    categorySlug: "registrations",
    tagline:
      "Procure Class-3 Signing or Signing + Encryption DSC USB tokens for MCA, Income Tax, GST, DGFT, EPFO and e-Tendering.",
    overview:
      "A Class-3 Digital Signature Certificate (DSC) issued by a CCA-licensed Certifying Authority serves as the legally valid electronic equivalent of a handwritten signature under the Information Technology Act, 2000. It is mandatory for company/LLP incorporations, ROC filings, ITR-6, DGFT/ICEGATE and government e-tenders.",
    overviewParagraphs: [
      "A Digital Signature Certificate (DSC) is a cryptographically secure electronic key issued by a Certifying Authority licensed by the Controller of Certifying Authorities (CCA), Government of India, under the Information Technology Act, 2000. Following CCA's discontinuance of Class-2 certificates, Class-3 DSC is now the single universal standard for all statutory and commercial e-filings in India.",
      "Stored safely inside a password-protected FIPS-compliant USB crypto token (such as ePass2003 or ProxKey), a Class-3 DSC authenticates the identity of directors, designated partners, proprietors and authorised signatories on MCA V3, Income Tax, GST, EPFO, DGFT, ICEGATE, TRACES and government e-procurement portals.",
      "Issuance is completely paperless for Indian residents using Aadhaar/PAN eKYC and a short 30-second mobile/webcam video verification, typically completing within a few hours."
    ],
    authority: "CCA-Licensed Certifying Authorities (Government of India)",
    timeline: "1–2 working days (same-day eKYC approval + token delivery)",
    benefits: [
      "Universal acceptance across MCA V3, Income Tax, GST, TRACES, EPFO, DGFT, ICEGATE and GeM/e-Tendering",
      "Fast, completely paperless Aadhaar/PAN eKYC and 30-second video verification",
      "Available in 2-year or 3-year validity on secure FIPS 140-2 Level-2 USB crypto tokens",
      "Legally valid and tamper-evident electronic authentication under the IT Act, 2000",
      "Also available for foreign nationals / NRI directors using apostilled passport and address proofs"
    ],
    eligibility: [
      "Company Directors, LLP Designated Partners, Proprietors and Authorised Signatories",
      "Individuals required to e-verify audited ITRs, ITR-5/ITR-6 or MCA V3 forms",
      "Businesses participating in GeM, CPPP or state government e-tenders",
      "Foreign national directors of Indian companies/subsidiaries"
    ],
    documents: [
      "PAN card and Aadhaar card (linked to active mobile number for paperless eKYC)",
      "Active personal email ID and mobile number for OTP verification",
      "Short online video verification (30 seconds via smartphone or laptop)",
      "For Organisation / e-Tender DSC: Entity GST/COI/Partnership Deed and Authorisation Letter",
      "For Foreign Nationals: Notarised/apostilled Passport, overseas address proof and photograph"
    ],
    process: [
      {
        step: "DSC Variant & Validity Selection",
        detail: "Confirm Class-3 Signing vs Signing + Encryption (Combo), Individual vs Organisation, and 2-year or 3-year validity."
      },
      {
        step: "Paperless eKYC & Video Verification",
        detail: "Complete OTP verification and a quick 30-second video confirmation from your phone or computer."
      },
      {
        step: "Token Download & Portal Registration",
        detail: "Download the approved certificate onto a secure USB crypto token (or reuse your existing compatible token) and guide MCA V3 / Income Tax / GST portal association."
      }
    ],
    keyConsiderations: [
      {
        title: "Reusing Your Existing USB Token",
        detail: "If you already own a working ePass2003 or ProxKey USB token from an expired DSC, a renewed Class-3 DSC can be downloaded onto the same token without buying new hardware."
      },
      {
        title: "MCA V3 Role Association",
        detail: "On the MCA V3 portal, after obtaining a new or renewed DSC, the director must register/associate the DSC under their MCA V3 Business User profile before signing e-forms."
      }
    ],
    customSections: [
      {
        heading: "Which Type of Class-3 DSC Do You Need?",
        bullets: [
          {
            label: "Class-3 Individual — Signing Only",
            text: "Sufficient for MCA/ROC company & LLP filings, Income Tax (ITR-5/ITR-6/Audit), GST returns, TRACES Form 16/16A signing and EPFO."
          },
          {
            label: "Class-3 Individual / Organisation — Combo (Signing + Encryption)",
            text: "Mandatory for Government e-Tendering (CPPP, GeM, Railways, State e-Procurement), ICEGATE customs filings and encrypted bid submissions."
          },
          {
            label: "DGFT / IEC Specific DSC",
            text: "Specialised organisation-linked DSC used by exporters and importers on the DGFT portal for IEC, RCMC and export-incentive applications."
          },
          {
            label: "Foreign National Class-3 DSC",
            text: "Issued to overseas directors of Indian subsidiaries or joint ventures using notarised/apostilled passport and overseas address proof."
          }
        ]
      }
    ],
    postCompliance: [
      "Renewal Before Expiry: Renew your Class-3 DSC 7–10 days before its 2-year or 3-year expiry date so MCA/ITR/GST filings are never blocked.",
      "Re-Register on Portals: After renewal, re-register the fresh DSC on MCA V3, Income Tax, GST and TRACES portals."
    ],
    faqs: [
      {
        question: "What is the difference between Signing DSC and Combo (Signing + Encryption) DSC?",
        answer:
          "A Signing DSC is sufficient for MCA, Income Tax, GST and EPFO filings. A Combo (Signing + Encryption) DSC adds an encryption key required for government e-tendering, e-procurement and ICEGATE."
      },
      {
        question: "Is Class-2 DSC still available for company or tax filings?",
        answer:
          "No. The Controller of Certifying Authorities (CCA) discontinued Class-2 DSCs; Class-3 DSC is now the mandatory standard for all MCA, Income Tax, GST and e-tender filings."
      },
      {
        question: "Can a DSC be stored on my laptop instead of a USB token?",
        answer:
          "No. Under CCA security rules, Class-3 DSCs must be downloaded and stored strictly inside a FIPS-compliant hardware USB crypto token."
      },
      {
        question: "How long does it take to get a new Class-3 DSC?",
        answer:
          "Once Aadhaar/PAN eKYC and video verification are completed, approval usually takes a few hours, after which the certificate is loaded onto your USB token."
      }
    ]
  },
  {
    slug: "udyam-registration",
    title: "Udyam (MSME) Registration",
    categorySlug: "registrations",
    tagline:
      "Register your Micro, Small or Medium Enterprise with the Ministry of MSME to unlock priority lending, tender preferences and delayed-payment protection.",
    overview:
      "Udyam Registration is the official Government of India MSME registration linked with PAN, Aadhaar and GST/ITR data. It classifies your business as a Micro, Small or Medium Enterprise based on investment in plant/machinery and annual turnover, granting lifetime validity and access to key MSME protections including Section 43B(h) 45-day payment protection.",
    overviewParagraphs: [
      "Udyam Registration, issued by the Ministry of Micro, Small and Medium Enterprises (MSME) under the MSMED Act, 2006, replaced the legacy Udyog Aadhaar Memorandum (UAM) and EM-II systems. It allots a permanent, QR-verified 19-character Udyam Registration Number (URN) directly integrated with Income Tax (PAN/ITR) and GSTN databases.",
      "Beyond serving as an official government business proof (widely accepted by banks for opening proprietorship current accounts), Udyam Registration unlocks concrete financial and legal advantages — including collateral-free CGTMSE loans, interest subventions, EMD waivers in government tenders, and statutory protection against delayed buyer payments under Section 15 of the MSMED Act and Section 43B(h) of the Income Tax Act."
    ],
    authority: "Ministry of Micro, Small and Medium Enterprises (MSME)",
    timeline: "1–3 working days",
    benefits: [
      "Statutory 45-day buyer payment protection reinforced by Income Tax Section 43B(h) for Micro & Small enterprises",
      "Access to collateral-free bank credit under CGTMSE and priority-sector lending interest concessions",
      "Exemption from Earnest Money Deposit (EMD) and prior-experience relaxations in government/PSU tenders",
      "50% rebate on government Trademark and Patent filing fees for registered MSMEs",
      "Lifetime permanent validity with automatic annual investment/turnover syncing via PAN & GST",
      "Widely accepted business identity proof for opening current bank accounts"
    ],
    eligibility: [
      "Proprietorships, Partnership Firms, LLPs, Private Limited Companies, OPCs, HUFs and Cooperative Societies",
      "Enterprises engaged in manufacturing, service delivery, or wholesale/retail trading within prescribed MSME limits",
      "Requires Aadhaar of proprietor / managing partner / authorised director and entity PAN"
    ],
    documents: [
      "Aadhaar card of proprietor / managing partner / authorised director (linked to active mobile for OTP)",
      "PAN card of the enterprise and GSTIN (mandatory if the entity is liable for GST registration)",
      "Business bank account number and IFSC code",
      "Business premises address, date of commencement and employee headcount",
      "Accurate NIC 2008 5-digit activity codes covering your manufacturing, service or trading activities"
    ],
    process: [
      {
        step: "MSME Tier & NIC Code Mapping",
        detail: "Verify Micro, Small or Medium classification and select precise 5-digit NIC 2008 codes matching your actual operations (important for Section 43B(h) & tenders)."
      },
      {
        step: "Aadhaar OTP & PAN/GST Validation",
        detail: "Complete Aadhaar authentication on the official Udyam portal and link entity PAN, ITR and GST records."
      },
      {
        step: "Udyam Certificate Issuance",
        detail: "Generate and deliver your permanent QR-coded Udyam Registration Certificate."
      }
    ],
    keyConsiderations: [
      {
        title: "One Enterprise = One Udyam Registration",
        detail: "Multiple branches, factories or activities under the same PAN are added under a single Udyam Registration — do not apply for duplicate Udyam numbers for the same PAN."
      },
      {
        title: "Traders vs Manufacturers/Service Providers",
        detail: "Retail and wholesale traders can register on Udyam for priority-sector bank lending benefits, but note that MSMED Act delayed-payment remedies and Income Tax Section 43B(h) apply specifically to Micro and Small manufacturers and service providers."
      }
    ],
    customSections: [
      {
        heading: "Revised MSME Classification Limits (Composite Criteria)",
        intro:
          "An enterprise is classified as Micro, Small or Medium based on BOTH its investment in plant & machinery/equipment AND its annual net turnover (exports are excluded from turnover):",
        bullets: [
          {
            label: "Micro Enterprise",
            text: "Investment in plant & machinery/equipment up to ₹2.5 crore AND annual turnover up to ₹10 crore."
          },
          {
            label: "Small Enterprise",
            text: "Investment in plant & machinery/equipment up to ₹25 crore AND annual turnover up to ₹100 crore."
          },
          {
            label: "Medium Enterprise",
            text: "Investment in plant & machinery/equipment up to ₹125 crore AND annual turnover up to ₹500 crore."
          }
        ]
      },
      {
        heading: "How Section 43B(h) Protects Micro & Small Enterprises",
        intro:
          "Under Section 43B(h) of the Income Tax Act (read with Section 15 of the MSMED Act), corporate and business buyers face tax disallowance if they delay payments to registered Micro and Small suppliers:",
        bullets: [
          {
            label: "15-Day / 45-Day Statutory Payment Limit",
            text: "Buyers must settle invoices within 15 days (if no written credit agreement exists) or within a maximum of 45 days (if agreed in writing)."
          },
          {
            label: "Strong Incentive for Timely Collections",
            text: "Quoting your Udyam Registration Number and Micro/Small status on every invoice encourages corporate buyers to prioritise your payments before 31st March."
          }
        ]
      }
    ],
    postCompliance: [
      "No Annual Renewal Fee: Udyam Registration has lifetime validity; investment and turnover figures auto-update annually from your filed ITR and GST returns.",
      "Update Changes Promptly: Update the Udyam portal whenever you add a new business address, bank account, GSTIN or new NIC business activity."
    ],
    faqs: [
      {
        question: "Are wholesale and retail traders eligible for Udyam Registration?",
        answer:
          "Yes. Retail and wholesale traders can obtain Udyam Registration for priority-sector lending benefits, though Section 43B(h) and MSME Samadhaan delayed-payment remedies apply specifically to Micro and Small manufacturers and service providers."
      },
      {
        question: "Is GST registration mandatory to apply for Udyam Registration?",
        answer:
          "No. Businesses that are exempt from GST registration under the CGST Act can obtain Udyam Registration using only Aadhaar and PAN."
      },
      {
        question: "Does an old Udyog Aadhaar Memorandum (UAM) still work?",
        answer:
          "No. Legacy Udyog Aadhaar (UAM) certificates have been discontinued — enterprises must migrate/register afresh on the Udyam portal to retain MSME benefits."
      },
      {
        question: "Can a newly started business with zero turnover register on Udyam?",
        answer:
          "Yes. Newly established businesses without a prior ITR can register on a self-declaration basis and start enjoying MSME benefits immediately."
      }
    ]
  }
];
