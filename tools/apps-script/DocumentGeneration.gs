/**
 * Admin-facing document generation for Net Worth Certificate requests.
 * Lives in the same Apps Script project as net-worth-certificate.gs (which
 * already owns SHEET_NAME / GROUP_CONFIG / SIMPLE_ASSET_LABELS — this file
 * reuses those rather than redefining them).
 *
 * Adds a menu to the Sheet itself: open the Sheet -> "Net Worth Certificate"
 * menu -> "Generate Documents..." -> pick a submission, fill in the details
 * only known at signing time (UDIN, signing partner, place/date, exchange
 * rates for any foreign-currency assets), and it generates two Google Docs
 * (downloadable as .docx) into a Drive folder.
 *
 * ============================ CONFIG — FILL THIS IN ============================
 * Real membership numbers and FRN are not something I had access to — these
 * are placeholders. Update before using this for a real certificate.
 */
var FIRM_FRN = "[FIRM_REGISTRATION_NUMBER]";
var SIGNING_PARTNERS = [
  { name: "CA Vaishali Sikka Mahajan", membershipNo: "[MEMBERSHIP_NO_1]" },
  { name: "CA Kopal Rastogi", membershipNo: "[MEMBERSHIP_NO_2]" },
];
var OUTPUT_FOLDER_NAME = "Net Worth Certificate — Generated Documents";
// =================================================================================

// Which top-level certificate category each intake Section rolls up into.
// Liabilities aren't listed here — they're identified via the Asset/Liability
// column instead and shown as a single "Less: Liabilities" line.
var SECTION_CATEGORY = {
  "Shares and Securities": "Other Movable Properties",
  "Mutual Funds": "Other Movable Properties",
  "Bonds and Debentures": "Other Movable Properties",
  "Vehicle": "Other Movable Properties",
  "ESOP / RSU (Foreign)": "Other Movable Properties",
  "Bank Account": "Bank Balances / Deposits",
  "Bank Account (Foreign)": "Bank Balances / Deposits",
  "Fixed/Time Deposit": "Bank Balances / Deposits",
  "Any Other Deposits (Post Office, etc.)": "Bank Balances / Deposits",
  "EPF": "Bank Balances / Deposits",
  "NPS": "Bank Balances / Deposits",
  "Other Retirement Benefits (PPF, etc.)": "Bank Balances / Deposits",
  "Immovable Property": "Immovable Properties",
  "Immovable Property (Foreign)": "Immovable Properties",
};
var CATEGORY_ORDER = ["Bank Balances / Deposits", "Other Movable Properties", "Immovable Properties"];

// Generic, standard-practice source-document types per asset/liability
// Section. Used to auto-write one confirmation clause per line item in the
// Confirmation Letter, and to fill the "Basis / Source Document" column in
// the Schedule of Assets. These are deliberately generic ("a bank statement
// furnished by me") rather than asserting specifics we don't collect (an
// exact statement date, etc.) — if a particular item needs something more
// specific noted (a statement from a different date, an unusual conversion
// rate, etc.), the CA edits that one clause after generation.
var SOURCE_DOCUMENT_LABELS = {
  "Shares and Securities": "Broker/demat statement",
  "Mutual Funds": "Portfolio/holding statement",
  "Bonds and Debentures": "Statement furnished by client",
  "Bank Account": "Bank statement",
  "Bank Account (Foreign)": "Bank statement",
  "Fixed/Time Deposit": "Deposit statement/certificate",
  "Any Other Deposits (Post Office, etc.)": "Passbook/statement",
  "EPF": "EPFO statement",
  "NPS": "NPS statement",
  "Other Retirement Benefits (PPF, etc.)": "Passbook/statement",
  "Vehicle": "Value declared by client",
  "Immovable Property": "Purchase deed/allotment letter",
  "Immovable Property (Foreign)": "Purchase deed/allotment letter",
  "ESOP / RSU (Foreign)": "Broker/custodian statement",
  "Home Loan": "Loan statement",
  "Car Loan": "Loan statement",
  "Credit Card": "Client confirmation",
  "Other Liability": "Statement/confirmation furnished by client",
};
var SOURCE_DOCUMENT_PHRASES = {
  "Shares and Securities": "the broker/demat statement furnished by me",
  "Mutual Funds": "the portfolio/holding statement furnished by me",
  "Bonds and Debentures": "the statement furnished by me",
  "Bank Account": "the bank statement furnished by me",
  "Bank Account (Foreign)": "the bank statement furnished by me",
  "Fixed/Time Deposit": "the deposit statement/certificate furnished by me",
  "Any Other Deposits (Post Office, etc.)": "the passbook/statement furnished by me",
  "EPF": "the EPFO statement furnished by me",
  "NPS": "the NPS statement furnished by me",
  "Other Retirement Benefits (PPF, etc.)": "the passbook/statement furnished by me",
  "Vehicle": "the value declared by me",
  "Immovable Property": "the purchase deed/allotment documents furnished by me, considered at cost",
  "Immovable Property (Foreign)": "the purchase deed/allotment documents furnished by me, considered at cost",
  "ESOP / RSU (Foreign)": "the broker/custodian statement furnished by me",
  "Home Loan": "the loan statement furnished by me",
  "Car Loan": "the loan statement furnished by me",
  "Credit Card": "my confirmation",
  "Other Liability": "the statement/confirmation furnished by me",
};

function buildAssetConfirmationClause(item) {
  var sourceDoc = SOURCE_DOCUMENT_PHRASES[item.section] || "the documents furnished by me";
  var currencyNote =
    item.currency && item.currency !== "INR"
      ? ", held in " + item.currency + " and converted into INR at the exchange rate adopted for this purpose,"
      : "";
  return (
    "That the " +
    item.particulars +
    " amounting to " +
    formatINR(item.amount) +
    currencyNote +
    " has been considered on the basis of " +
    sourceDoc +
    ", and I confirm the correctness thereof as on the Valuation Date."
  );
}

function buildLiabilityConfirmationClause(item) {
  var sourceDoc = SOURCE_DOCUMENT_PHRASES[item.section] || "the documents furnished by me";
  return (
    "That the outstanding " +
    item.particulars +
    " amounting to " +
    formatINR(item.amount) +
    " as on the Valuation Date is based on " +
    sourceDoc +
    ", and I confirm the correctness thereof."
  );
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Net Worth Certificate")
    .addItem("Generate Documents...", "openGenerateDocumentsDialog")
    .addToUi();
}

function openGenerateDocumentsDialog() {
  var html = HtmlService.createHtmlOutputFromFile("GenerateDialog").setWidth(480).setHeight(620);
  SpreadsheetApp.getUi().showModalDialog(html, "Generate Net Worth Certificate Documents");
}

/** Called from GenerateDialog.html to populate the submission dropdown. */
function listSubmissions() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return [];
  var data = sheet.getDataRange().getValues();
  var header = data[0];
  var idx = headerIndex(header);
  var seen = {};
  var options = [];
  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    var id = row[idx["Submission ID"]];
    if (!id || seen[id]) continue;
    seen[id] = true;
    var label = (row[idx["Full Name"]] || "(no name)") + " — as on " + (row[idx["As Of Date"]] || "?") +
      " — submitted " + Utilities.formatDate(new Date(row[idx["Timestamp"]]), Session.getScriptTimeZone(), "dd-MMM-yyyy");
    options.push({ id: id, label: label });
  }
  return options;
}

/** Called from GenerateDialog.html once a submission is picked, to find which
 * foreign currencies need an exchange rate entered. */
function listForeignCurrencies(submissionId) {
  var rows = getSubmissionRows(submissionId).rows;
  var idx = getSubmissionRows(submissionId).idx;
  var currencies = {};
  rows.forEach(function (r) {
    var currency = r[idx["Currency"]];
    if (currency && currency !== "INR") currencies[currency] = true;
  });
  return Object.keys(currencies);
}

function listSigningPartners() {
  return SIGNING_PARTNERS;
}

function headerIndex(header) {
  var idx = {};
  header.forEach(function (h, i) {
    idx[h] = i;
  });
  return idx;
}

function getSubmissionRows(submissionId) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  var data = sheet.getDataRange().getValues();
  var header = data[0];
  var idx = headerIndex(header);
  var rows = data.slice(1).filter(function (r) {
    return r[idx["Submission ID"]] === submissionId;
  });
  return { header: header, idx: idx, rows: rows };
}

/**
 * Pulls a submission's line items, converts any foreign-currency amounts to
 * INR using the rates supplied at generation time, and groups everything
 * into the three certificate categories plus a liabilities total.
 */
function buildCertificateData(submissionId, exchangeRates) {
  var data = getSubmissionRows(submissionId);
  var idx = data.idx;
  var rows = data.rows;
  if (!rows.length) throw new Error("No rows found for Submission ID: " + submissionId);

  var profile = {
    fullName: rows[0][idx["Full Name"]],
    email: rows[0][idx["Email"]],
    address: rows[0][idx["Address"]],
    purpose: rows[0][idx["Purpose"]],
    asOfDate: rows[0][idx["As Of Date"]],
    residentialStatus: rows[0][idx["Residential Status"]],
    applicantType: rows[0][idx["Applicant Type"]],
  };

  var categories = {};
  CATEGORY_ORDER.forEach(function (c) {
    categories[c] = [];
  });
  var liabilities = [];

  rows.forEach(function (r) {
    var assetLiability = r[idx["Asset/Liability"]];
    var section = r[idx["Section"]];
    var description = r[idx["Description"]];
    var currency = r[idx["Currency"]];
    var amount = r[idx["Amount"]];
    // Blank AND zero-value entries are both treated as "not provided" — no
    // line item, no category heading, nothing shown in either document.
    if (amount === "" || amount === null || amount === undefined || Number(amount) === 0) return;

    var inrAmount = Number(amount);
    if (currency && currency !== "INR") {
      var rate = Number(exchangeRates[currency]);
      if (!rate) throw new Error("Missing/invalid exchange rate for " + currency);
      inrAmount = Number(amount) * rate;
    }

    var particulars = description ? section + " - " + description : section;
    var item = {
      section: section,
      particulars: particulars,
      amount: inrAmount,
      currency: currency || "INR",
      originalAmount: Number(amount),
    };

    if (assetLiability === "Liability") {
      liabilities.push(item);
    } else if (assetLiability === "Asset") {
      var category = SECTION_CATEGORY[section] || "Other Movable Properties";
      categories[category].push(item);
    }
  });

  function sum(list) {
    return list.reduce(function (s, i) {
      return s + i.amount;
    }, 0);
  }

  var totals = {};
  CATEGORY_ORDER.forEach(function (c) {
    totals[c] = sum(categories[c]);
  });
  var totalAssets = CATEGORY_ORDER.reduce(function (s, c) {
    return s + totals[c];
  }, 0);
  var totalLiabilities = sum(liabilities);

  return {
    profile: profile,
    categories: categories,
    totals: totals,
    liabilities: liabilities,
    totalAssets: totalAssets,
    totalLiabilities: totalLiabilities,
    netWorth: totalAssets - totalLiabilities,
  };
}

/**
 * Main entry point called from GenerateDialog.html's submit button.
 * `runtime` fields: submissionId, requestorName, clientAddress, clientPan,
 * signingPartnerName, udin, place, signDate (yyyy-mm-dd string),
 * letterDate (yyyy-mm-dd string), exchangeRates ({ USD: "93.5", ... }).
 */
function generateDocuments(runtime) {
  var certData = buildCertificateData(runtime.submissionId, runtime.exchangeRates || {});
  var partner = SIGNING_PARTNERS.filter(function (p) {
    return p.name === runtime.signingPartnerName;
  })[0];
  if (!partner) throw new Error("Unknown signing partner: " + runtime.signingPartnerName);
  runtime.signingPartnerMembership = partner.membershipNo;

  var folder = getOrCreateOutputFolder();
  var certLinks = generateNetWorthCertificateDoc(certData, runtime, folder);
  var letterLinks = generateConfirmationLetterDoc(certData, runtime, folder);

  return {
    certificate: certLinks,
    letter: letterLinks,
    netWorth: formatINR(certData.netWorth),
  };
}

function getOrCreateOutputFolder() {
  var folders = DriveApp.getFoldersByName(OUTPUT_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(OUTPUT_FOLDER_NAME);
}

function moveAndLink(doc, folder) {
  var file = DriveApp.getFileById(doc.getId());
  folder.addFile(file);
  DriveApp.getRootFolder().removeFile(file);
  return {
    docUrl: doc.getUrl(),
    docxUrl: "https://docs.google.com/document/d/" + doc.getId() + "/export?format=docx",
  };
}

// ---- formatting helpers ----

function parseDateInput(value) {
  if (!value) return new Date();
  if (Object.prototype.toString.call(value) === "[object Date]") return value;
  return new Date(value + "T00:00:00");
}

function formatDateLong(value) {
  return Utilities.formatDate(parseDateInput(value), Session.getScriptTimeZone(), "dd MMMM yyyy");
}

function formatDateShort(value) {
  return Utilities.formatDate(parseDateInput(value), Session.getScriptTimeZone(), "dd MMM yyyy");
}

// ---- Google Doc builders ----
//
// IMPORTANT: DocumentApp carries the previous text run's style (bold,
// italic, underline, color) forward into whatever gets appended next —
// paragraphs, list items AND table cells alike — the same way typing in the
// Docs UI continues in whatever style the cursor is currently in. Leaving an
// attribute "unset" does NOT mean "off" — it means "whatever it last was."
// Every paragraph/list item/table cell below is therefore built through
// styledParagraph()/styledListItem()/tableCell(), which explicitly set
// bold/italic/underline/color every single time, so nothing can leak from
// one element into the next (e.g. an underlined heading bleeding underline
// into the table that follows it).

function styledParagraph(body, text, opts) {
  opts = opts || {};
  var p = body.appendParagraph(text);
  var t = p.editAsText();
  t.setBold(!!opts.bold);
  t.setItalic(!!opts.italic);
  t.setUnderline(!!opts.underline);
  t.setForegroundColor(opts.color || "#000000");
  if (opts.fontSize) t.setFontSize(opts.fontSize);
  if (opts.heading) p.setHeading(opts.heading);
  if (opts.align) p.setAlignment(opts.align);
  return p;
}

function styledListItem(body, text, opts) {
  opts = opts || {};
  var li = body.appendListItem(text);
  var t = li.editAsText();
  t.setBold(!!opts.bold);
  t.setItalic(!!opts.italic);
  t.setUnderline(!!opts.underline);
  t.setForegroundColor(opts.color || "#000000");
  li.setGlyphType(DocumentApp.GlyphType.NUMBER);
  return li;
}

// Same explicit-style-every-time treatment for table cells.
function tableCell(row, text, opts) {
  opts = opts || {};
  var cell = row.appendTableCell(text);
  cell.setBold(!!opts.bold);
  cell.setItalic(!!opts.italic);
  cell.setUnderline(!!opts.underline);
  return cell;
}

function addFirmHeader(body) {
  styledParagraph(body, "SIKKA RASTOGI & COMPANY", {
    bold: true,
    heading: DocumentApp.ParagraphHeading.HEADING1,
    align: DocumentApp.HorizontalAlignment.CENTER,
  });
  styledParagraph(body, "Chartered Accountants", {
    italic: true,
    align: DocumentApp.HorizontalAlignment.CENTER,
  });
  body.appendHorizontalRule();
}

// A real, repeating Docs footer (bottom of every page) rather than a
// paragraph appended into the body flow — the latter only ever lands
// wherever the content happens to end, not pinned to the page bottom.
function addFirmFooter(doc) {
  var footer = doc.addFooter();
  var p = footer.appendParagraph(
    "201, Tower 30, Emaar Emerald Floors Premier, Sector-65, Gurugram, Haryana - 122001\n" +
      "Mobile: 9899160534, 9582061873  Email: sikkarastogicompany@gmail.com"
  );
  var t = p.editAsText();
  t.setBold(false);
  t.setItalic(false);
  t.setUnderline(false);
  t.setForegroundColor("#666666");
  t.setFontSize(9);
  p.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
}

function addSubheading(body, text) {
  return styledParagraph(body, text, {
    bold: true,
    underline: true,
    heading: DocumentApp.ParagraphHeading.HEADING3,
  });
}

function generateNetWorthCertificateDoc(certData, runtime, folder) {
  var doc = DocumentApp.create(
    "Net Worth Certificate - " + certData.profile.fullName + " - as on " + certData.profile.asOfDate
  );
  var body = doc.getBody();
  body.clear();
  addFirmFooter(doc);

  addFirmHeader(body);

  var isNRI = certData.profile.residentialStatus === "Non-Resident";
  styledParagraph(
    body,
    "Independent Practitioner's Certificate on Net Wealth as at " + formatDateLong(certData.profile.asOfDate),
    { bold: true, heading: DocumentApp.ParagraphHeading.HEADING2, align: DocumentApp.HorizontalAlignment.CENTER }
  );
  styledParagraph(body, "To Whomsoever It May Concern", {
    bold: true,
    align: DocumentApp.HorizontalAlignment.CENTER,
  });

  styledParagraph(
    body,
    "This certificate is issued upon the request of " +
      runtime.requestorName +
      ", acting on behalf of " +
      certData.profile.fullName +
      " who is " +
      (isNRI ? "a Non Resident Indian" : "a Resident Indian") +
      " having permanent address in India as " +
      runtime.clientAddress +
      ", for the purpose of " +
      certData.profile.purpose +
      ".",
    {}
  );

  addSubheading(body, "Management's Responsibility");
  styledParagraph(
    body,
    "The preparation of the statement of net wealth of " +
      certData.profile.fullName +
      " as at " +
      formatDateLong(certData.profile.asOfDate) +
      " (the 'Statement') is the responsibility of the client. This responsibility includes maintenance of supporting documentation, bank statements and other relevant evidence.",
    {}
  );

  addSubheading(body, "Practitioner's Responsibility");
  styledParagraph(
    body,
    "Our responsibility is to issue this certificate based on the information and documents provided by the client for the financial statements as submitted.",
    {}
  );
  styledParagraph(
    body,
    "We conducted our engagement in accordance with the Guidance Note on Reports or Certificates for Special Purposes issued by the Institute of Chartered Accountants of India (ICAI), which requires us to comply with the ethical requirements of the ICAI's Code of Ethics and applicable Standards on Quality Control (SQC 1). This engagement does not constitute an audit or review and hence, we do not express an audit opinion or review conclusion on the Statement.",
    {}
  );

  addSubheading(body, "Basis of Information");
  styledParagraph(
    body,
    "The details of the net wealth are as under, based solely on information and documents submitted by the client:",
    {}
  );

  var summary = body.appendTable();
  var summaryHeader = summary.appendTableRow();
  tableCell(summaryHeader, "Particulars", { bold: true });
  tableCell(summaryHeader, "Amount (₹)", { bold: true });
  CATEGORY_ORDER.forEach(function (cat) {
    if (!certData.totals[cat]) return;
    var row = summary.appendTableRow();
    tableCell(row, cat, {});
    tableCell(row, formatINR(certData.totals[cat]), {});
  });
  // Unlike the category rows above, this one always shows — even at ₹0 — so
  // the certificate always states the liabilities position explicitly.
  var liabRow = summary.appendTableRow();
  tableCell(liabRow, "Less: Liabilities", {});
  tableCell(liabRow, "(" + formatINR(certData.totalLiabilities) + ")", {});
  var netRow = summary.appendTableRow();
  tableCell(netRow, "NET WEALTH", { bold: true });
  tableCell(netRow, formatINR(certData.netWorth), { bold: true });
  var rounded = Math.round(certData.netWorth / 100) * 100;
  var roundedRow = summary.appendTableRow();
  tableCell(roundedRow, "Or Say (Rounded to nearest ₹100)", {});
  tableCell(roundedRow, formatINR(rounded), {});

  styledParagraph(body, amountToIndianRupeesWords(certData.netWorth), { italic: true });

  addSubheading(body, "Opinion");
  styledParagraph(
    body,
    "Based on our examination of the information and explanations provided, we hereby certify that the Net Wealth of " +
      certData.profile.fullName +
      " as on " +
      formatDateLong(certData.profile.asOfDate) +
      " amounts to " +
      amountToIndianRupeesWords(certData.netWorth) +
      ". We have not conducted an audit or review and accordingly do not express any assurance or opinion on the accuracy, completeness, or fairness of the net wealth position stated above.",
    {}
  );

  addSubheading(body, "Restriction on Use");
  styledParagraph(
    body,
    "This certificate is addressed to and provided for the exclusive use of " +
      runtime.requestorName +
      " for " +
      certData.profile.fullName +
      " for " +
      certData.profile.purpose +
      ". It should not be used for any other purpose or disclosed to any other person without our prior written consent.",
    {}
  );

  styledParagraph(body, "", {});
  styledParagraph(body, "For Sikka Rastogi & Company", { bold: true });
  styledParagraph(body, "FRN: " + FIRM_FRN, {});
  styledParagraph(body, "Chartered Accountants", {});
  styledParagraph(body, "", {});
  styledParagraph(body, "", {});
  styledParagraph(body, "(" + runtime.signingPartnerName + ")", { bold: true });
  styledParagraph(body, "Membership No.: " + runtime.signingPartnerMembership, { bold: true });
  styledParagraph(body, "Partner", { bold: true });
  styledParagraph(body, "Place and Date: " + runtime.place + ", " + formatDateShort(runtime.signDate), { bold: true });
  styledParagraph(body, "UDIN: " + (runtime.udin || "[TO BE UPDATED]"), { bold: true });
  styledParagraph(
    body,
    "Enclosure: Statement of Net Wealth of " + certData.profile.fullName + " as on " + formatDateLong(certData.profile.asOfDate),
    { italic: true }
  );

  body.appendPageBreak();
  addStatementOfNetWealth(body, certData);

  doc.saveAndClose();
  return moveAndLink(doc, folder);
}

function addStatementOfNetWealth(body, certData) {
  styledParagraph(
    body,
    "Statement of Net Wealth of " + certData.profile.fullName + " as at " + formatDateLong(certData.profile.asOfDate),
    { bold: true, underline: true }
  );

  CATEGORY_ORDER.forEach(function (category) {
    var items = certData.categories[category];
    if (!items.length) return;
    styledParagraph(body, category, { bold: true });
    var table = body.appendTable();
    var header = table.appendTableRow();
    tableCell(header, "Sr.", { bold: true });
    tableCell(header, "Particulars", { bold: true });
    tableCell(header, "Amount (₹)", { bold: true });
    items.forEach(function (item, i) {
      var row = table.appendTableRow();
      tableCell(row, String(i + 1), {});
      var cellText = item.particulars;
      if (item.currency !== "INR") {
        cellText += " (" + item.originalAmount.toLocaleString() + " " + item.currency + ")";
      }
      tableCell(row, cellText, {});
      tableCell(row, formatINR(item.amount), {});
    });
    var totalRow = table.appendTableRow();
    tableCell(totalRow, "", {});
    tableCell(totalRow, "Total — " + category, { bold: true });
    tableCell(totalRow, formatINR(certData.totals[category]), { bold: true });
    styledParagraph(body, "", {});
  });

  // Total Assets — right after the asset categories, before liabilities.
  var totalAssetsTable = body.appendTable();
  var totalAssetsRow = totalAssetsTable.appendTableRow();
  tableCell(totalAssetsRow, "Total Assets", { bold: true });
  tableCell(totalAssetsRow, formatINR(certData.totalAssets), { bold: true });
  styledParagraph(body, "", {});

  if (certData.liabilities.length) {
    styledParagraph(body, "Liabilities", { bold: true });
    var liabTable = body.appendTable();
    var liabHeader = liabTable.appendTableRow();
    tableCell(liabHeader, "Sr.", { bold: true });
    tableCell(liabHeader, "Particulars", { bold: true });
    tableCell(liabHeader, "Amount (₹)", { bold: true });
    certData.liabilities.forEach(function (item, i) {
      var row = liabTable.appendTableRow();
      tableCell(row, String(i + 1), {});
      tableCell(row, item.particulars, {});
      tableCell(row, formatINR(item.amount), {});
    });
    var liabTotalRow = liabTable.appendTableRow();
    tableCell(liabTotalRow, "", {});
    tableCell(liabTotalRow, "Total — Liabilities", { bold: true });
    tableCell(liabTotalRow, formatINR(certData.totalLiabilities), { bold: true });
    styledParagraph(body, "", {});
  }

  var netTable = body.appendTable();
  var netRow = netTable.appendTableRow();
  tableCell(netRow, "Net Wealth", { bold: true });
  tableCell(netRow, formatINR(certData.netWorth), { bold: true });

  styledParagraph(body, amountToIndianRupeesWords(certData.netWorth), { italic: true });
}

function generateConfirmationLetterDoc(certData, runtime, folder) {
  var doc = DocumentApp.create(
    "Client Confirmation Letter - " + certData.profile.fullName + " - as on " + certData.profile.asOfDate
  );
  var body = doc.getBody();
  body.clear();
  addFirmFooter(doc);

  styledParagraph(body, "CLIENT CONFIRMATION CUM REPRESENTATION LETTER", {
    bold: true,
    align: DocumentApp.HorizontalAlignment.CENTER,
  });
  styledParagraph(body, "Date: " + formatDateShort(runtime.letterDate), {});
  styledParagraph(body, "To,", {});
  styledParagraph(body, "M/s Sikka Rastogi & Company", {});
  styledParagraph(body, "Chartered Accountants", {});
  styledParagraph(body, "Subject: Confirmation of Information for Issuance of Net Worth Certificate", { bold: true });

  styledParagraph(
    body,
    "I hereby confirm and declare that the information and documents furnished by me for issuance of the Net Worth Certificate as on " +
      formatDateLong(certData.profile.asOfDate) +
      " are true, complete and correct to the best of my knowledge and belief.",
    {}
  );
  styledParagraph(body, "I further confirm the following:", {});

  var isNRI = certData.profile.residentialStatus === "Non-Resident";
  var clauses = [];
  clauses.push(
    "That the purpose of obtaining this Net Worth Certificate is to support " +
      certData.profile.purpose +
      ", and that the certificate is being obtained solely for submission for this stated purpose. I shall not use, circulate, or rely upon this certificate for any other purpose without prior written intimation to you."
  );
  clauses.push(
    isNRI
      ? "That I am a Non-Resident Indian (NRI) as per the provisions of the Foreign Exchange Management Act, 1999 and the Income-tax Act, 1961, as on the Valuation Date."
      : "That I am a Resident of India as per the provisions of the Income-tax Act, 1961, as on the Valuation Date."
  );
  clauses.push(
    "That the assets considered for the purpose of this certificate, together with their values as on the Valuation Date, are set out in the Schedule of Assets at Annexure A" +
      (certData.liabilities.length
        ? ", and the liabilities considered are set out in the Schedule of Liabilities at Annexure B, which together form an integral part of this letter."
        : ", which forms an integral part of this letter.")
  );
  // One confirmation clause per asset and per liability, generated from the
  // Sheet data — generic, standard-practice source-document wording (see
  // SOURCE_DOCUMENT_PHRASES). Edit any individual clause after generation if
  // a particular item needs something more specific noted.
  CATEGORY_ORDER.forEach(function (category) {
    certData.categories[category].forEach(function (item) {
      clauses.push(buildAssetConfirmationClause(item));
    });
  });
  certData.liabilities.forEach(function (item) {
    clauses.push(buildLiabilityConfirmationClause(item));
  });

  clauses.push(
    "I confirm that all assets listed in Annexure A are legally and beneficially owned by me, that I have full right, title, and authority to disclose the same for this purpose, and that none of the said assets are held benami or on behalf of any other person."
  );
  if (isNRI) {
    clauses.push(
      "That (a) disclosure of foreign assets in Schedule FA of my Income Tax Return is not applicable to me, as I do not qualify as a Resident and Ordinarily Resident under the Income-tax Act, 1961, for the relevant assessment year, to the extent applicable; (b) any foreign assets disclosed above have been acquired and are held by me in compliance with the applicable provisions of the Foreign Exchange Management Act, 1999; (c) my Indian assets and bank accounts disclosed above are maintained on a repatriable/non-repatriable basis, as applicable, in accordance with the FEMA regulations governing Non-Resident Indians; and (d) I have complied with all reporting requirements, if any, prescribed by the Reserve Bank of India applicable to my status as an NRI in relation to the assets disclosed above."
    );
  }
  clauses.push("I request you to issue the Net Worth Certificate on the above basis and on the strength of the above representations and confirmations.");
  clauses.push(
    "I confirm that there are no other material liabilities, encumbrances or contingent liabilities required to be disclosed which would materially affect the Net Worth as certified."
  );
  clauses.push(
    "I understand that M/s Sikka Rastogi & Company has relied upon the information, confirmations and documents furnished by me and has not carried out an independent verification or valuation of the assets except to the extent considered appropriate."
  );
  clauses.push(
    "I undertake to indemnify and keep indemnified M/s Sikka Rastogi & Company against any loss, claim, liability or consequence arising due to any incorrect, incomplete or misleading information furnished by me."
  );

  // No manual "1. " prefix — appendListItem + GlyphType.NUMBER already numbers these.
  clauses.forEach(function (text) {
    styledListItem(body, text, {});
  });

  styledParagraph(body, "I request you to issue the Net Worth Certificate on the above basis.", {});
  styledParagraph(body, "For and on behalf of", {});
  styledParagraph(body, "", {});
  styledParagraph(body, "(Signature)", {});
  styledParagraph(body, "Name: " + certData.profile.fullName, {});
  styledParagraph(body, "PAN: " + (runtime.clientPan || "[TO BE ADDED]"), {});
  styledParagraph(body, "Date: " + formatDateShort(runtime.letterDate), {});
  styledParagraph(body, "Place: " + (runtime.place || ""), {});

  body.appendPageBreak();
  addScheduleOfAssets(body, certData);

  doc.saveAndClose();
  return moveAndLink(doc, folder);
}

function addScheduleOfAssets(body, certData) {
  styledParagraph(body, "Annexure A – Schedule of Assets as on " + formatDateLong(certData.profile.asOfDate), {
    bold: true,
    underline: true,
    align: DocumentApp.HorizontalAlignment.CENTER,
  });

  var table = body.appendTable();
  var header = table.appendTableRow();
  tableCell(header, "S.No", { bold: true });
  tableCell(header, "Particulars", { bold: true });
  tableCell(header, "Basis / Source Document", { bold: true });
  tableCell(header, "Amount (INR)", { bold: true });

  var sr = 1;
  CATEGORY_ORDER.forEach(function (category) {
    certData.categories[category].forEach(function (item) {
      var row = table.appendTableRow();
      tableCell(row, String(sr++), {});
      tableCell(row, item.particulars, {});
      tableCell(row, SOURCE_DOCUMENT_LABELS[item.section] || "Statement furnished by client", {});
      tableCell(row, formatINR(item.amount), {});
    });
  });

  var totalRow = table.appendTableRow();
  tableCell(totalRow, "", {});
  tableCell(totalRow, "Total Assets", { bold: true });
  tableCell(totalRow, "", {});
  tableCell(totalRow, formatINR(certData.totalAssets), { bold: true });

  if (certData.liabilities.length) {
    styledParagraph(body, "", {});
    styledParagraph(body, "Annexure B – Schedule of Liabilities as on " + formatDateLong(certData.profile.asOfDate), {
      bold: true,
      underline: true,
      align: DocumentApp.HorizontalAlignment.CENTER,
    });

    var liabTable = body.appendTable();
    var liabHeader = liabTable.appendTableRow();
    tableCell(liabHeader, "S.No", { bold: true });
    tableCell(liabHeader, "Particulars", { bold: true });
    tableCell(liabHeader, "Basis / Source Document", { bold: true });
    tableCell(liabHeader, "Amount (INR)", { bold: true });

    certData.liabilities.forEach(function (item, i) {
      var row = liabTable.appendTableRow();
      tableCell(row, String(i + 1), {});
      tableCell(row, item.particulars, {});
      tableCell(row, SOURCE_DOCUMENT_LABELS[item.section] || "Statement furnished by client", {});
      tableCell(row, formatINR(item.amount), {});
    });

    var liabTotalRow = liabTable.appendTableRow();
    tableCell(liabTotalRow, "", {});
    tableCell(liabTotalRow, "Total Liabilities", { bold: true });
    tableCell(liabTotalRow, "", {});
    tableCell(liabTotalRow, formatINR(certData.totalLiabilities), { bold: true });
  }
}
