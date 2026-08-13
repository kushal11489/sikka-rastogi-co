export type Download = {
  label: string;
  // Path under public/ — e.g. a file at public/downloads/gst/authorisation-letter.pdf
  // is referenced here as "/downloads/gst/authorisation-letter.pdf".
  url: string;
};

export type ResourceItem = {
  title: string;
  description?: string;
  checklist?: string[];
  subsections?: { title: string; checklist: string[] }[];
  downloads?: Download[];
};

export type ResourceCategory = {
  slug: string;
  title: string;
  items: ResourceItem[];
};

export const resourceCategories: ResourceCategory[] = [
  {
    slug: "income-tax",
    title: "Income Tax",
    items: [],
  },
  {
    slug: "gst",
    title: "GST",
    items: [
      {
        title: "Documents Required for GST New Registration — Proprietorship Concern",
        checklist: [
          "PAN card of proprietor",
          "Aadhaar card of proprietor",
          "Driving licence / passport of proprietor",
          "Photograph of proprietor",
          "Valid email ID",
          "Valid mobile number",
          "Bank statement",
          "Product list",
          "Nature of business",
          "Office address proof — rent deed / electricity bill / telephone bill",
        ],
      },
      {
        title: "Documents Required for GST New Registration — Partnership Firm",
        checklist: [
          "PAN card of partners",
          "PAN of the firm",
          "Aadhaar card of partners",
          "Driving licence / passport of partners",
          "Photographs of partners",
          "Email IDs and mobile numbers of all partners",
          "Bank statement",
          "Product list",
          "Nature of business",
          "Office address proof — rent deed / electricity bill / telephone bill",
          "Digital signature",
        ],
        subsections: [
          {
            title: "If partnership firm, additionally",
            checklist: ["Partnership deed", "Authorisation letter (format available on request)"],
          },
          {
            title: "If LLP (Limited Liability Partnership), additionally",
            checklist: ["LLP deed", "DIN numbers", "Authorisation letter", "Certificate of Incorporation"],
          },
        ],
      },
      {
        title: "Documents Required for GST New Registration — Company",
        checklist: [
          "PAN card of directors",
          "PAN of the company",
          "Aadhaar card of directors",
          "Driving licence / passport of directors",
          "Photographs of directors",
          "Valid email ID",
          "Valid mobile number",
          "Bank statement of company",
          "Product list",
          "Nature of business",
          "Office address proof — rent deed / electricity bill / telephone bill",
          "Digital signature",
        ],
        subsections: [
          {
            title: "If private limited company, additionally",
            checklist: ["Certificate of Incorporation", "DIN of directors", "Board resolution"],
          },
        ],
      },
    ],
  },
  {
    slug: "company-law",
    title: "Company Law",
    items: [],
  },
  {
    slug: "fema",
    title: "FEMA",
    items: [],
  },
  {
    slug: "trust",
    title: "Trust",
    items: [],
  },
  {
    slug: "others",
    title: "Others",
    items: [],
  },
];
