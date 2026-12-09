import type { CatalogCategory, CatalogService } from "./types";

export const estatePlanningCategory: CatalogCategory = {
  slug: "estate-planning-succession",
  label: "Estate Planning/Succession",
  heading: "Estate Planning & Succession Advisory",
  description:
    "Thoughtful, tax-aware estate and succession planning for families, business promoters and NRIs — covering Will drafting, Private Trusts and asset protection, business succession structuring and cross-border inheritance advisory.",
  dropdownColumns: 1,
  faqs: [
    {
      question: "Why is estate planning important even if nominees are already added on bank and demat accounts?",
      answer:
        "Under Indian law, a nominee is generally only a temporary custodian — not the legal owner — after the holder's passing. Without a clear Will or Private Trust, assets devolve strictly under statutory succession laws, which can cause family disputes, delays and unintended asset distribution.",
    },
    {
      question: "Does India levy inheritance tax?",
      answer:
        "India does not currently levy an estate duty or inheritance tax, and assets inherited under a Will or succession are exempt in the recipient's hands under Section 56(2)(x). However, subsequent income, capital gains on sale, cross-border estate taxes (e.g. US/UK) and FEMA repatriation rules require careful planning.",
    },
    {
      question: "When should a family consider a Private Trust instead of relying solely on a Will?",
      answer:
        "A Private Trust is especially valuable when providing for minor or dependent beneficiaries, ring-fencing family assets from business liabilities, ensuring smooth multi-generational governance, or avoiding lengthy probate procedures.",
    },
  ],
};

export const estatePlanningServices: CatalogService[] = [
  {
    slug: "will-drafting",
    title: "Will Drafting & Advisory",
    categorySlug: "estate-planning-succession",
    tagline:
      "Clear, legally structured Wills (including cross-border NRI Wills) aligned with Indian succession laws, asset inventories and tax clarity.",
    overview:
      "A properly drafted Will ensures your real estate, bank accounts, investments, business shares and personal assets pass smoothly to the exact beneficiaries you choose, minimising legal friction and probate delays for your family. We help you organise a complete asset inventory, structure clear bequests, appoint executors and guide you on optional Sub-Registrar registration.",
    overviewParagraphs: [
      "Many families assume that adding a nominee to bank accounts, fixed deposits, mutual funds or demat accounts settles succession. Under Indian law, however, a nominee is generally only a temporary custodian — NOT the legal owner — after the holder's passing. Without a clear Will, assets devolve strictly under intestate statutory rules (such as the Hindu Succession Act or Indian Succession Act), often creating unintended fractional co-ownership of property and months of legal friction for heirs.",
      "A well-structured Will maps every movable, immovable and business asset clearly, aligns nominations with legal bequests, appoints trustworthy executors and handles cross-border complexities (such as separate India vs overseas Wills for NRIs so one never accidentally revokes the other)."
    ],
    authority: "Indian Succession Act, 1925 & Applicable Personal Laws",
    timeline: "5–10 working days",
    benefits: [
      "Ensures every property, bank account, demat holding and business interest passes strictly per your wishes",
      "Prevents family disputes, unintended statutory fractional ownership and frozen accounts",
      "Dedicated cross-border structuring for NRIs holding Indian assets alongside US/UK/UAE/Singapore estates",
      "Clear execution, witness, medical fitness and optional Sub-Registrar registration checklist"
    ],
    eligibility: [
      "Any adult individual (18+ years, sound mind) — Resident Indian, NRI or OCI — holding Indian assets",
      "Couples, senior citizens, professionals, HNIs and family business promoters"
    ],
    documents: [
      "Complete inventory of immovable properties, bank/FD accounts, demat/mutual funds, insurance, PPF/EPF and company shares",
      "Full legal names and relationships of beneficiaries and proposed Executor(s) / alternate Executor",
      "KYC proofs (PAN / Aadhaar / Passport) of testator and two independent adult witnesses (who are NOT beneficiaries)"
    ],
    process: [
      {
        step: "Asset Title & Nomination Audit",
        detail: "Verify sole vs joint ownership, self-acquired vs ancestral/HUF status and align nominations across accounts."
      },
      {
        step: "Will Structuring & Drafting",
        detail: "Draft a clear, unambiguous Will with specific bequests, residuary clause, alternate beneficiaries and executor powers."
      },
      {
        step: "Review & Cross-Border Alignment",
        detail: "Review every clause with you and ensure jurisdiction-specific wording if you also hold a foreign Will."
      },
      {
        step: "Execution & Optional Registration",
        detail: "Guide proper signing before two independent witnesses, doctor's soundness note (for senior citizens) and optional Sub-Registrar registration."
      }
    ],
    keyConsiderations: [
      {
        title: "Self-Acquired vs Ancestral / HUF Property",
        detail: "You have complete testamentary freedom over self-acquired property, whereas your undivided coparcenary share in HUF/ancestral property follows specific statutory rules — accurate title classification prevents invalid bequests."
      },
      {
        title: "Probate Requirements by City",
        detail: "Under Section 213 of the Indian Succession Act, obtaining court Probate of a Will is mandatory for immovable properties located within the legacy presidency towns of Mumbai, Kolkata and Chennai (whereas it is generally optional in Delhi/Gurugram unless contested)."
      }
    ],
    customSections: [
      {
        heading: "Nominee vs Legal Heir — Why a Will Still Matters",
        bullets: [
          { label: "Bank Accounts, FDs & Mutual Funds", text: "A nominee receives funds only as a trustee/custodian and is legally bound to hand them over to the rightful legal heirs under the Will or succession law." },
          { label: "Witness Rule (Critical)", text: "Neither of the two attesting witnesses (nor their spouses) should be a beneficiary under the Will — having a beneficiary witness a Will can void their bequest." },
          { label: "Updating Your Will (Codicil / Fresh Will)", text: "Review and update your Will after major life events — marriage, birth of children, major property purchases/sales, or relocation abroad." }
        ]
      }
    ],
    postCompliance: [
      "Safe Custody: Store the signed original Will securely and inform your Executor(s) of its exact location; update whenever major assets change."
    ],
    faqs: [
      {
        question: "Is it mandatory to register a Will with the Sub-Registrar in India?",
        answer:
          "Registration is legally optional under Section 18 of the Registration Act, 1908 — an unregistered Will signed before two witnesses is completely valid. However, registering a Will adds strong evidentiary authenticity and deters future challenges."
      },
      {
        question: "If I am an NRI with a foreign Will, should I make a separate Will for my Indian assets?",
        answer:
          "Yes. Maintaining a separate Indian Will limited strictly to Indian assets (carefully drafted so it does not revoke your overseas Will) usually simplifies Indian property and bank transmission dramatically."
      },
      {
        question: "Can a Will be written on plain paper without stamp duty?",
        answer:
          "Yes. No stamp duty is payable on a Will in India, and it can be printed on plain paper and signed before two independent witnesses."
      },
      {
        question: "Can I revoke or change my Will later?",
        answer:
          "Yes. You can modify your Will anytime during your lifetime via a Codicil or replace it completely by executing a fresh Will revoking all prior Wills."
      }
    ]
  },
  {
    slug: "private-trust-asset-protection",
    title: "Private Trust & Asset Protection",
    categorySlug: "estate-planning-succession",
    tagline:
      "Design and establish Private Family Trusts for multi-generational wealth preservation, asset ring-fencing and seamless succession.",
    overview:
      "A Private Family Trust governed by the Indian Trusts Act, 1882 allows promoters and families to ring-fence personal wealth from business/creditor risks, provide structured financial security for spouses, children or special-needs dependents, and transfer family assets smoothly without waiting for probate. We advise on Revocable vs Irrevocable and Determinate vs Discretionary trust structures alongside Income Tax and stamp-duty implications.",
    overviewParagraphs: [
      "While a Will takes effect only after death (and can face probate delays or court challenges), a Private Family Trust — created during your lifetime under the Indian Trusts Act, 1882 — provides immediate, private, multi-generational wealth governance. Assets transferred into a properly structured Irrevocable Trust are legally separated from the settlor's personal estate, helping ring-fence family wealth from future commercial or personal-guarantee liabilities.",
      "Private Trusts are also uniquely effective for protecting minor children, ageing parents or special-needs dependents through staggered, milestone-based distributions, and for consolidating family shareholding in operating companies under unified voting control. Because trust taxation (Sections 56(2)(x), 60–64 clubbing, Sections 161/164 and FEMA rules if NRI beneficiaries exist) is nuanced, CA-led design before drafting is essential."
    ],
    authority: "Indian Trusts Act, 1882, Sub-Registrar & Income Tax Act",
    timeline: "15–25 working days",
    benefits: [
      "Ring-fences family real estate and investments from future business/creditor liabilities (via irrevocable structures)",
      "Eliminates probate delays — trustees continue managing and distributing income seamlessly without disruption",
      "Protects vulnerable beneficiaries (minors, elderly parents, special-needs family members) with milestone-based payouts",
      "Tax-neutral initial settlement under Section 56(2)(x) when created solely for specified 'relatives'",
      "Complete confidentiality — unlike a probated Will, a Private Trust Deed does not become a public court record"
    ],
    eligibility: [
      "Business promoters, entrepreneurs with personal bank guarantees, HNIs and family offices",
      "Families planning structured care for minor children, ageing parents or special-needs dependents",
      "Families with both Resident Indian and NRI/OCI heirs (structured carefully for FEMA compliance)"
    ],
    documents: [
      "PAN and Aadhaar / Passport of Settlor, Trustees (individuals or corporate trustee) and Beneficiaries",
      "Complete list of assets proposed to be settled (cash, shares, mutual funds, real estate)",
      "Family governance preferences (revocability, distribution rules, age milestones, protector/trustee succession)"
    ],
    process: [
      {
        step: "Structure, Tax & FEMA Blueprint",
        detail: "Evaluate Specific vs Discretionary, Revocable vs Irrevocable models, Section 56(2)(x)/161/164 tax impact and FEMA rules for NRI beneficiaries."
      },
      {
        step: "Tailored Private Trust Deed Drafting",
        detail: "Draft the Trust Deed covering trustee powers, investment mandates, distribution waterfalls and protector/succession clauses."
      },
      {
        step: "Stamp Duty, Registration & Trust PAN",
        detail: "Arrange stamp duty execution, Sub-Registrar registration (mandatory if immovable property is settled) and Trust PAN."
      },
      {
        step: "Bank/Demat Onboarding & Asset Settlement",
        detail: "Guide trust bank/demat account opening, formal asset settlement and annual Trust ITR compliance."
      }
    ],
    keyConsiderations: [
      {
        title: "Specific (Determinate) vs Discretionary Trust Taxation",
        detail: "In a Specific/Determinate Trust (where beneficiary shares are fixed in the deed), income is generally taxed at each beneficiary's applicable slab rate under Section 161. In a Discretionary Trust (where trustees decide shares), income is generally taxed at the Maximum Marginal Rate (MMR) under Section 164 (with specific testamentary/single-trust exceptions)."
      },
      {
        title: "Revocable vs Irrevocable Trust",
        detail: "A Revocable Trust allows the settlor to take assets back, but offers NO creditor ring-fencing and triggers Income Tax clubbing under Section 61. True asset protection requires a genuinely Irrevocable Trust settled well before any liability arises."
      }
    ],
    customSections: [
      {
        heading: "Private Trust vs Will — When Should You Use Both?",
        bullets: [
          { label: "Use a Private Trust For", text: "Core family real estate, controlling company shareholding, creditor ring-fencing, special-needs care and multi-generational continuity without probate." },
          { label: "Use a Pour-Over Will Alongside", text: "Covers residual personal assets (bank accounts, vehicles, personal effects) not transferred into the Trust during your lifetime." },
          { label: "NRI Beneficiaries & FEMA", text: "Carefully check FEMA rules before settling Indian agricultural land or unlisted shares into a trust with NRI/foreign-citizen beneficiaries." }
        ]
      }
    ],
    postCompliance: [
      "Annual Trust ITR & Accounts: Maintain Trust books of accounts and file the Trust's Income Tax Return (typically ITR-5 or ITR-2 depending on status) every year.",
      "Trustee Minutes: Record trustee resolutions for all asset acquisitions, investments and beneficiary distributions."
    ],
    faqs: [
      {
        question: "Is transferring assets to a Private Family Trust taxable in India?",
        answer:
          "Under the proviso to Section 56(2)(x) of the Income Tax Act, property received by a trust created solely for the benefit of specified 'relatives' of the settlor is exempt from gift tax (though stamp duty applies if immovable property is transferred)."
      },
      {
        question: "Can the Settlor also be a Trustee and Beneficiary of a Private Family Trust?",
        answer:
          "Yes, a Settlor can act as one of the Trustees (alongside family members or an independent trustee) and even be a beneficiary, though for strong creditor protection and tax clarity, trustee composition should be structured carefully."
      },
      {
        question: "Does a Private Family Trust need to be registered?",
        answer:
          "If immovable property is settled into the Trust, registration with the Sub-Registrar is mandatory under the Registration Act. Even for movable assets (cash/shares), registering the Trust Deed makes bank and demat onboarding much smoother."
      },
      {
        question: "Can a Private Family Trust hold shares of our Private Limited Company?",
        answer:
          "Yes. Many Indian promoter families hold operating company equity through a Private Family Trust to consolidate voting control and ensure seamless generational succession (subject to MCA SBO BEN-2 reporting)."
      }
    ]
  },
  {
    slug: "business-succession-planning",
    title: "Business Succession Planning",
    categorySlug: "estate-planning-succession",
    tagline:
      "Ensure smooth generational leadership and ownership transition for family-owned companies, LLPs and business groups without value erosion.",
    overview:
      "Most Indian family businesses face their greatest risk during generational transitions — when ownership splits, operational roles blur, or tax and MCA restructuring is left unplanned. We work closely with promoters to design clear shareholding, voting, governance, holding-structure and family-constitution frameworks that keep the business thriving across generations.",
    overviewParagraphs: [
      "Building a thriving Indian business takes decades, yet unplanned succession can fracture ownership, freeze bank credit lines and trigger costly family litigation within months. Unlike personal estate planning, business succession must balance two distinct dimensions: who will LEAD and manage operations day-to-day, and how economic value is shared fairly among both active and passive (or overseas NRI) family members.",
      "Our Chartered Accountants work discreetly with first- and second-generation promoters to architect tax-efficient, legally enforceable succession blueprints — integrating equity restructuring, Private Family Trusts, AOA/Shareholders' Agreement amendments, buyout mechanisms and promoter Wills."
    ],
    authority: "Companies Act, 2013, LLP Act, Income Tax Act & FEMA",
    timeline: "3–6 weeks (blueprint & documentation)",
    benefits: [
      "Clearly separates active management control from passive family economic ownership",
      "Tax-efficient share transition using Section 47 / 56(2)(x) family gifts, trusts or holding structures",
      "Aligns Articles of Association (AOA), Shareholders' Agreements, LLP Deeds and promoter Wills",
      "Protects bank credit lines, customer relationships and key-person continuity during transition",
      "Addresses cross-border FEMA rules when next-generation heirs are NRIs or foreign citizens"
    ],
    eligibility: [
      "First- and second-generation family-owned Private Limited Companies, LLPs and business groups",
      "Promoters planning retirement, next-gen leadership induction or fair buyout of passive co-promoters"
    ],
    documents: [
      "Current shareholding pattern, group structure, MOA/AOA and LLP/Partnership Deeds",
      "Latest audited financial statements, property titles and key bank/loan covenants",
      "Promoter vision for active vs non-active family members and retirement timeline"
    ],
    process: [
      {
        step: "Ownership, Title & Covenant Diagnostic",
        detail: "Map equity holdings, personal guarantees, real estate titles (company vs personal) and bank change-of-control clauses."
      },
      {
        step: "Succession & Governance Architecture",
        detail: "Design shareholding split, voting rights, Private Family Trust / holding structure and buyout valuation formulas."
      },
      {
        step: "Tax, Stamp Duty, MCA & FEMA Validation",
        detail: "Verify Section 56(2)(x), capital gains, MCA SBO (BEN-2), stamp duty and FEMA impact before executing any transfer."
      },
      {
        step: "Phased Execution & Documentation",
        detail: "Execute share transfers, AOA/deed updates, family charter alignment and promoter Wills."
      }
    ],
    keyConsiderations: [
      {
        title: "Personal Guarantees & Bank Covenants",
        detail: "Before transferring promoter shares or retiring senior directors, review bank loan sanction letters — most credit facilities require prior bank NOC before changing shareholding or releasing promoter guarantees."
      },
      {
        title: "Significant Beneficial Ownership (Form BEN-2)",
        detail: "If family shares are moved into a Private Trust or holding company, MCA Form BEN-2 must be filed within 30 days to disclose the Significant Beneficial Owner."
      }
    ],
    customSections: [
      {
        heading: "Key Building Blocks of a Resilient Family Business Succession Plan",
        bullets: [
          { label: "Active vs Passive Heir Balance", text: "Structuring market-rate management remuneration for active next-gen leaders alongside fair dividends, preference shares or non-business real estate for passive heirs." },
          { label: "AOA Transfer Restrictions & Buy-Sell Formulas", text: "Embedding Right of First Refusal (ROFR) and pre-agreed CA valuation formulas in the Articles of Association to prevent hostile outside share sales." },
          { label: "Family Settlement vs Gift Deed", text: "Using legally recognised family settlements, Section 56(2)(x) exempt relative gifts or Private Trusts to minimise tax friction." }
        ]
      }
    ],
    postCompliance: [
      "Annual Governance Review: Revisit succession milestones, director transitions and valuation benchmarks every 2–3 years."
    ],
    faqs: [
      {
        question: "What if some children live abroad as NRIs while others run the Indian family business?",
        answer:
          "We structure ownership and payouts factoring in FEMA rules on NRI shareholding/repatriation, Private Family Trusts and fair economic balance between active Indian managers and overseas heirs."
      },
      {
        question: "Does gifting shares of a Private Limited Company to my children attract Income Tax?",
        answer:
          "Gifts of shares to specified 'relatives' (such as spouse, children, siblings or parents) are exempt from Income Tax under Section 47(iii) and Section 56(2)(x) in India, though nominal share-transfer stamp duty and MCA/FEMA (if NRI) compliances apply."
      },
      {
        question: "When is the right time to start business succession planning?",
        answer:
          "Ideally 3 to 5 years before the senior promoter plans to step back — giving enough time to induct next-gen leadership, transition bank relationships and restructure shareholding smoothly."
      }
    ]
  },
  {
    slug: "inheritance-advisory",
    title: "Inheritance Advisory (Resident & NRI)",
    categorySlug: "estate-planning-succession",
    tagline:
      "Practical tax, FEMA and documentation guidance for heirs inheriting Indian real estate, bank balances, shares or business interests.",
    overview:
      "Inheriting assets in India — especially when heirs live abroad as NRIs or OCIs — involves navigating legal-heir/probate documentation, transmission of shares and property titles, cost-of-acquisition rules for future capital gains, and FEMA limits for repatriating inherited funds. Our Chartered Accountants guide families calmly and methodically through every financial and tax step.",
    overviewParagraphs: [
      "When a loved one passes away, families are suddenly faced with an overwhelming mix of tax closures, bank/demat transmissions, property mutation and — for NRI/OCI heirs living overseas — complex FEMA and repatriation rules. Missteps during transmission or an unplanned immediate sale of inherited property can result in massive avoidable TDS blockage or capital gains errors.",
      "Our Chartered Accountants provide calm, structured, end-to-end financial, tax and FEMA handholding for legal heirs and executors: registering as Legal Heir on the Income Tax portal to close the deceased's final ITR, establishing historical cost of acquisition (Section 49(1)), guiding title transmission, optimising capital gains if inherited assets are sold, and executing smooth Form 15CA/15CB overseas repatriation."
    ],
    authority: "Income Tax Department, Reserve Bank of India (FEMA) & Transmission Authorities",
    timeline: "Advisory & phased execution support",
    benefits: [
      "Clear step-by-step roadmap for transmitting bank accounts, FDs, demat shares, mutual funds and real estate",
      "Registers Legal Heir on the Income Tax portal and closes the deceased's final ITR cleanly",
      "Accurately establishes previous owner's cost and holding period (Sec 49(1)) for future capital gains",
      "End-to-end FEMA guidance for NRI/OCI heirs inheriting Indian property (including agricultural land) and repatriating up to USD 1M/year"
    ],
    eligibility: [
      "Resident Indian and NRI / OCI legal heirs inheriting Indian property, financial assets or business equity",
      "Executors administering an estate under a Will"
    ],
    documents: [
      "Death Certificate, Will / Probate / Letter of Administration / Legal Heir / Succession Certificate (as available)",
      "KYC proofs (PAN, Aadhaar / Passport / OCI card) of all legal heirs",
      "Statements of inherited bank accounts, demat/mutual fund holdings and original property purchase deeds"
    ],
    process: [
      {
        step: "Estate Inventory & Legal Proof Check",
        detail: "Catalogue all Indian assets, verify nominations and identify where Probate or Succession Certificate is required."
      },
      {
        step: "Deceased's Final Tax Closure (Legal Heir)",
        detail: "Register Representative Assessee / Legal Heir on the Income Tax portal and file the deceased's final ITR up to date of demise."
      },
      {
        step: "Transmission & Cost-Basis Documentation",
        detail: "Guide transmission of shares, mutual funds, bank accounts and property mutation while preserving original purchase cost proofs."
      },
      {
        step: "Hold, Sell or Repatriate Strategy",
        detail: "Advise on ongoing taxation of inherited assets, Form 13 Lower TDS / Section 54 exemptions on sale, and Form 15CA/15CB repatriation for NRIs."
      }
    ],
    keyConsiderations: [
      {
        title: "Cost & Holding Period of Inherited Assets (Section 49(1))",
        detail: "While inheritance itself is tax-free, if you later sell inherited property or shares, your cost of acquisition AND holding period are carried over from the previous owner who originally bought the asset — preserving old purchase deeds or 1st April 2001 FMV valuation reports is critical."
      },
      {
        title: "Special FEMA Rule for Inherited Agricultural Land",
        detail: "Although NRIs and OCIs cannot BUY agricultural land or farmhouses in India, FEMA expressly permits them to INHERIT agricultural land from a resident Indian (and later sell it to a resident Indian)."
      }
    ],
    customSections: [
      {
        heading: "Key Tax & FEMA Steps for NRI Heirs Inheriting Indian Assets",
        bullets: [
          { label: "Zero Indian Inheritance Tax", text: "India levies no estate duty or inheritance tax — inherited money, shares or property are 100% exempt in the heir's hands under Section 56(2)(x) (also check your country of residence, e.g., US Form 3520 reporting for large foreign gifts/inheritances)." },
          { label: "Credit Into NRO Account First", text: "Inherited Indian bank balances, maturity proceeds and sale proceeds of inherited property must be credited into the NRI heir's NRO account." },
          { label: "USD 1 Million Annual Repatriation", text: "Up to USD 1 million per financial year can be repatriated abroad from the NRO account after discharging applicable Indian taxes and furnishing documentary proof of inheritance + Form 15CA/15CB." }
        ]
      }
    ],
    postCompliance: [
      "Deactivate Deceased's PAN: Once final ITR processing and refunds/demands are fully settled, surrender the deceased's PAN cleanly.",
      "Report Ongoing Income: Include rent, interest or dividends earned after the date of demise in the legal heirs' (or Estate's) ITR."
    ],
    faqs: [
      {
        question: "Do I have to pay Income Tax when I inherit money or property from my parents in India?",
        answer:
          "No. Money, shares or property inherited under a Will or intestate succession are completely exempt from Income Tax in India at the time of inheritance; tax applies only to subsequent income earned or capital gains when you later sell the asset."
      },
      {
        question: "Can an NRI repatriate inherited funds from India?",
        answer:
          "Yes. Under FEMA, an NRI or OCI can repatriate up to USD 1 million per financial year from inherited Indian assets held in an NRO account, supported by inheritance proof, tax clearance and Form 15CA/15CB."
      },
      {
        question: "What if my parents left no Will — can assets still be transmitted?",
        answer:
          "Yes. In the absence of a Will, assets devolve under applicable intestate succession law (e.g., Hindu Succession Act), typically requiring a Legal Heir Certificate (for property mutation/smaller claims) or a court-issued Succession Certificate (for securities/large bank balances)."
      },
      {
        question: "Do I need to file an Income Tax Return for a deceased parent?",
        answer:
          "Yes. If the deceased had taxable income during the financial year up to the date of demise, a Legal Heir must register on the Income Tax portal and file the final ITR on their behalf."
      }
    ]
  }
];
