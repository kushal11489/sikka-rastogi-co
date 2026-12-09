import type { CatalogCategory, CatalogService } from "./types";

export const consultationCategory: CatalogCategory = {
  slug: "consultation",
  label: "Consultation",
  heading: "Chartered Accountant Consultation",
  description:
    "Speak directly with qualified Chartered Accountants for clear, practical guidance on direct tax, GST, NRI taxation, business structuring, ROC compliance, audits and financial planning.",
  dropdownColumns: 1,
  faqs: [
    {
      question: "How are CA consultations conducted?",
      answer:
        "Consultations are available via video call, phone call or an in-person meeting at our Sector 65, Gurugram office, scheduled at a mutually convenient slot.",
    },
    {
      question: "What should I prepare before a consultation?",
      answer:
        "Keep a brief summary of your question along with any relevant notices, prior tax returns, financial statements or transaction details handy so we can give specific, actionable advice.",
    },
    {
      question: "Do you advise NRIs and businesses outside Gurugram?",
      answer:
        "Yes. We regularly advise NRIs across the globe and businesses across India through online consultations and digital document workflows.",
    },
  ],
};

export const consultationServices: CatalogService[] = [
  {
    slug: "online-ca-consultation",
    title: "CA Consultation",
    categorySlug: "consultation",
    tagline:
      "One-on-one advisory with experienced ICAI Chartered Accountants on tax, GST, NRI matters, business structuring and compliance.",
    overview:
      "Whether you are evaluating the right entity structure, responding to an income tax or GST notice, planning capital gains on a property sale, or navigating NRI repatriation and DTAA rules, a focused consultation with our partners gives you clear, legally grounded answers before you take action.",
    authority: "ICAI Practising Chartered Accountants",
    timeline: "Scheduled within 1 business day",
    benefits: [
      "Direct advice from experienced ICAI-member Chartered Accountants",
      "Tailored guidance on Income Tax, GST, MCA/ROC, FEMA and NRI taxation",
      "Practical review of notices, agreements, tax computations or business structures",
      "Available remotely via video/phone call or in person at our Gurugram office",
      "Clear next-step roadmap without unnecessary jargon",
    ],
    eligibility: [
      "Salaried individuals, professionals, HNIs and NRIs",
      "Startup founders, MSMEs, partnerships, LLPs and companies",
      "Trusts, NGOs and foreign entities exploring India operations",
    ],
    documents: [
      "Brief note outlining your query or background",
      "Relevant tax returns, notices or correspondence (if applicable)",
      "Financial statements or transaction details for review (if applicable)",
    ],
    process: [
      {
        step: "Share Your Requirement",
        detail: "Reach out via our contact page, WhatsApp or phone with a short summary of the topic you want to discuss.",
      },
      {
        step: "Slot Confirmation & Pre-Read",
        detail: "We confirm a convenient consultation slot and review any background documents you share in advance.",
      },
      {
        step: "Partner Consultation Session",
        detail: "Discuss your situation in detail with our Chartered Accountant, covering legal provisions, tax impact and options.",
      },
      {
        step: "Actionable Next Steps",
        detail: "Walk away with a clear compliance or advisory roadmap, with optional ongoing execution support if needed.",
      },
    ],
    faqs: [
      {
        question: "What topics can I cover in a CA Consultation?",
        answer:
          "You can consult us on income tax planning, capital gains, NRI taxation & 15CA/15CB, GST applicability & notices, company/LLP structuring, statutory/tax audits, virtual CFO advisory and FEMA compliance.",
      },
      {
        question: "Can I book a consultation just for a second opinion?",
        answer:
          "Yes. Many clients consult us for an independent second opinion before filing a complex return, responding to a tax notice or restructuring their business.",
      },
      {
        question: "Is my financial information kept confidential?",
        answer:
          "Strictly yes. As ICAI-member Chartered Accountants, we adhere to strict professional confidentiality standards for all client discussions and documents.",
      },
    ],
    customRoute: true,
    priceDisplay: "₹2,000 / 30 mins",
  },
];
