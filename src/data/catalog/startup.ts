import type { CatalogCategory, CatalogService } from "./types";

export const startupCategory: CatalogCategory = {
  slug: "startup",
  label: "Startup",
  heading: "Business & Startup Registration Services",
  description:
    "Choose the right legal structure for your venture and register it smoothly with end-to-end Chartered Accountant guidance — from Proprietorships and Partnerships to Private Limited Companies, LLPs, Section 8 organisations and Indian Subsidiaries.",
  dropdownColumns: 1,
  faqs: [
    {
      question: "Which business structure should I choose for my startup in India?",
      answer:
        "The ideal structure depends on the number of founders, funding plans, liability tolerance and compliance budget. Solo small businesses often start as a Proprietorship or OPC; professional or co-founder ventures looking for limited liability with lighter compliance prefer an LLP; and growth-oriented startups planning to raise equity funding choose a Private Limited Company.",
    },
    {
      question: "Can a single person register a company in India?",
      answer:
        "Yes. A single resident Indian entrepreneur can incorporate a One Person Company (OPC) under the Companies Act, 2013, gaining limited liability and a separate legal identity while remaining the sole shareholder.",
    },
    {
      question: "How long does company or LLP incorporation typically take?",
      answer:
        "Once KYC and address documents are ready, DSC issuance, name reservation and MCA incorporation filings typically complete within 7 to 12 working days, subject to Ministry of Corporate Affairs processing times.",
    },
    {
      question: "Can I convert a Proprietorship or Partnership into a Private Limited Company later?",
      answer:
        "Yes. Businesses frequently start as a Proprietorship or Partnership and later convert into an LLP or Private Limited Company as revenue, team size or investor requirements grow.",
    },
  ],
};

export const startupServices: CatalogService[] = [
  {
    slug: "proprietorship",
    title: "Proprietorship Registration",
    categorySlug: "startup",
    tagline:
      "The simplest business structure in India for solo founders, freelancers, traders and local service providers.",
    overview:
      "A Sole Proprietorship is owned, managed and controlled by a single individual. While there is no separate central incorporation certificate for a proprietorship, it is established through statutory business registrations such as Udyam (MSME), GST registration, or Shop & Establishment Act registration, enabling you to open a current bank account and operate formally.",
    overviewParagraphs: [
      "A Sole Proprietorship is the oldest and most straightforward form of business organisation in India, owned and operated by a single individual. Unlike a Private Limited Company or an LLP, there is no central Ministry of Corporate Affairs (MCA) incorporation for a proprietorship — the proprietor and the business are treated as a single legal person under Indian law.",
      "To operate formally under a trade name, issue compliant invoices and open a dedicated business current account with an Indian bank, a proprietorship establishes its legal identity through government registrations such as Udyam (MSME) Registration, GST Registration (where applicable), or State Shop & Establishment Act Registration (or a CA Certificate where accepted by the bank).",
      "Because it carries minimal setup formalities and zero ROC annual filings, a Sole Proprietorship is widely preferred by freelancers, consultants, independent professionals, local retailers, small manufacturers and early-stage solo founders testing a business idea before scaling into an OPC, LLP or Private Limited Company."
    ],
    authority: "Udyam (MSME) / GSTN / State Shop & Establishment Authority",
    timeline: "3–7 working days",
    benefits: [
      "Fastest business structure to launch with minimal documentation and zero MCA incorporation formalities",
      "100% operational control and profit ownership retained by the sole founder without board resolutions",
      "No mandatory ROC annual filings or statutory audit unless Income Tax Section 44AB turnover limits are crossed",
      "Simple taxation — business income is reported directly in the proprietor's individual ITR (ITR-3 or ITR-4)",
      "Access to presumptive taxation under Section 44AD (business) or Section 44ADA (specified professionals)",
      "Straightforward current bank account opening using Udyam, GST or Shop & Establishment certificates"
    ],
    eligibility: [
      "Any Indian resident individual above 18 years of age holding a valid PAN and Aadhaar",
      "Solo entrepreneurs, consultants, freelancers, e-commerce sellers, retailers and service providers",
      "A single individual can operate under their own name or adopt a distinct trade name (subject to trademark availability)",
      "Valid business premises address in India — owned or rented (a residential address is permitted with utility proof and NOC)",
      "Note: Non-Resident Indians (NRIs) generally cannot start a new proprietorship in India without specific RBI permission"
    ],
    documents: [
      "PAN card and Aadhaar card of the proprietor (with Aadhaar linked to an active mobile number for OTP)",
      "Recent passport-size photograph, active email ID and mobile number",
      "Personal savings bank account details / cancelled cheque (for initial portal linkage)",
      "Business premises address proof — latest electricity, water or municipal utility bill (within 2 months)",
      "Rent agreement / lease deed and signed No Objection Certificate (NOC) from the property owner (if rented or family-owned)",
      "Brief description of business activities, HSN/SAC or NIC codes and chosen trade name"
    ],
    process: [
      {
        step: "Structure & Registration Mapping",
        detail: "Evaluate your turnover projection, state rules, B2B/B2C model and bank requirements to pick the right combination of Udyam, GST and/or Shop Act registration."
      },
      {
        step: "KYC & Premises Verification",
        detail: "Review PAN, Aadhaar, trade name and premises utility/NOC documents upfront to prevent portal rejections or GST REG-03 clarifications."
      },
      {
        step: "Statutory Portal Filings",
        detail: "Submit applications on the official Udyam portal, GST portal (Form REG-01) and/or State Labour portal with Aadhaar authentication."
      },
      {
        step: "Certificate Delivery",
        detail: "Track ARN/application status, resolve any officer queries and deliver your approved Udyam, GST and/or Shop Act certificates."
      },
      {
        step: "Current Bank Account & Compliance Briefing",
        detail: "Provide bank-ready registration documents to open your proprietorship current account and brief you on ITR/GST filing cycles."
      }
    ],
    keyConsiderations: [
      {
        title: "Unlimited Personal Liability",
        detail: "Because a proprietorship has no separate legal identity from its owner, business debts and legal claims extend to the proprietor's personal assets. If liability protection matters, consider an OPC or LLP."
      },
      {
        title: "No Equity Fundraising or Co-Founders",
        detail: "A proprietorship cannot issue shares to investors or add partners. You can, however, start as a proprietorship and convert into an LLP or Private Limited Company later as you scale."
      },
      {
        title: "Opening a Current Bank Account",
        detail: "RBI KYC norms generally require two official proofs of business existence (such as Udyam + GST Certificate, or Udyam + Shop Act / CA Certificate) to open a current account in the trade name."
      },
      {
        title: "Taxation & Presumptive Schemes",
        detail: "Profits are taxed at individual slab rates. Eligible small businesses (Sec 44AD) and professionals (Sec 44ADA) can simplify bookkeeping and tax filings using presumptive taxation."
      }
    ],
    customSections: [
      {
        heading: "Essential Registrations & Licenses for a Sole Proprietorship",
        intro:
          "Because there is no single central incorporation certificate for a proprietorship, your business identity is established through the statutory registrations relevant to your operations:",
        bullets: [
          {
            label: "Udyam (MSME) Registration",
            text: "Official Ministry of MSME registration granting a permanent URN, bank account proof, priority lending eligibility and 45-day buyer payment protection under Section 43B(h)."
          },
          {
            label: "GST Registration",
            text: "Mandatory if aggregate turnover crosses ₹40 lakh (goods) or ₹20 lakh (services), or if you sell inter-state or on e-commerce platforms — also widely preferred voluntarily by B2B proprietors."
          },
          {
            label: "Shop & Establishment Act Registration",
            text: "State labour department registration for commercial shops and offices, commonly used alongside Udyam to open a current bank account."
          },
          {
            label: "Current Bank Account in Trade Name",
            text: "RBI KYC guidelines generally require two official business proofs (e.g., Udyam + GST Certificate, or Udyam + Shop Act) to open a dedicated current account in your business trade name."
          }
        ]
      },
      {
        heading: "Limitations of a Sole Proprietorship",
        intro:
          "Before choosing a proprietorship, it is important to weigh its structural trade-offs against an OPC, LLP or Private Limited Company:",
        bullets: [
          {
            label: "No Separate Legal Identity",
            text: "The proprietor and the business are legally the same person — business liabilities and creditor claims can extend to the owner's personal assets."
          },
          {
            label: "Restricted Capital Raising",
            text: "A proprietorship cannot issue equity shares to angel investors or VCs and relies primarily on personal capital or bank credit."
          },
          {
            label: "No Perpetual Succession",
            text: "The business legally ceases or requires fresh transfer upon the death or incapacity of the proprietor, unlike a corporate entity."
          }
        ]
      },
      {
        heading: "How to Convert a Sole Proprietorship into a Private Limited Company or LLP",
        intro:
          "Many founders start as a Sole Proprietorship to validate demand and later convert into a Private Limited Company or LLP once revenue, team size or investor interest grows. Under Section 47(xiv) of the Income Tax Act, conversion into a Private Limited Company can even be structured tax-neutrally when statutory conditions are satisfied:",
        bullets: [
          {
            label: "Step 1 — Incorporate the New Company or LLP",
            text: "Register the new Private Limited Company (SPICe+) or LLP (FiLLiP) with the proprietor as a promoter/director and include a specific takeover clause in the MOA or LLP Agreement."
          },
          {
            label: "Step 2 — Execute a Business Transfer / Takeover Agreement",
            text: "Transfer all assets and liabilities of the proprietorship to the new company or LLP at book value through a formal takeover agreement."
          },
          {
            label: "Step 3 — Satisfy Section 47(xiv) Tax-Neutrality Conditions (for Company)",
            text: "Ensure all assets and liabilities are transferred, the proprietor receives only equity shares as consideration, and the proprietor holds at least 50% voting power in the new company for 5 years."
          },
          {
            label: "Step 4 — Transition GST, Bank Accounts & Contracts",
            text: "Obtain a fresh GSTIN for the new PAN, transfer unutilised GST Input Tax Credit via Form GST ITC-02, open the new corporate bank account and novate customer/vendor agreements."
          }
        ]
      }
    ],
    postCompliance: [
      "Income Tax Return (ITR-3 or ITR-4): Mandatory annually by 31st July (or 31st October if Section 44AB tax audit applies).",
      "GST Returns (if GST-registered): Monthly or quarterly GSTR-1 and GSTR-3B filings — even for NIL sales periods — to avoid late fees and GSTIN cancellation.",
      "TDS Compliance: If liable for tax audit in the preceding year, deduct TDS on applicable vendor/rent/professional payments, obtain TAN and file quarterly TDS returns.",
      "Books of Accounts & Tax Audit: Maintain proper books under Section 44AA; statutory tax audit under Section 44AB applies when turnover crosses ₹1 crore (or ₹10 crore where cash receipts/payments stay within 5%).",
      "Advance Tax: Pay quarterly advance tax instalments (15 Jun, 15 Sep, 15 Dec, 15 Mar) if annual tax liability exceeds ₹10,000."
    ],
    faqs: [
      {
        question: "Is a separate PAN required for a Sole Proprietorship?",
        answer:
          "No. A proprietorship does not have a separate legal identity from its owner, so the proprietor's personal PAN is used for all tax filings, GST registrations and current bank accounts."
      },
      {
        question: "Is GST registration mandatory for every proprietorship?",
        answer:
          "GST registration is mandatory if your aggregate turnover exceeds the applicable threshold (₹40 lakh for goods / ₹20 lakh for services in most states), if you make inter-state taxable supplies, or if you sell through e-commerce marketplaces. Otherwise, you can register voluntarily for B2B credibility."
      },
      {
        question: "Can I register a proprietorship using my residential home address?",
        answer:
          "Yes. Freelancers, consultants and online sellers routinely register proprietorships from a residential address using a recent electricity bill along with an owner NOC (or rent agreement if rented)."
      },
      {
        question: "How many people can own a Sole Proprietorship?",
        answer:
          "Only one individual can own a Sole Proprietorship, though the proprietor can hire any number of employees or contractors."
      },
      {
        question: "Can a proprietorship be converted into an LLP or Private Limited Company later?",
        answer:
          "Yes. Businesses frequently start as a proprietorship and later transition into an LLP or Private Limited Company when adding co-founders, limiting personal liability or raising external capital."
      }
    ]
  },
  {
    slug: "partnership",
    title: "Partnership Firm Registration",
    categorySlug: "startup",
    tagline:
      "Form a legally structured Partnership Firm with a comprehensive Partnership Deed, PAN and Registrar of Firms registration.",
    overview:
      "A Partnership Firm is governed by the Indian Partnership Act, 1932, and is formed by two or more individuals who agree to share the profits and responsibilities of a business. Drafting a clear Partnership Deed and registering the firm with the Registrar of Firms protects partner rights, clarifies profit-sharing ratios, and allows the firm to enforce contractual claims.",
    overviewParagraphs: [
      "A Partnership Firm in India is governed by the Indian Partnership Act, 1932, and comes into existence when two or more individuals agree to carry on a lawful business together and share its profits and losses. The rights, duties, capital contributions, remuneration, interest on capital and exit rules among partners are documented in a written Partnership Deed executed on stamp paper.",
      "While registering the firm with the State Registrar of Firms (ROF) is technically optional under the Act, Section 69 places severe legal disabilities on unregistered firms — an unregistered partnership cannot file a civil suit against third parties or even against its own partners to enforce contractual rights. Registering with the ROF gives the firm formal legal standing.",
      "Partnership Firms remain popular among family businesses, retail/wholesale traders, small manufacturers and service ventures that want shared ownership, a separate firm PAN and simpler compliance than a company — without needing MCA annual filings."
    ],
    authority: "State Registrar of Firms (ROF) & Income Tax Department",
    timeline: "7–15 working days",
    benefits: [
      "Clear written Partnership Deed preventing partner disputes over profit shares, capital and exit terms",
      "Separate firm PAN, TAN and dedicated current bank account distinct from individual partners",
      "Registered firms gain full legal standing under Section 69 to enforce contracts and sue third parties",
      "Tax-deductible partner remuneration and interest on capital (up to 12% p.a.) within Section 40(b) limits",
      "No annual MCA / ROC filings required — significantly lighter ongoing compliance than companies or LLPs",
      "Flexible internal governance and easy admission or retirement of partners via a supplementary deed"
    ],
    eligibility: [
      "Minimum 2 partners and maximum 50 partners (as per Section 464 of the Companies Act, 2013)",
      "All partners must be competent natural persons (18+ years of age, sound mind); minors may only be admitted to benefits of partnership",
      "A lawful commercial objective agreed upon by all partners",
      "A valid principal place of business in India with verifiable address proof",
      "A distinct firm name that does not conflict with existing trademarks or prohibited words"
    ],
    documents: [
      "PAN card and Aadhaar card of all partners",
      "Latest residential address proof and passport-size photographs of all partners",
      "Partnership Deed drafted and executed on applicable state stamp paper, signed by all partners and witnesses",
      "Proof of principal place of business (latest electricity/utility bill)",
      "Rent agreement / lease deed and owner NOC (if premises are leased or owned by a partner/family member)",
      "Capital contribution, profit-sharing ratio and partner remuneration/interest clauses"
    ],
    process: [
      {
        step: "Commercial & Tax Structuring",
        detail: "Finalise firm name, business objects, capital contributions, profit-sharing ratios, working-partner remuneration and Section 40(b) interest terms."
      },
      {
        step: "Partnership Deed Drafting & Execution",
        detail: "Draft a legally sound Partnership Deed, arrange state-appropriate stamp paper, execution by partners and notarisation/witnessing."
      },
      {
        step: "Firm PAN & TAN Allotment",
        detail: "Apply for the Partnership Firm's separate PAN (and TAN where TDS applies) with the Income Tax Department."
      },
      {
        step: "Registrar of Firms (Form 1) Filing",
        detail: "Submit Form 1 along with the executed deed, affidavits and premises proof to the State Registrar of Firms to obtain the Registration Certificate."
      },
      {
        step: "GST, Udyam & Current Account Readiness",
        detail: "Assist with optional/mandatory GST or Udyam registration and deliver the complete document set for bank current account opening."
      }
    ],
    keyConsiderations: [
      {
        title: "Registered vs Unregistered Partnership",
        detail: "An unregistered firm can still obtain a PAN and GSTIN, but under Section 69 of the Partnership Act it cannot sue customers, vendors or co-partners in court to recover dues. ROF registration removes this legal barrier."
      },
      {
        title: "Unlimited Joint & Several Liability",
        detail: "Every partner is jointly and severally liable for the firm's debts to the full extent of their personal assets. If your business carries commercial credit or litigation risk, an LLP offers limited liability."
      },
      {
        title: "Income Tax Rate & Section 40(b) Deductions",
        detail: "A Partnership Firm is taxed at a flat 30% (plus applicable surcharge and 4% cess) on net taxable profits after deducting allowable working-partner remuneration and up to 12% interest on capital — provided both are expressly authorised in the Partnership Deed."
      },
      {
        title: "Continuity on Partner Exit",
        detail: "Unless the deed includes continuation clauses, the death, insolvency or retirement of a partner can dissolve the partnership. Well-drafted succession and buyout clauses protect business continuity."
      }
    ],
    customSections: [
      {
        heading: "Types of Partnership Firms in India",
        intro:
          "Under the Indian Partnership Act, 1932, partnership firms are classified based on duration, scope of business and registration status:",
        bullets: [
          {
            label: "Partnership at Will",
            text: "Formed without any fixed duration or expiry date. It continues for as long as the partners wish and can be dissolved by any partner giving written notice to all other partners."
          },
          {
            label: "Particular Partnership",
            text: "Created for a single specific project, venture or fixed time period (such as a joint construction project or event). It automatically dissolves once that venture or period concludes."
          },
          {
            label: "General Partnership",
            text: "The standard partnership structure where every partner participates in management and carries unlimited joint and several liability for the firm's obligations."
          },
          {
            label: "Registered vs Unregistered Partnership Firm",
            text: "A Registered Firm is recorded with the State Registrar of Firms (ROF) and holds full legal standing to sue third parties; an Unregistered Firm operates solely on a Partnership Deed but faces legal restrictions under Section 69."
          },
          {
            label: "Limited Liability Partnership (LLP)",
            text: "A distinct corporate structure governed by the LLP Act, 2008 (not the 1932 Act) that limits each partner's liability to their agreed capital contribution."
          }
        ]
      },
      {
        heading: "Key Clauses Every Partnership Deed Must Contain",
        intro:
          "A well-drafted Partnership Deed is both your internal governance rulebook and the legal basis for claiming partner salary/interest deductions under Income Tax Section 40(b):",
        bullets: [
          {
            label: "Name, Principal Office & Business Objects",
            text: "Exact firm name, registered address and clear scope of commercial activities."
          },
          {
            label: "Capital Contribution & Profit-Sharing Ratio",
            text: "Initial and future capital contributed by each partner and the exact percentage in which profits and losses are shared."
          },
          {
            label: "Working-Partner Remuneration & Interest on Capital",
            text: "Explicit authorisation and formula for partner salary/remuneration and interest on capital (up to 12% p.a.) — mandatory for tax deductibility under Section 40(b)."
          },
          {
            label: "Banking Authority, Admission, Retirement & Dispute Resolution",
            text: "Bank signing powers, goodwill valuation on partner exit, continuation on demise and arbitration clauses."
          }
        ]
      },
      {
        heading: "Consequences of Not Registering a Partnership Firm (Section 69)",
        intro:
          "Although an unregistered firm is not illegal, Section 69 of the Indian Partnership Act, 1932 imposes major practical disabilities:",
        bullets: [
          {
            label: "No Right to Sue Third Parties",
            text: "An unregistered firm cannot file a civil suit against a customer, vendor or debtor to recover unpaid invoices or enforce contracts."
          },
          {
            label: "No Right to Sue Co-Partners",
            text: "A partner of an unregistered firm cannot file a suit against the firm or other partners to enforce rights arising from the Partnership Deed (except for dissolution and accounts)."
          },
          {
            label: "No Set-Off Claim Above ₹100",
            text: "If a third party sues the unregistered firm, the firm cannot claim a legal set-off exceeding ₹100 in court."
          }
        ]
      }
    ],
    postCompliance: [
      "Annual ITR-5 Filing: Mandatory for every Partnership Firm regardless of profit, loss or NIL turnover — due by 31st July (non-audit) or 31st October (if Section 44AB tax audit applies).",
      "Tax Audit (Section 44AB): Mandatory if business turnover exceeds ₹1 crore (₹10 crore if cash receipts/payments stay within 5%) or professional gross receipts exceed ₹50 lakh.",
      "GST Returns (if registered): Monthly or quarterly GSTR-1 and GSTR-3B filings and annual GSTR-9 where turnover exceeds ₹2 crore.",
      "TDS Returns: Quarterly Form 24Q/26Q filings if the firm is liable to deduct TDS.",
      "Deed Amendments: Any change in partners, profit ratio or principal office must be documented via a Supplementary Deed and intimated to the Registrar of Firms."
    ],
    faqs: [
      {
        question: "Is registering a Partnership Firm with the Registrar of Firms mandatory?",
        answer:
          "Registration is optional under the Partnership Act, 1932, but strongly recommended — under Section 69, an unregistered firm cannot file a civil suit against third parties or partners to enforce contractual rights."
      },
      {
        question: "How is a Partnership Firm taxed in India?",
        answer:
          "A Partnership Firm is taxed as a separate entity under the Income Tax Act at a flat 30% plus applicable surcharge and 4% cess (filed via ITR-5). Partner remuneration and interest on capital (up to 12% p.a.) are deductible subject to Section 40(b) limits and explicit clauses in the Partnership Deed."
      },
      {
        question: "What is the key difference between a Partnership Firm and an LLP?",
        answer:
          "In a Partnership Firm, partners have unlimited personal liability and the firm is registered at the state level with no annual MCA filings. In an LLP, partners enjoy limited liability and the entity is centrally regulated by the MCA with mandatory Form 8 and Form 11 annual filings."
      },
      {
        question: "Can a Partnership Firm be converted into an LLP or Private Limited Company later?",
        answer:
          "Yes. Both the LLP Act and the Companies Act provide formal conversion mechanisms to transition an existing Partnership Firm into an LLP or Private Limited Company."
      },
      {
        question: "Do partners pay tax again on their share of profit from the firm?",
        answer:
          "No. Under Section 10(2A) of the Income Tax Act, a partner's share of post-tax profit from the firm is exempt in their personal hands, though partner salary/remuneration and interest on capital are taxable in the individual partner's ITR."
      }
    ]
  },
  {
    slug: "one-person-company",
    title: "One Person Company (OPC) Registration",
    categorySlug: "startup",
    tagline:
      "Incorporate a corporate entity with a single founder — combining sole ownership with limited liability.",
    overview:
      "A One Person Company (OPC) under the Companies Act, 2013 allows a solo entrepreneur to operate as a registered corporate body with a separate legal identity and limited liability protection. It bridges the gap between a Sole Proprietorship and a Private Limited Company while requiring only one director and one shareholder.",
    overviewParagraphs: [
      "Introduced under Section 2(62) of the Companies Act, 2013, a One Person Company (OPC) enables a single founder to incorporate a full-fledged corporate legal entity without needing a second shareholder or director. It combines the 100% ownership and quick decision-making of a Sole Proprietorship with the limited liability, perpetual succession and corporate credibility of a Private Limited Company.",
      "Every OPC must designate one Nominee in its Memorandum of Association (via Form INC-3) who automatically steps into the sole member's shoes in the event of the founder's death or incapacity — ensuring uninterrupted continuity for contracts, bank accounts and assets.",
      "Following MCA amendments, there is no longer a mandatory turnover or paid-up capital ceiling forcing involuntary conversion of an OPC, and NRIs who are Indian citizens are also permitted to incorporate an OPC. An OPC can also voluntarily convert into a Private Limited Company at any time when bringing in co-founders or external investors."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "7–12 working days",
    benefits: [
      "Limited liability protection shielding the founder's personal wealth from corporate debts",
      "Separate legal entity with a CIN, corporate bank account and strong credibility with enterprise clients and banks",
      "100% shareholding and operational control retained by a single promoter without needing a co-founder",
      "Statutory compliance relaxations — exempt from holding an Annual General Meeting (AGM) and reduced board meeting frequency",
      "Perpetual succession guaranteed through the mandatory Nominee mechanism",
      "Flexible voluntary conversion into a Private Limited Company whenever you scale or raise equity funding"
    ],
    eligibility: [
      "Only a natural person who is an Indian citizen — whether resident in India or an NRI (stay of 120+ days is no longer mandatory for NRIs who are Indian citizens)",
      "One Nominee (natural person, Indian citizen) must give written consent in Form INC-3",
      "An individual can incorporate only 1 OPC and act as nominee in at most 1 other OPC at any time",
      "Minimum 1 director and 1 shareholder (up to 15 directors can be appointed if needed)",
      "Cannot carry out Non-Banking Financial Investment (NBFC) activities or Section 8 charitable objects",
      "Valid registered office address in India"
    ],
    documents: [
      "PAN card and Aadhaar card (or Passport for NRI citizens) of the sole member/director and nominee",
      "Latest residential address proof (bank statement, electricity/telephone/mobile bill not older than 2 months)",
      "Passport-size photographs, personal email IDs and mobile numbers of director and nominee",
      "Signed Nominee Consent in Form INC-3 and Director Consent in Form DIR-2",
      "Registered office utility bill (within 2 months), rent agreement/lease deed and owner NOC"
    ],
    process: [
      {
        step: "Class-3 DSC & Name Reservation",
        detail: "Obtain a Digital Signature Certificate for the promoter and reserve a unique company name (ending in '(OPC) Private Limited') via MCA SPICe+ Part A."
      },
      {
        step: "e-MOA, e-AOA & Nominee Consent (INC-3)",
        detail: "Draft the Memorandum of Association, Articles of Association, DIR-2 director consent, INC-9 declaration and Form INC-3 nominee consent."
      },
      {
        step: "SPICe+ Part B & AGILE-PRO-S Filing",
        detail: "Submit the integrated MCA incorporation filing covering CIN, DIN allotment, PAN, TAN, EPFO/ESIC and current bank account opening."
      },
      {
        step: "Certificate of Incorporation",
        detail: "Receive the official Certificate of Incorporation (COI), PAN and TAN from the Central Registration Centre (CRC)."
      },
      {
        step: "Bank Deposit, ADT-1 & INC-20A",
        detail: "Open the current bank account, deposit subscription capital, appoint the first statutory auditor (ADT-1 within 30 days) and file INC-20A within 180 days."
      }
    ],
    keyConsiderations: [
      {
        title: "OPC vs Sole Proprietorship",
        detail: "An OPC gives you limited liability and corporate credibility with B2B clients, whereas a Proprietorship has lower annual compliance (no mandatory statutory audit or ROC filings). Choose OPC if contract risk or corporate image matters."
      },
      {
        title: "OPC vs Private Limited Company",
        detail: "An OPC is ideal for a single founder who wants zero outside shareholding right now. However, an OPC cannot issue ESOPs or raise venture capital until it converts into a Private Limited Company."
      },
      {
        title: "Corporate Tax Rate",
        detail: "Unlike a Proprietorship (taxed at individual slab rates), an OPC is taxed as a domestic company (22% base rate under Section 115BAA + 10% surcharge + 4% cess, effective ~25.17%), irrespective of profit level."
      },
      {
        title: "Changing the Nominee Later",
        detail: "The sole member can change the nominee at any time by giving notice to the company and filing Form INC-4 with the ROC."
      }
    ],
    customSections: [
      {
        heading: "Role & Rules for the Nominee in an OPC",
        intro:
          "Because an OPC has only one shareholder, the Companies Act mandates naming a Nominee at incorporation to preserve perpetual succession:",
        bullets: [
          {
            label: "Who Can Be a Nominee",
            text: "Only a natural person who is an Indian citizen (resident or NRI) and at least 18 years old can be appointed as nominee, backed by written consent in Form INC-3."
          },
          {
            label: "No Rights During the Founder's Lifetime",
            text: "While the sole member is alive and capable, the nominee has zero voting rights, shareholding or management authority in the OPC."
          },
          {
            label: "Flexible Replacement",
            text: "The founder can change the nominee anytime (or the nominee can withdraw consent) by filing Form INC-4 with the MCA."
          }
        ]
      },
      {
        heading: "How to Convert an OPC into a Private Limited Company",
        intro:
          "Following MCA amendments, there is no longer a 2-year lock-in or mandatory turnover cap forcing involuntary conversion. You can voluntarily convert your OPC into a Private Limited Company whenever you bring in co-founders or external investors:",
        bullets: [
          {
            label: "Add Shareholders & Directors",
            text: "Increase the number of members and directors to at least 2 each to meet Private Limited Company norms."
          },
          {
            label: "Alter MOA & AOA",
            text: "Pass a special resolution removing the '(OPC)' suffix and OPC-specific clauses from the Memorandum and Articles of Association."
          },
          {
            label: "File Form MGT-14 & Form INC-6",
            text: "Submit the altered MOA/AOA, creditor NOCs and Form INC-6 with the ROC to receive a fresh Certificate of Incorporation as a Private Limited Company."
          }
        ]
      },
      {
        heading: "Activities an OPC Cannot Undertake",
        bullets: [
          {
            label: "Non-Banking Financial Investment",
            text: "An OPC cannot carry out NBFC activities or invest in securities of any corporate body."
          },
          {
            label: "Section 8 Non-Profit Objects",
            text: "An OPC cannot be incorporated or converted into a Section 8 charitable company."
          }
        ]
      }
    ],
    postCompliance: [
      "Commencement of Business (Form INC-20A): Mandatory within 180 days of incorporation after depositing subscription capital into the company's bank account.",
      "First Statutory Auditor (Form ADT-1): Must be appointed within 30 days of incorporation; annual statutory audit is mandatory regardless of turnover.",
      "Annual ROC Filings: File Form AOC-4 (financial statements) within 180 days from financial year close (by 27th September) and Form MGT-7A (abridged annual return) within 60 days thereafter.",
      "Corporate Income Tax Return (ITR-6): Mandatory every year by 31st October using Director DSC, even if revenue is NIL.",
      "Board Resolutions & DIR-3 KYC: Record at least one board resolution in each half of the calendar year (with 90+ days gap) and complete annual DIR-3 KYC by 30th September."
    ],
    faqs: [
      {
        question: "Who can be appointed as a nominee in an OPC?",
        answer:
          "Any natural person who is an Indian citizen (resident or NRI) and not a minor can be appointed as nominee. The nominee holds no ownership or voting rights while the sole member is alive and capable."
      },
      {
        question: "Can an OPC raise equity funding or issue ESOPs?",
        answer:
          "No. Because an OPC can have only one shareholder, raising equity investment or issuing ESOPs requires converting the OPC into a Private Limited Company first (which can now be done voluntarily at any time)."
      },
      {
        question: "Does an OPC need to hold an Annual General Meeting (AGM)?",
        answer:
          "No. OPCs are exempt from holding an AGM; financial statements and resolutions are adopted by the sole member signing and recording them in the minutes book."
      },
      {
        question: "Is a statutory audit mandatory for an OPC even with zero revenue?",
        answer:
          "Yes. Every company incorporated under the Companies Act — including an OPC with NIL turnover — must appoint a Practising Chartered Accountant as statutory auditor and file audited accounts in Form AOC-4."
      },
      {
        question: "Can a foreign citizen register a One Person Company in India?",
        answer:
          "No. Only Indian citizens (resident or NRI) can incorporate an OPC. Foreign nationals can instead incorporate a Private Limited Company or an Indian Subsidiary with at least one Indian resident director."
      }
    ]
  },
  {
    slug: "llp-registration",
    title: "Limited Liability Partnership (LLP) Registration",
    categorySlug: "startup",
    tagline:
      "Flexible partnership governance paired with corporate limited liability — ideal for professionals and service businesses.",
    overview:
      "A Limited Liability Partnership (LLP), governed by the LLP Act, 2008, combines the operational flexibility of a partnership with the limited liability and perpetual succession of a company. It is widely preferred by professional firms, consulting practices, agencies and family businesses seeking lower compliance overhead.",
    overviewParagraphs: [
      "A Limited Liability Partnership (LLP), incorporated centrally with the Ministry of Corporate Affairs (MCA) under the Limited Liability Partnership Act, 2008, is a hybrid corporate vehicle. It offers the separate legal identity and limited liability protection of a Private Limited Company while retaining the flexible internal structure and lighter statutory compliance of a Partnership Firm.",
      "In an LLP, no partner is personally liable for the independent or unauthorised actions of another partner, and partner liability is limited to their agreed capital contribution. Internal rights, profit-sharing ratios, management powers and partner entry/exit rules are governed flexibly through a customised LLP Agreement.",
      "Because LLPs are exempt from mandatory statutory audit below ₹40 lakh annual turnover and ₹25 lakh capital contribution — and involve no board-meeting or dividend-distribution rigidities — they are the go-to structure for consulting practices, creative/IT agencies, professional firms, trading partnerships and bootstrapped co-founder ventures."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "10–15 working days",
    benefits: [
      "Limited liability protection safeguarding partners' personal assets from business liabilities and co-partner defaults",
      "Separate legal entity with perpetual succession — continues uninterrupted even if partners join or retire",
      "No mandatory statutory audit if annual turnover is up to ₹40 lakh AND capital contribution is up to ₹25 lakh",
      "No minimum capital requirement and flexible profit-sharing ratios defined cleanly in the LLP Agreement",
      "Lighter annual ROC compliance (only Form 11 and Form 8) with no mandatory board meetings or AGMs",
      "Tax-deductible partner remuneration and interest on capital within Income Tax Section 40(b) limits"
    ],
    eligibility: [
      "Minimum 2 partners and at least 2 Designated Partners (no upper cap on maximum number of partners)",
      "At least 1 Designated Partner must be resident in India (stayed in India for 120+ days in the preceding financial year)",
      "Partners can be natural persons or corporate bodies (Companies / LLPs / foreign entities subject to FDI rules)",
      "Valid registered office address in India (commercial or residential with owner NOC)",
      "Unique LLP name not conflicting with existing companies, LLPs or registered trademarks"
    ],
    documents: [
      "PAN card and Aadhaar card (or apostilled Passport for foreign nationals) of all partners",
      "Recent residential address proof (bank statement / utility bill not older than 2 months) of all partners",
      "Passport-size photographs, personal email IDs and mobile numbers of all partners",
      "Registered office electricity/water/gas bill (not older than 2 months)",
      "Rent agreement / lease deed and signed No Objection Certificate (NOC) from the premises owner",
      "Agreed partner capital contribution, profit-sharing ratio and business objectives for the LLP Agreement"
    ],
    process: [
      {
        step: "Class-3 DSC & Name Reservation (RUN-LLP)",
        detail: "Procure Digital Signatures for designated partners and apply for LLP name reservation on the MCA V3 portal via RUN-LLP (or integrated FiLLiP)."
      },
      {
        step: "FiLLiP Incorporation Filing",
        detail: "File the integrated Form FiLLiP (Form for Incorporation of LLP) covering DPIN allotment, LLP incorporation, PAN and TAN."
      },
      {
        step: "Certificate of Incorporation (LLPIN)",
        detail: "Receive the official Certificate of Incorporation with your unique LLPIN, PAN and TAN from the Registrar of Companies."
      },
      {
        step: "LLP Agreement Drafting & Form 3 Filing",
        detail: "Draft the customised LLP Agreement, execute it on state-appropriate stamp paper and file Form 3 on MCA within 30 days of incorporation."
      },
      {
        step: "Current Bank Account & Tax Setup",
        detail: "Open the LLP current bank account, deposit partner contributions and initiate GST / Udyam registration if applicable."
      }
    ],
    keyConsiderations: [
      {
        title: "LLP vs Private Limited Company",
        detail: "Choose an LLP if you are bootstrapping a service, agency or consulting business and want lower audit/compliance costs. Choose a Private Limited Company if you plan to raise venture capital or issue ESOPs."
      },
      {
        title: "Form 3 — Critical 30-Day Deadline",
        detail: "After incorporation, the executed LLP Agreement MUST be filed in Form 3 within 30 days. Missing this deadline triggers an uncapped ₹100 per day late filing penalty from MCA."
      },
      {
        title: "Taxation of LLPs",
        detail: "LLPs are taxed at a flat 30% (+ applicable surcharge and 4% cess) on net taxable profit after deducting allowable working-partner remuneration and up to 12% interest on capital as per Section 40(b) and the LLP Agreement."
      },
      {
        title: "FDI in LLPs",
        detail: "100% Foreign Direct Investment is permitted under the automatic route in LLPs operating in sectors where 100% FDI is allowed without FDI-linked performance conditions (subject to RBI Form LLP-I reporting)."
      }
    ],
    customSections: [
      {
        heading: "LLP vs Private Limited Company vs Partnership Firm",
        intro:
          "Understanding how an LLP compares with India's two closest alternatives helps you pick the right structure on day one:",
        bullets: [
          {
            label: "Liability Protection",
            text: "Both LLPs and Private Limited Companies give partners/shareholders limited liability; a traditional Partnership Firm carries unlimited personal liability."
          },
          {
            label: "Audit Requirement",
            text: "Private Limited Companies require a mandatory statutory audit every year regardless of turnover; LLPs need an audit only if turnover exceeds ₹40 lakh OR capital contribution exceeds ₹25 lakh."
          },
          {
            label: "Fundraising & ESOPs",
            text: "Private Limited Companies easily issue equity shares, CCPS and ESOPs to investors and employees; LLPs do not have share capital and are better suited for bootstrapped or professional ventures."
          },
          {
            label: "Tax Rate",
            text: "LLPs are taxed at a flat 30% (+ surcharge/cess) with allowable partner salary deductions under Section 40(b); eligible Private Limited Companies can opt for the 22% base corporate tax rate under Section 115BAA."
          }
        ]
      },
      {
        heading: "Essential Clauses to Include in Your LLP Agreement (Form 3)",
        intro:
          "In the absence of a customised LLP Agreement, the rigid default rules of Schedule I of the LLP Act apply (equal profit sharing, no partner remuneration). A tailored agreement filed in Form 3 within 30 days should clearly cover:",
        bullets: [
          {
            label: "Capital Contribution & Profit/Loss Ratio",
            text: "Exact monetary or non-monetary contribution of each partner and flexible profit/loss sharing percentages."
          },
          {
            label: "Designated Partner Remuneration & Interest",
            text: "Clear authorisation for working-partner salary and up to 12% interest on capital to satisfy Income Tax Section 40(b)."
          },
          {
            label: "Decision-Making, Admission, Retirement & Expulsion",
            text: "Voting thresholds, bank operation mandates, valuation on partner exit and dispute-resolution clauses."
          }
        ]
      }
    ],
    postCompliance: [
      "Form 3 (LLP Agreement): Must be filed with MCA within 30 days of incorporation (and within 30 days of any subsequent amendment to partners or capital).",
      "Form 11 (Annual Return): Mandatory every year by 30th May — regardless of turnover or NIL activity (late fee: ₹100/day uncapped).",
      "Form 8 (Statement of Account & Solvency): Mandatory every year by 30th October (late fee: ₹100/day uncapped).",
      "Income Tax Return (ITR-5): Mandatory every year by 31st July (non-audit) or 31st October (if statutory/tax audit applies).",
      "DIR-3 KYC: Every Designated Partner holding a DPIN must complete annual KYC on MCA by 30th September."
    ],
    faqs: [
      {
        question: "Is Form 3 mandatory after LLP incorporation?",
        answer:
          "Yes. The executed LLP Agreement on stamp paper must be filed in Form 3 with the MCA within 30 days of incorporation to avoid heavy per-day late filing penalties."
      },
      {
        question: "When is a statutory audit mandatory for an LLP?",
        answer:
          "Under the LLP Rules, a statutory audit by a Practising Chartered Accountant is mandatory only if the LLP's annual turnover exceeds ₹40 lakh OR its total partner capital contribution exceeds ₹25 lakh."
      },
      {
        question: "Can an LLP with zero business activity skip Form 8 and Form 11?",
        answer:
          "No. Even an inactive LLP with NIL revenue must file Form 11 (by 30th May), Form 8 (by 30th October) and ITR-5 every year until it is formally struck off via Form 24."
      },
      {
        question: "Can a salaried individual be a partner in an LLP?",
        answer:
          "The LLP Act does not prohibit salaried individuals from becoming partners or designated partners, though you should check your employment contract for any exclusivity or conflict-of-interest clauses."
      },
      {
        question: "Can an LLP be converted into a Private Limited Company later?",
        answer:
          "Yes. An existing LLP can be converted into a Private Limited Company under Section 366 of the Companies Act, 2013 if you later decide to raise institutional equity funding or issue ESOPs."
      }
    ]
  },
  {
    slug: "company-registration",
    title: "Private Limited Company Registration",
    categorySlug: "startup",
    tagline:
      "India's preferred corporate structure for startups and growing businesses seeking credibility, limited liability and investor readiness.",
    overview:
      "A Private Limited Company registered under the Companies Act, 2013 is a distinct legal entity owned by shareholders and managed by directors. It provides limited liability protection, perpetual succession, easy share transferability and the governance framework expected by institutional investors, banks and enterprise customers.",
    overviewParagraphs: [
      "A Private Limited Company, incorporated under Section 2(68) of the Companies Act, 2013 through the Ministry of Corporate Affairs (MCA), is the gold-standard corporate structure in India for startups, technology ventures, manufacturers and scaling businesses. Once incorporated, it acquires a separate legal identity distinct from its founders — able to own property, enter contracts, borrow funds and sue or be sued in its own name.",
      "Shareholders enjoy limited liability (restricted to the unpaid amount on their subscribed shares), while equity ownership can be cleanly divided into shares, preference instruments (CCPS), convertible notes or Employee Stock Option Plans (ESOPs) to attract angel investors, venture capital funds and senior leadership talent.",
      "Incorporation is completed digitally through MCA's integrated SPICe+ (Simplified Proforma for Incorporating Company Electronically Plus) workflow, which simultaneously allots your Corporate Identification Number (CIN), Director Identification Numbers (DIN), PAN, TAN, EPFO/ESIC numbers and bank account application."
    ],
    authority: "Ministry of Corporate Affairs (MCA)",
    timeline: "7–12 working days",
    benefits: [
      "Separate legal entity shielding founders' personal assets through limited liability protection",
      "Investor-ready cap table supporting equity rounds, CCPS/CCD instruments and ESOP pools",
      "Highest commercial credibility with enterprise B2B customers, banks, NBFCs and government tenders",
      "Perpetual succession — company continues uninterrupted even if directors or shareholders change",
      "Access to lower 22% base corporate tax rate under Section 115BAA (plus surcharge & cess)",
      "Eligible for DPIIT Startup India recognition and Section 80-IAC tax holiday benefits"
    ],
    eligibility: [
      "Minimum 2 directors and 2 shareholders (maximum 15 directors and 200 shareholders); directors and shareholders can be the same individuals",
      "At least 1 director must be a resident of India (stayed in India for 182+ days during the financial year under Section 149(3))",
      "No statutory minimum paid-up capital requirement (₹1,00,000 authorised capital is commonly chosen at startup stage)",
      "Unique proposed company name conforming to Companies (Incorporation) Rules and not infringing existing trademarks",
      "Valid registered office address in India (commercial or residential with utility bill and owner NOC)"
    ],
    documents: [
      "PAN card and Aadhaar card / Passport / Driving Licence of all Indian directors and shareholders",
      "Apostilled/notarised Passport and overseas address proof (for any foreign national directors/shareholders)",
      "Latest residential address proof (bank statement, electricity/telephone/mobile bill within 2 months)",
      "Passport-size photographs, personal email IDs and mobile numbers of all directors and subscribers",
      "Registered office electricity/water/gas bill (not older than 2 months)",
      "Rent agreement / lease deed and signed No Objection Certificate (NOC) from the property owner",
      "Proposed main business objectives, authorised/paid-up capital and shareholding split"
    ],
    process: [
      {
        step: "Class-3 DSC & Name Reservation (SPICe+ Part A)",
        detail: "Issue Digital Signatures for all subscribers/directors and run trademark/MCA name checks before applying for name reservation."
      },
      {
        step: "e-MOA, e-AOA & Statutory Declarations",
        detail: "Draft the Memorandum of Association (INC-33), Articles of Association (INC-34), DIR-2 director consents and INC-9 declarations."
      },
      {
        step: "SPICe+ Part B & AGILE-PRO-S Filing",
        detail: "Submit the integrated incorporation application on MCA V3 for CIN, DIN (up to 3 new directors), PAN, TAN, EPFO/ESIC and bank account."
      },
      {
        step: "Certificate of Incorporation (COI)",
        detail: "Receive the official Certificate of Incorporation, CIN, PAN and TAN from the Central Registration Centre (CRC)."
      },
      {
        step: "Post-Incorporation Setup (ADT-1 & INC-20A)",
        detail: "Guide current account activation, subscription capital deposit, first board meeting, first auditor appointment (ADT-1) and Form INC-20A."
      }
    ],
    keyConsiderations: [
      {
        title: "Authorised vs Paid-Up Share Capital",
        detail: "Authorised capital is the maximum share capital your company is permitted to issue; paid-up capital is the amount actually subscribed and deposited into the company's bank account. You can start lean and increase authorised capital later via Form SH-7."
      },
      {
        title: "Private Limited vs LLP",
        detail: "Private Limited Companies have mandatory annual statutory audit and board/AGM governance regardless of turnover, but offer unmatched flexibility for equity fundraising, ESOPs and lower Section 115BAA corporate tax rates."
      },
      {
        title: "Critical 180-Day INC-20A Window",
        detail: "Under Section 10A, subscribers must deposit their agreed share capital into the company's bank account and file Form INC-20A within 180 days of incorporation — failure attracts a ₹50,000 company penalty and ₹1,000/day per director."
      },
      {
        title: "Name Reservation Validity",
        detail: "An approved company name under SPICe+ Part A remains reserved for 20 days for a new incorporation, within which SPICe+ Part B should be filed."
      }
    ],
    customSections: [
      {
        heading: "Types of Companies Under the Companies Act, 2013",
        intro:
          "Before incorporating, founders often compare the primary corporate structures available under the Companies Act:",
        bullets: [
          {
            label: "Private Limited Company",
            text: "Minimum 2 directors and 2 shareholders (up to 200 members). Best suited for startups, SMEs and scaling businesses planning to raise funding or build institutional value."
          },
          {
            label: "Small Company (Sub-Category of Private Limited)",
            text: "A Private Limited Company with paid-up capital up to ₹4 crore AND turnover up to ₹40 crore (not a holding/subsidiary/Section 8 company) — enjoys reduced board meetings, abridged MGT-7A and lower MCA fees."
          },
          {
            label: "One Person Company (OPC)",
            text: "Designed for a single Indian citizen founder who wants limited liability without adding a second shareholder."
          },
          {
            label: "Section 8 Company",
            text: "Non-profit company formed exclusively for charitable, educational, social welfare or environmental objects."
          },
          {
            label: "Indian Subsidiary of a Foreign Company",
            text: "A Private Limited Company where a foreign body corporate holds more than 50% (often 100%) of the equity capital."
          }
        ]
      },
      {
        heading: "MCA Company Naming Rules You Should Know",
        intro:
          "Name rejection is the most common cause of incorporation delays. Under Rule 8 of the Companies (Incorporation) Rules, your proposed name should satisfy these checks:",
        bullets: [
          {
            label: "Uniqueness & Phonetic Distinction",
            text: "Must not be identical or too nearly resemble any existing company, LLP or registered/applied trademark in the same class."
          },
          {
            label: "Object Alignment",
            text: "Should include an indicative word aligned with your main business activity (e.g., Technologies, Consulting, Ventures, Retail) followed by 'Private Limited'."
          },
          {
            label: "Restricted Words",
            text: "Words like Bank, Insurance, Venture Capital, National, Global or British require sectoral regulator NOC or specific capital thresholds."
          }
        ]
      },
      {
        heading: "Authorised, Issued & Paid-Up Share Capital Explained",
        bullets: [
          {
            label: "Authorised Share Capital",
            text: "The maximum ceiling of share capital specified in your MOA that the company is allowed to issue (can be increased later via Form SH-7)."
          },
          {
            label: "Subscribed / Paid-Up Share Capital",
            text: "The actual amount founders subscribe to at incorporation and deposit into the company's bank account before filing Form INC-20A."
          },
          {
            label: "Face Value & Shareholding Split",
            text: "Typically set at ₹10 per equity share (or ₹1 per share for startups planning fine-grained ESOP pools)."
          }
        ]
      }
    ],
    postCompliance: [
      "First Board Meeting & Auditor Appointment (ADT-1): Hold the first Board Meeting within 30 days of incorporation and appoint the first Statutory Auditor.",
      "Commencement of Business (Form INC-20A): Deposit subscription money via banking channels and file INC-20A within 180 days of incorporation.",
      "Share Certificates & Stamp Duty: Issue duly stamped share certificates to all subscribers within 60 days of incorporation.",
      "Annual ROC Filings (AOC-4 & MGT-7/7A): Conduct mandatory statutory audit, hold AGM and file AOC-4 (within 30 days of AGM) and MGT-7/7A (within 60 days of AGM).",
      "Corporate ITR-6, DPT-3 & DIR-3 KYC: File ITR-6 by 31st October, Form DPT-3 by 30th June (if any loans/advances exist) and Director DIR-3 KYC by 30th September."
    ],
    faqs: [
      {
        question: "What is the minimum capital required to register a Private Limited Company?",
        answer:
          "There is no statutory minimum paid-up capital requirement under the Companies Act, 2013. Most founders start with ₹1,00,000 authorised capital and ₹10,000–₹1,00,000 paid-up capital."
      },
      {
        question: "Can a salaried employee be a director or shareholder in a Private Limited Company?",
        answer:
          "The Companies Act does not prohibit salaried individuals from holding shares or directorship, though you should review your employment agreement for any non-compete or dual-employment clauses."
      },
      {
        question: "Can NRIs or foreign nationals be directors or shareholders?",
        answer:
          "Yes. Foreign nationals and NRIs can hold up to 100% shareholding (under automatic-route FDI sectors) and serve as directors, provided at least one director on the board is an Indian resident."
      },
      {
        question: "Can I use my residential address as the registered office?",
        answer:
          "Yes. A residential property can be registered as the company's registered office using a recent utility bill (within 2 months) and a signed NOC (plus rent agreement if leased)."
      },
      {
        question: "What are the mandatory annual compliances even if the company has zero revenue?",
        answer:
          "Every active Private Limited Company must appoint a statutory auditor, conduct an annual audit, file AOC-4, MGT-7/7A and ITR-6, and complete DIR-3 KYC for all directors every year regardless of turnover."
      }
    ]
  },
  {
    slug: "section-8-company-registration",
    title: "Section 8 Company Registration",
    categorySlug: "startup",
    tagline:
      "Register a recognised non-profit company for charitable, educational, social welfare, arts or environmental objectives.",
    overview:
      "A Section 8 Company is incorporated under Section 8 of the Companies Act, 2013 for promoting commerce, art, science, sports, education, research, social welfare, religion, charity or environmental protection. All profits or surplus must be applied solely towards promoting its charitable objects, with no dividend distribution to members.",
    overviewParagraphs: [
      "A Section 8 Company — incorporated under Section 8 of the Companies Act, 2013 (formerly Section 25 of the Companies Act, 1956) — is India's most structured and transparent legal vehicle for non-profit organisations. It is established specifically to promote charitable objects such as education, healthcare, poverty relief, arts, science, sports, research, social welfare or environmental conservation.",
      "Any surplus generated by a Section 8 Company must be ploughed back strictly into advancing its charitable objectives; distribution of dividends or profits to members or promoters is strictly prohibited. Because it is regulated centrally by the Ministry of Corporate Affairs (MCA) with statutory audits and public master-data transparency, a Section 8 Company commands the highest trust among corporate CSR committees, institutional foundations and international donors.",
      "Once incorporated, a Section 8 Company can immediately apply for Section 12AB tax exemption, Section 80G donor tax deductions, NITI Aayog NGO Darpan ID and Form CSR-1 registration to receive corporate social responsibility funding."
    ],
    authority: "Ministry of Corporate Affairs (MCA — Central Government Licence)",
    timeline: "15–25 working days",
    benefits: [
      "Highest institutional credibility and governance standards among Indian NGO structures",
      "Eligible for Section 12AB income tax exemption, Section 80G donor tax benefits and CSR-1 corporate grants",
      "Exempt from adding 'Private Limited' or 'Limited' — uses prestigious suffixes like Foundation, Forum, Council or Association",
      "Limited liability for members, separate legal identity and perpetual succession",
      "No minimum paid-up capital requirement and lower stamp duty / MCA fee exemptions",
      "Pan-India central registration under MCA without state-by-state society re-registrations"
    ],
    eligibility: [
      "Minimum 2 directors and 2 shareholders (for private-limited structure) or 3 directors & 7 members (for public structure)",
      "At least 1 director must be a resident of India",
      "Objects must strictly fall under charitable / non-profit promotion under Section 8(1)(a)",
      "Prohibition on payment of dividends to members and mandatory application of surplus solely to charitable objects",
      "Valid registered office address in India"
    ],
    documents: [
      "PAN card, Aadhaar card / Passport and recent residential address proof of all promoters/directors",
      "Passport-size photographs, personal email IDs and mobile numbers",
      "Detailed statement of charitable objectives and 3-year projected Income & Expenditure estimate",
      "Signed declarations in Form INC-14 (CA/CS/Advocate) and Form INC-15 (promoters)",
      "Registered office electricity/utility bill (within 2 months), rent agreement and owner NOC"
    ],
    process: [
      {
        step: "DSC & Name Reservation",
        detail: "Obtain Class-3 DSCs for promoters and reserve an approved non-profit name (e.g., Foundation, Association, Welfare Forum) via SPICe+ Part A."
      },
      {
        step: "MOA, AOA & 3-Year Projections",
        detail: "Draft custom Section 8 MOA (INC-13) and AOA aligned with future 12AB/80G income tax norms, along with 3-year income/expenditure projections."
      },
      {
        step: "Integrated SPICe+ & Section 8 Licence (INC-12)",
        detail: "Submit SPICe+ Part B together with Form INC-14, INC-15 and supporting declarations to secure the Central Government Section 8 Licence (INC-16)."
      },
      {
        step: "Certificate of Incorporation",
        detail: "Receive the Section 8 Licence, Certificate of Incorporation (CIN), PAN and TAN from MCA."
      },
      {
        step: "12AB, 80G, Darpan & CSR-1 Roadmap",
        detail: "Guide bank account opening and immediately plan NGO Darpan, Section 12AB, Section 80G and MCA Form CSR-1 filings."
      }
    ],
    keyConsiderations: [
      {
        title: "Section 8 Company vs Charitable Trust",
        detail: "A Charitable Trust is simpler to run for small family-led philanthropy, while a Section 8 Company offers stronger governance, transparent MCA records and much higher acceptance by corporate CSR boards and institutional grantmakers."
      },
      {
        title: "Tax Exemption Is Not Automatic",
        detail: "Incorporating as a Section 8 Company does not automatically exempt income from tax. You must apply separately for Section 12AB registration (Form 10A/10AB) and Section 80G approval so donations qualify for tax deductions."
      },
      {
        title: "Strict Restrictions on Alterations",
        detail: "A Section 8 Company cannot alter its MOA/AOA or convert into a for-profit company without prior Central Government / Regional Director approval."
      },
      {
        title: "Receiving Foreign Donations (FCRA)",
        detail: "To receive donations from foreign sources, a Section 8 Company must obtain prior permission or registration under FCRA from the Ministry of Home Affairs (typically requiring 3 years of track record for regular FCRA)."
      }
    ],
    customSections: [
      {
        heading: "Permitted Charitable Objects Under Section 8(1)(a)",
        intro:
          "A Section 8 licence is granted only when the company's main objects promote one or more non-profit causes recognised under the Companies Act, 2013:",
        bullets: [
          {
            label: "Education, Research & Skill Development",
            text: "Schools, scholarships, vocational training, scientific research and academic advancement."
          },
          {
            label: "Healthcare, Relief & Social Welfare",
            text: "Medical relief, nutrition, poverty alleviation, women/child welfare and disaster relief."
          },
          {
            label: "Arts, Culture, Sports & Environment",
            text: "Promotion of commerce, arts, heritage, sports, animal welfare and environmental sustainability."
          }
        ]
      },
      {
        heading: "Section 8 Company vs Charitable Trust vs Society",
        bullets: [
          {
            label: "Governing Law & Authority",
            text: "Section 8 Companies are centrally regulated by the MCA (Companies Act, 2013); Trusts are registered with the local Sub-Registrar; Societies are registered under State Society Registration Acts (requiring 7+ founding members)."
          },
          {
            label: "Corporate CSR & Donor Credibility",
            text: "Because financial statements and director details are publicly verifiable on MCA, Section 8 Companies are widely preferred by corporate CSR boards and institutional foundations."
          },
          {
            label: "Post-Setup Funding Roadmap",
            text: "After incorporation, obtain NGO Darpan ID (NITI Aayog), Section 12AB tax exemption, Section 80G donor deduction approval and MCA Form CSR-1 to become fully grant-ready."
          }
        ]
      }
    ],
    postCompliance: [
      "Statutory Audit & Annual ROC Filings: Appoint statutory auditor (ADT-1) and file audited accounts (AOC-4) and annual return (MGT-7/7A) every year.",
      "Income Tax Return (ITR-7) & Form 10B/10BB: File annual ITR-7 along with charitable audit report where applicable to preserve Section 11/12 tax exemption.",
      "80G Donor Reporting (Form 10BD & 10BE): Once 80G-approved, file annual Form 10BD by 31st May and issue Form 10BE certificates to donors.",
      "Board Meetings & DIR-3 KYC: Conduct at least 2 board meetings per calendar year (one in each 6-month period) and complete annual DIR-3 KYC by 30th September."
    ],
    faqs: [
      {
        question: "How is a Section 8 Company different from a Trust or Society?",
        answer:
          "A Section 8 Company is centrally incorporated and regulated by the MCA under the Companies Act, offering stronger governance, limited liability and wider acceptance by corporate CSR teams compared to state-registered Trusts or Societies."
      },
      {
        question: "Does a Section 8 Company automatically get Income Tax exemption?",
        answer:
          "No. After incorporation, the company must separately apply to the Income Tax Department for Section 12AB registration (for income tax exemption) and Section 80G registration (for donor tax benefits)."
      },
      {
        question: "Can a Section 8 Company receive corporate CSR funds?",
        answer:
          "Yes. Once it obtains 12AB and 80G registrations and files Form CSR-1 on the MCA portal, it becomes eligible to receive CSR grants (subject to the CSR Rules' 3-year track-record condition where applicable)."
      },
      {
        question: "Can directors of a Section 8 Company draw a salary?",
        answer:
          "Directors cannot receive dividends or profit share, though reasonable, market-aligned remuneration for genuine full-time executive services may be evaluated carefully against Section 13(3) Income Tax 'specified person' restrictions."
      },
      {
        question: "Can a Section 8 Company earn revenue from workshops, publications or fee-based programmes?",
        answer:
          "Yes, provided such activities are incidental to its charitable objects, stay within Income Tax Section 2(15) limits and all surplus is applied solely towards charitable purposes."
      }
    ]
  },
  {
    slug: "trust-registration",
    title: "Trust Registration",
    categorySlug: "startup",
    tagline:
      "Establish a Public Charitable or Private Trust with a legally sound Trust Deed and sub-registrar registration.",
    overview:
      "A Trust is created when a settlor transfers property or funds to trustees to manage for the benefit of specific beneficiaries (Private Trust) or the general public (Public Charitable Trust). Public Charitable Trusts are widely used for educational institutions, hospitals, relief foundations and philanthropic initiatives.",
    overviewParagraphs: [
      "A Trust is a time-tested legal arrangement in which the Author/Settlor transfers property or an initial corpus to Trustees, who hold and manage it strictly for the benefit of designated Beneficiaries. In India, Public Charitable Trusts (benefiting the public at large — such as schools, clinics, relief foundations and community welfare initiatives) are governed by general trust law and applicable state Public Trust Acts, while Private Family Trusts are governed by the Indian Trusts Act, 1882.",
      "Registering a written Trust Deed on appropriate stamp paper with the local Sub-Registrar of Assurances establishes clear legal proof of the trust's existence, irrevocable charitable clauses, trustee powers and succession rules. Proper drafting at the inception stage is critical because the Income Tax Department scrutinises key clauses (irrevocability, non-profit application, dissolution transfer to another 12AB entity) before granting 12AB and 80G approvals.",
      "Compared to a Section 8 Company, a Public Charitable Trust is faster to administer on an ongoing basis with zero MCA/ROC filings, making it well-suited for family-led philanthropy, educational trusts and local charitable initiatives."
    ],
    authority: "Local Sub-Registrar of Assurances / State Charity Commissioner",
    timeline: "10–20 working days",
    benefits: [
      "Straightforward, well-recognised legal framework for charitable institutions and philanthropic foundations",
      "No MCA / ROC annual filings required — lower recurring administrative overhead than a Section 8 Company",
      "Eligible to apply for Section 12AB income tax exemption, Section 80G donor benefits and NGO Darpan ID",
      "Flexible board-of-trustees governance with lifetime or rotating trustee succession clauses",
      "Clear legal title to own institutional land, schools, hospitals, endowments and bank accounts"
    ],
    eligibility: [
      "Minimum 1 Settlor (Author of the Trust) and at least 2 Trustees (3+ recommended for NGO Darpan and 12AB governance)",
      "Settlor and Trustees must be competent adults (18+ years) with valid KYC",
      "Lawful charitable, educational, medical, religious or public-utility objectives (for Public Charitable Trust)",
      "Valid registered office address within the Sub-Registrar's jurisdiction and 2 adult witnesses for execution"
    ],
    documents: [
      "PAN card and Aadhaar card of the Settlor, all Trustees and two witnesses",
      "Passport-size photographs of Settlor and Trustees",
      "Drafted Trust Deed printed on state-prescribed non-judicial stamp paper",
      "Registered office address proof (latest electricity/water bill + rent agreement/ownership deed + NOC)",
      "Details of initial trust corpus/settlement amount and proposed charitable objects"
    ],
    process: [
      {
        step: "Objective & Trustee Structure Planning",
        detail: "Define Public Charitable vs Private Trust scope, trustee hierarchy, quorum, banking powers and succession clauses."
      },
      {
        step: "12AB/80G-Compliant Trust Deed Drafting",
        detail: "Draft a watertight Trust Deed incorporating mandatory irrevocable, charitable-application and dissolution clauses required by CIT (Exemptions)."
      },
      {
        step: "Stamp Duty & Sub-Registrar Registration",
        detail: "Arrange stamp paper execution and coordinate Sub-Registrar appointment for biometric verification and signing by the Settlor, Trustees and two witnesses."
      },
      {
        step: "Trust PAN & Bank Account Opening",
        detail: "Apply for the Trust's separate PAN card and deliver certified deed copies for opening the Trust's bank account."
      },
      {
        step: "NGO Darpan, 12AB & 80G Roadmap",
        detail: "Proceed seamlessly to NITI Aayog Darpan, Section 12AB and Section 80G registrations."
      }
    ],
    keyConsiderations: [
      {
        title: "Public Charitable Trust vs Private Family Trust",
        detail: "A Public Charitable Trust serves the public at large and can seek 12AB/80G tax exemptions. A Private Family Trust serves identified family members for estate planning and asset protection (see our Estate Planning section)."
      },
      {
        title: "Drafting Clauses for Future 12AB / 80G Approval",
        detail: "Poorly drafted template trust deeds often miss mandatory irrevocable, India-only application, or dissolution clauses — leading to rejection by the Income Tax CIT (Exemptions) later. CA-vetted drafting avoids costly amendment deeds."
      },
      {
        title: "Physical Appearance at Sub-Registrar",
        detail: "Unlike MCA company registration, Trust Deed registration generally requires the Settlor (and two witnesses, and in some states trustees) to appear in person at the local Sub-Registrar office."
      },
      {
        title: "State-Specific Public Trust Acts",
        detail: "In states like Maharashtra and Gujarat, Public Charitable Trusts must additionally register with the State Charity Commissioner; in Haryana and Delhi, registration takes place before the Sub-Registrar."
      }
    ],
    customSections: [
      {
        heading: "Types of Trusts in India",
        intro:
          "Choosing the right trust classification determines your governing law, tax treatment and registration process:",
        bullets: [
          {
            label: "Public Charitable Trust",
            text: "Created for the benefit of the public at large (education, medical relief, poverty alleviation, environment). Eligible for Section 12AB and 80G tax exemptions."
          },
          {
            label: "Private Family Trust",
            text: "Created under the Indian Trusts Act, 1882 for identified family beneficiaries — used for estate planning, succession and asset ring-fencing (not eligible for 12AB/80G)."
          },
          {
            label: "Religious Trust",
            text: "Formed for religious endowment or worship; governed by specific Section 11/12/80G restrictions (purely religious trusts are generally not eligible for 80G donor deductions)."
          },
          {
            label: "Public-cum-Private Trust",
            text: "Partly charitable and partly private — requires careful tax drafting as mixed objects can complicate Section 12AB exemption."
          }
        ]
      },
      {
        heading: "Essential Clauses Required in a Trust Deed for 12AB & 80G Approval",
        intro:
          "CIT (Exemptions) closely scrutinises the registered Trust Deed before granting 12AB and 80G orders. Your deed must clearly contain:",
        bullets: [
          {
            label: "Irrevocability Clause",
            text: "Express declaration that the Public Charitable Trust is irrevocable and no corpus or income can revert to the Settlor or Trustees."
          },
          {
            label: "Non-Profit & India-Only Application Clause",
            text: "Income and assets shall be applied solely towards charitable objects within India without any benefit to trustees or specified persons under Section 13(3)."
          },
          {
            label: "Dissolution / Winding-Up Clause",
            text: "Upon dissolution, remaining net assets must be transferred exclusively to another registered charitable trust/society/Section 8 company holding 12AB/80G approval."
          },
          {
            label: "Investment & Audit Clause",
            text: "Trust funds will be invested strictly in modes permitted under Section 11(5) of the Income Tax Act, with annual audited accounts."
          }
        ]
      }
    ],
    postCompliance: [
      "Income Tax Return (ITR-7): Mandatory annually for charitable trusts whose gross income before Section 11/12 exemption exceeds the basic exemption threshold.",
      "Charitable Audit (Form 10B / 10BB): Mandatory when gross receipts exceed prescribed limits or foreign contributions / specified conditions apply.",
      "85% Income Application Rule: Apply at least 85% of annual charitable receipts towards approved objects (or file Form 9A / Form 10 for lawful accumulation).",
      "80G Donor Reporting (Form 10BD & 10BE): File annual donor statement by 31st May and issue Form 10BE certificates once 80G-approved.",
      "Books & Minutes: Maintain proper books of accounts, donation receipts and trustee meeting minutes every year."
    ],
    faqs: [
      {
        question: "Who needs to visit the Sub-Registrar office for Trust Registration?",
        answer:
          "Typically the Settlor (Author) and two adult witnesses must appear in person before the Sub-Registrar with original ID proofs for biometric verification and signing (some jurisdictions also require trustees to attend)."
      },
      {
        question: "Can a Settlor also be a Trustee in a Public Charitable Trust?",
        answer:
          "Yes. The Settlor can also serve as one of the Trustees (including Managing Trustee) alongside other independent trustees."
      },
      {
        question: "Does a Charitable Trust automatically qualify for tax-deductible donations?",
        answer:
          "No. After registering the Trust Deed and obtaining PAN, the Trust must apply separately for Section 12AB registration and Section 80G approval from the Income Tax Department."
      },
      {
        question: "What is the minimum initial corpus required to register a Trust?",
        answer:
          "There is no statutory minimum corpus — charitable trusts are commonly settled with a nominal initial corpus such as ₹1,000 to ₹11,000."
      },
      {
        question: "Can a Trust operate across India even if registered in Gurugram or Delhi?",
        answer:
          "Yes. Provided the Trust Deed specifies that the area of operation extends across the whole of India, a trust registered in one city can carry out charitable activities nationwide."
      }
    ]
  },
  {
    slug: "indian-subsidiary",
    title: "Indian Subsidiary Registration",
    categorySlug: "startup",
    tagline:
      "Set up a wholly-owned or joint-venture Indian subsidiary for foreign companies entering the Indian market.",
    overview:
      "An Indian Subsidiary is a company incorporated in India under the Companies Act, 2013 in which a foreign corporate body holds more than 50% (often 100%) of the equity share capital. Treated as a domestic Indian company for tax and operational purposes, it allows foreign businesses to hire locally, sign contracts, own assets and repatriate profits under FEMA guidelines.",
    overviewParagraphs: [
      "For overseas businesses expanding into India — whether building a Global Capability Centre (GCC), hiring Indian engineering/sales teams, manufacturing locally or serving Indian enterprise customers — incorporating an Indian Subsidiary (typically as a Wholly-Owned Private Limited Company) under the Companies Act, 2013 is the cleanest, most flexible market-entry structure.",
      "Unlike a Liaison Office or Branch Office (which require prior RBI approval and face strict activity restrictions), an Indian Subsidiary is treated as a domestic Indian legal entity. Under India's Foreign Direct Investment (FDI) Policy, 100% foreign equity ownership is permitted under the Automatic Route across most IT, SaaS, consulting, manufacturing and B2B sectors without prior government approval.",
      "Setting up an Indian Subsidiary requires seamless coordination across both MCA corporate law (apostilled foreign parent documents, SPICe+ incorporation, resident director requirement) and RBI FEMA regulations (inward capital remittance with FIRC/KYC, valuation compliance and Form FC-GPR filing within 30 days of share allotment)."
    ],
    authority: "Ministry of Corporate Affairs (MCA) & Reserve Bank of India (FEMA)",
    timeline: "15–25 working days (post document apostille)",
    benefits: [
      "100% Foreign Direct Investment (FDI) permitted under the automatic route in most B2B, IT, SaaS and manufacturing sectors",
      "Full domestic corporate tax treatment — eligible for the 22% base corporate tax rate under Section 115BAA (vs ~35%+ for foreign branches)",
      "Complete limited liability ring-fencing the foreign parent company from Indian operational liabilities",
      "Unrestricted freedom to hire employees, sign local customer/vendor contracts, lease offices and own Indian assets",
      "Clear, regulated repatriation of dividends, royalties, management fees and capital proceeds under FEMA & DTAA treaties",
      "No physical travel to India required for foreign directors during incorporation"
    ],
    eligibility: [
      "Minimum 2 directors — at least 1 director must be a Resident of India (182+ days stay in India under Section 149(3))",
      "Minimum 2 shareholders — foreign parent holds 99.99% and 1 nominee shareholder holds 0.01% (for a 100% wholly-owned subsidiary)",
      "Proposed business activity must qualify under India's Automatic Route FDI Policy (or obtain prior Government approval where applicable)",
      "Note: Investors from countries sharing a land border with India require prior Government approval under Press Note 3 (2020)",
      "Valid registered office address in India"
    ],
    documents: [
      "Certificate of Incorporation, Charter/Constitution/MOA & AOA and Board Resolution of the foreign parent company (notarised and apostilled/consularised)",
      "Passport and recent overseas residential address proof of foreign directors and authorised signatory (notarised and apostilled/consularised)",
      "PAN, Aadhaar, residential address proof and photograph of the Indian resident director",
      "Registered office electricity/utility bill (within 2 months), lease deed and owner NOC in India",
      "Proposed Indian subsidiary name (with parent trademark/name NOC if using parent's brand name), authorised capital and shareholding structure"
    ],
    process: [
      {
        step: "FDI Policy Check & Apostille Guidance",
        detail: "Confirm Automatic Route FDI eligibility, Press Note 3 status and provide exact draft Board Resolutions and notarisation/apostille instructions for the parent jurisdiction."
      },
      {
        step: "DSC, Name Approval & SPICe+ Filing",
        detail: "Issue Class-3 DSCs for directors, reserve the Indian subsidiary name (attaching parent brand NOC) and file SPICe+ incorporation forms on MCA V3."
      },
      {
        step: "COI, Bank Account & FDI Capital Remittance",
        detail: "Obtain Certificate of Incorporation, PAN and TAN; open the Indian current bank account and coordinate wire transfer of subscription capital with FIRC and AD Bank KYC."
      },
      {
        step: "Share Allotment, INC-20A & RBI Form FC-GPR",
        detail: "File Form INC-20A with MCA within 180 days, obtain FEMA valuation (where applicable) and file Form FC-GPR on the RBI FIRMS portal within 30 days of allotment."
      },
      {
        step: "GST, Transfer Pricing & Ongoing Compliance Setup",
        detail: "Set up GST (including LUT for export of services to parent), TDS/payroll registrations and inter-company Transfer Pricing documentation."
      }
    ],
    keyConsiderations: [
      {
        title: "Notarisation & Apostille Requirements",
        detail: "Foreign corporate documents and foreign director KYC must be notarised and apostilled (for Hague Convention countries like the US, UK, EU, Singapore, Australia) or consularised by the Indian Embassy (for non-Hague countries like UAE) before MCA filing."
      },
      {
        title: "RBI Form FC-GPR — Strict 30-Day Deadline",
        detail: "Once subscription capital arrives from the foreign parent and shares are allotted, Form FC-GPR must be filed on the RBI FIRMS portal within 30 days to avoid RBI Late Submission Fees (LSF)."
      },
      {
        title: "Transfer Pricing & Export GST LUT",
        detail: "Transactions between the Indian subsidiary and its foreign parent (such as cost-plus software/R&D billing) are 'international transactions' subject to Indian Transfer Pricing rules (Form 3CEB), and service exports qualify for 0% GST under a GST LUT."
      },
      {
        title: "Annual RBI FLA Return",
        detail: "Every Indian subsidiary with foreign equity must file the annual Foreign Liabilities and Assets (FLA) Return on the RBI FLAIR portal by 15th July every year."
      }
    ],
    customSections: [
      {
        heading: "Indian Subsidiary vs Branch Office vs Liaison Office",
        intro:
          "Foreign companies evaluating India entry typically compare three structures — an Indian Subsidiary offers the broadest operational freedom and lowest corporate tax rate:",
        bullets: [
          {
            label: "Indian Subsidiary (Wholly-Owned Private Limited)",
            text: "Separate domestic Indian legal entity, 100% FDI under Automatic Route in most sectors, 22% base corporate tax (Sec 115BAA), no RBI prior approval needed, full commercial freedom."
          },
          {
            label: "Branch Office (BO)",
            text: "Extension of the foreign parent requiring prior RBI/AD Bank approval, restricted permitted activities and taxed at higher foreign-company rates (~35%+ plus surcharge/cess)."
          },
          {
            label: "Liaison Office (LO)",
            text: "Strictly a communication channel prohibited from earning revenue or signing commercial contracts in India; requires prior RBI approval and periodic renewal."
          }
        ]
      },
      {
        heading: "FDI Routes & Document Apostille Checklist for Foreign Parents",
        bullets: [
          {
            label: "Automatic Route vs Government Route",
            text: "100% FDI is permitted under the Automatic Route across IT/SaaS, consulting, B2B services and most manufacturing sectors. Investments from land-bordering countries require prior Government approval under Press Note 3 (2020)."
          },
          {
            label: "Hague Convention Countries (US, UK, EU, Singapore, Australia)",
            text: "Foreign parent incorporation certificate, board resolution and foreign director passport/address proofs must be notarised and apostilled by the designated local authority."
          },
          {
            label: "Non-Hague Countries (e.g., UAE)",
            text: "Documents must be notarised locally, attested by the local Ministry of Foreign Affairs and consularised by the Indian Embassy/Consulate."
          }
        ]
      }
    ],
    postCompliance: [
      "RBI Form FC-GPR: File on RBI FIRMS portal within 30 days of share allotment after receipt of foreign inward remittance (FIRC + KYC).",
      "MCA Form INC-20A & ADT-1: Appoint Statutory Auditor within 30 days and file Commencement of Business (INC-20A) within 180 days of incorporation.",
      "Annual RBI FLA Return: Mandatory every year by 15th July reporting foreign equity and inter-company balances.",
      "Transfer Pricing Audit (Form 3CEB) & Corporate ITR-6: Annual Form 3CEB (by 31st October) and ITR-6 (by 30th November) whenever international related-party transactions occur.",
      "Annual ROC Filings & DIR-3 KYC: Statutory audit, AGM, AOC-4, MGT-7/7A and annual DIR-3 KYC for both Indian and foreign directors by 30th September."
    ],
    faqs: [
      {
        question: "Do foreign directors need to travel to India to register an Indian Subsidiary?",
        answer:
          "No. The entire incorporation, DSC issuance and RBI FC-GPR filing process is handled remotely once the foreign parent and director documents are properly notarised and apostilled in their home country."
      },
      {
        question: "Is an Indian resident director mandatory for a foreign-owned subsidiary?",
        answer:
          "Yes. Under Section 149(3) of the Companies Act, 2013, every Indian company must have at least one director who has stayed in India for at least 182 days during the financial year."
      },
      {
        question: "Can the Indian Subsidiary use the foreign parent's brand name?",
        answer:
          "Yes. By submitting a Board Resolution / No Objection Certificate (NOC) from the foreign parent company along with its trademark or incorporation proof, the Indian subsidiary can register using the parent's brand name (e.g., '<Brand> India Private Limited')."
      },
      {
        question: "What RBI filings are required after capital is remitted into the Indian Subsidiary?",
        answer:
          "After receiving foreign subscription funds with FIRC/KYC and allotting shares, the company must file Form FC-GPR on the RBI FIRMS portal within 30 days, and thereafter file the annual FLA Return by 15th July every year."
      },
      {
        question: "Can the Indian Subsidiary repatriate profits back to the foreign parent?",
        answer:
          "Yes. Post-tax profits can be freely repatriated as dividends to the foreign parent through the Authorised Dealer bank after deducting applicable withholding tax (reduced under the relevant India DTAA treaty, subject to TRC and Form 10F)."
      }
    ]
  },
];
