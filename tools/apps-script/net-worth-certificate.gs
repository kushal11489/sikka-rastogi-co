/**
 * Backend for the /net-worth-certificate form on the website.
 *
 * Setup (one-time, in your own Google account):
 *  1. Create a new Google Sheet (e.g. "Net Worth Certificate Submissions").
 *  2. In the Sheet, go to Extensions -> Apps Script.
 *  3. Delete the placeholder code and paste this entire file in.
 *  4. Click Deploy -> New deployment -> select type "Web app".
 *     - Execute as: Me
 *     - Who has access: Anyone
 *  5. Click Deploy, authorize the requested permissions, and copy the Web
 *     App URL it gives you (ends in /exec).
 *  6. Put that URL in APPS_SCRIPT_URL — see .env.example / README in the
 *     website repo.
 *
 * If you already had an earlier version of this deployed: Deploy -> Manage
 * deployments -> edit (pencil) -> Version: New version -> Deploy, to push
 * this update to the same URL (no need to change the URL in the site).
 *
 * OUTPUT FORMAT
 * Each submission writes MULTIPLE rows to the "Submissions" sheet tab — one
 * row per individual asset/liability line item, not one row per person.
 * That's so every field (Shares and Securities, Mutual Funds, each bank
 * account, each loan, etc.) is its own row with a single Amount column, and
 * you can just select that column and SUM it, or use SUMIF by
 * Category/Section/Currency, instead of hunting across many columns.
 *
 * All rows from one form submission share the same "Submission ID" (and the
 * same Full Name/Email/etc.), so you can filter or pivot by Submission ID to
 * see one person's complete certificate. Amounts are kept as real numbers
 * (not text) so Sheets sums them correctly.
 *
 * Foreign-currency line items carry their own Currency (USD/EUR/etc.) — do
 * not SUM the Amount column across different currencies without filtering
 * by Currency first, or the total is meaningless.
 *
 * If you ever add/rename a field on the website form, update the label
 * maps below (SIMPLE_ASSET_LABELS / GROUP_CONFIG) to match.
 */

var SHEET_NAME = "Submissions";

var HEADER_ROW = [
  "Timestamp",
  "Submission ID",
  "Full Name",
  "Email",
  "Address",
  "Purpose",
  "As Of Date",
  "Residential Status",
  "Applicant Type",
  "Notes",
  "Asset/Liability",
  "Section",
  "Description",
  "Currency",
  "Amount",
];

var SIMPLE_ASSET_LABELS = {
  shares: "Shares and Securities",
  mutualFunds: "Mutual Funds",
  bonds: "Bonds and Debentures",
  otherDeposits: "Any Other Deposits (Post Office, etc.)",
  epf: "EPF",
  nps: "NPS",
  otherRetirementBenefits: "Other Retirement Benefits (PPF, etc.)",
};

// How to turn one row of a repeater group (e.g. one bank account) into a
// { description, currency, amount } line item.
var GROUP_CONFIG = {
  bankAccounts: {
    section: "Bank Account",
    assetLiability: "Asset",
    currency: "INR",
    amountField: "balance",
    describe: function (row) {
      return [row.bankName, row.accountType].filter(Boolean).join(" - ");
    },
  },
  fixedDeposits: {
    section: "Fixed/Time Deposit",
    assetLiability: "Asset",
    currency: "INR",
    amountField: "amount",
    describe: function (row) {
      return row.bankName || "";
    },
  },
  vehicles: {
    section: "Vehicle",
    assetLiability: "Asset",
    currency: "INR",
    amountField: "currentValue",
    describe: function (row) {
      return row.description || "";
    },
  },
  properties: {
    section: "Immovable Property",
    assetLiability: "Asset",
    currency: "INR",
    amountField: "purchaseCost",
    describe: function (row) {
      return [row.type, row.description].filter(Boolean).join(" - ");
    },
  },
  foreignAssets: {
    section: "ESOP / RSU (Foreign)",
    assetLiability: "Asset",
    amountField: "value",
    currencyField: "currency",
    describe: function (row) {
      return row.companyName || "";
    },
  },
  foreignBankAccounts: {
    section: "Bank Account (Foreign)",
    assetLiability: "Asset",
    amountField: "value",
    currencyField: "currency",
    describe: function (row) {
      return row.bankName || "";
    },
  },
  foreignProperties: {
    section: "Immovable Property (Foreign)",
    assetLiability: "Asset",
    amountField: "value",
    currencyField: "currency",
    describe: function (row) {
      return [row.type, row.description].filter(Boolean).join(" - ");
    },
  },
  homeLoans: {
    section: "Home Loan",
    assetLiability: "Liability",
    currency: "INR",
    amountField: "outstandingAmount",
    describe: function (row) {
      return [row.lender, row.linkedProperty].filter(Boolean).join(" - ");
    },
  },
  carLoans: {
    section: "Car Loan",
    assetLiability: "Liability",
    currency: "INR",
    amountField: "outstandingAmount",
    describe: function (row) {
      return [row.lender, row.linkedVehicle].filter(Boolean).join(" - ");
    },
  },
  creditCards: {
    section: "Credit Card",
    assetLiability: "Liability",
    currency: "INR",
    amountField: "outstandingAmount",
    describe: function (row) {
      return row.bankName || "";
    },
  },
  otherLiabilities: {
    section: "Other Liability",
    assetLiability: "Liability",
    currency: "INR",
    amountField: "outstandingAmount",
    describe: function (row) {
      return row.description || "";
    },
  },
};

function doPost(e) {
  var params = (e && e.parameter) || {};

  // Honeypot: the real form has a hidden "company" field that only a bot
  // would fill in. Silently drop anything that trips it.
  if (params.company) {
    return respond({ ok: true });
  }

  var sheet = getOrCreateSheet();
  var grouped = groupParams(params);

  var profile = [
    new Date(),
    Utilities.getUuid(),
    params.fullName || "",
    params.email || "",
    params.address || "",
    params.purpose || "",
    params.asOfDate || "",
    params.residentialStatus || "",
    params.category || "",
    params.notes || "",
  ];

  var lineItems = buildLineItems(grouped);
  if (!lineItems.length) {
    // Still record the submission even if every asset/liability was left blank.
    lineItems.push({ assetLiability: "", section: "", description: "", currency: "", amount: "" });
  }

  var rows = lineItems.map(function (item) {
    return profile.concat([item.assetLiability, item.section, item.description, item.currency, item.amount]);
  });

  rows.forEach(function (row) {
    sheet.appendRow(row);
  });

  return respond({ ok: true });
}

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADER_ROW);
  }
  return sheet;
}

function respond(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * The form submits array-style field names for repeatable rows, e.g.
 * "vehicles[0][description]" and "vehicles[0][currentValue]". This turns
 * that flat set of fields into { simple: {...}, groups: { vehicles: [...] } }.
 */
function groupParams(params) {
  var result = { simple: {}, groups: {} };
  Object.keys(params).forEach(function (key) {
    var match = key.match(/^([a-zA-Z]+)\[(\d+)\]\[([a-zA-Z]+)\]$/);
    if (match) {
      var group = match[1];
      var idx = Number(match[2]);
      var field = match[3];
      result.groups[group] = result.groups[group] || [];
      result.groups[group][idx] = result.groups[group][idx] || {};
      result.groups[group][idx][field] = params[key];
    } else {
      result.simple[key] = params[key];
    }
  });
  return result;
}

function toAmount(raw) {
  if (raw === undefined || raw === null || raw === "") return "";
  var n = Number(raw);
  return isNaN(n) ? "" : n;
}

function buildLineItems(grouped) {
  var items = [];

  Object.keys(SIMPLE_ASSET_LABELS).forEach(function (key) {
    var amount = toAmount(grouped.simple[key]);
    if (amount === "") return;
    items.push({
      assetLiability: "Asset",
      section: SIMPLE_ASSET_LABELS[key],
      description: "",
      currency: "INR",
      amount: amount,
    });
  });

  Object.keys(GROUP_CONFIG).forEach(function (groupKey) {
    var config = GROUP_CONFIG[groupKey];
    var rows = grouped.groups[groupKey] || [];
    rows.forEach(function (row) {
      if (!row) return;
      var amount = toAmount(row[config.amountField]);
      var description = config.describe(row);
      if (amount === "" && !description) return; // skip fully empty rows
      items.push({
        assetLiability: config.assetLiability,
        section: config.section,
        description: description,
        currency: config.currencyField ? row[config.currencyField] || "" : config.currency,
        amount: amount,
      });
    });
  });

  return items;
}
