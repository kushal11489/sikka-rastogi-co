# Sikka Rastogi & Company — Website

Static site for Sikka Rastogi & Company, Chartered Accountants (Sector 65, Gurugram).
Built with **Astro + Tailwind CSS** — compiles to plain HTML/CSS/JS, no server required.

## Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs static site to dist/
npm run preview   # preview the production build locally
```

## Structure

- `src/pages` — routes (`/`, `/about`, `/services`, `/team`, `/insights`, `/forms-and-formats`, `/contact`, `/privacy`, `/terms`)
- `src/content/blog` — Insights articles (Markdown, via Astro Content Collections)
- `src/data/site.ts` — firm details, services, partners (single source of truth)
- `src/data/formsAndFormats.ts` — Forms & Formats page content: categories (Income Tax, GST,
  Company Law, FEMA, Trust, Others), each with checklist items and optional file downloads.
  To add a downloadable format: drop the file in `public/downloads/<category>/<file>`, then add
  a `{ label, url: "/downloads/<category>/<file>" }` entry to that item's `downloads` array.
- `src/components`, `src/layouts` — shared UI

## Remaining TODOs

- [ ] Contact form: replace `YOUR_FORM_ID` in `src/components/Contact.astro` with a real [Formspree](https://formspree.io) form ID, or remove the form and rely on the phone/email/WhatsApp links
- [ ] Net Worth Certificate form: deploy `tools/apps-script/net-worth-certificate.gs` as a Google Apps Script Web App (setup steps are in that file's header comment), then set `APPS_SCRIPT_URL` locally (`.env`) and as a GitHub Actions secret (see below)
- [ ] Document generation: fill in `FIRM_FRN` and each partner's real `membershipNo` at the top of `tools/apps-script/DocumentGeneration.gs` before generating any real certificate
- [ ] Replace `public/logo.svg`, `public/favicon.svg`, `public/og-image.png` with the firm's real logo once designed
- [ ] Add partner photos (currently initials-only avatars in `PartnerCard.astro`)
- [ ] Have a partner review site copy against current ICAI advertisement guidelines before publishing

## Net Worth Certificate form backend

`/net-worth-certificate` posts to a Google Apps Script Web App instead of a third-party form
service, so submissions land directly in a Google Sheet in your own Google account rather than
a vendor's database. The script lives at `tools/apps-script/net-worth-certificate.gs` — its
header comment has full setup steps (create a Sheet, paste the script into Apps Script, deploy
as a Web App, copy the URL into the form). It's free with no meaningful volume limits.

Each submission writes one row **per line item** (one row for Shares and Securities, one per
bank account, one per loan, etc.) rather than one row per person, with a single numeric `Amount`
column — so you can select that column and `SUM()` it directly, or `SUMIF` by
Category/Section/Currency. All rows from one submission share a `Submission ID` column so you
can filter back to a single person's full certificate.

One tradeoff: Apps Script Web Apps don't return CORS headers, so the browser can't read the
response back (a `no-cors` fetch). The site shows a success message once the request goes out
without a network error — it can't distinguish "Apps Script processed it" from "Apps Script had
a bug," so it's worth doing a real test submission after deploying and checking the Sheet.

**The Web App URL is not committed to the repo.** It's not a true secret — a static site's
client-side POST target ends up visible in the deployed page's HTML/JS regardless — but keeping
it out of git avoids it being trivially discoverable by bots that scan public GitHub repos for
exposed Apps Script/webhook URLs specifically to spam them.

- **Local dev:** copy `.env.example` to `.env` and fill in the real URL.
- **Production build (GitHub Actions):** add a repo secret named `APPS_SCRIPT_URL` — repo
  **Settings → Secrets and variables → Actions → New repository secret** — with the same URL.
  `.github/workflows/deploy.yml` already passes it through to the build.

The Apps Script itself only exposes `doPost` (no `doGet`), so even if someone finds the URL,
they can't read back other people's past submissions through it — the realistic risk is spam
rows or quota exhaustion from repeated bogus POSTs, not a data leak.

## Admin: generating Net Worth Certificate documents

Same Apps Script project as above, since it needs to read the Sheet the intake form writes to.
Three more files go into the same Apps Script project (Extensions → Apps Script → "+" next to
Files to add each one):

- `tools/apps-script/NumberToWords.gs` — converts amounts to words (verified against the sample
  certificate's exact wording during development)
- `tools/apps-script/DocumentGeneration.gs` — the menu, the Sheet → certificate-category
  aggregation logic, and the two Google Doc generators
- `tools/apps-script/GenerateDialog.html` — the form the admin fills in (must be named exactly
  `GenerateDialog` as an HTML file type in Apps Script, not `.gs`)

**Before first use:** open `DocumentGeneration.gs` and fill in `FIRM_FRN` and both partners'
real `membershipNo` — these are placeholders.

**To use:** open the Sheet → menu bar → **Net Worth Certificate → Generate Documents...** →
pick a submission → fill in what's only known at signing time (who requested it, the client's
PAN/address for the letter, exchange rates if the submission has foreign-currency assets,
signing partner, UDIN, place/date) → Generate. It produces two Google Docs (with .docx download
links) in a Drive folder called "Net Worth Certificate — Generated Documents": the certificate,
and the confirmation letter.

**Both documents generate end-to-end**, including the Confirmation Letter's representation
clauses — one auto-written per asset/liability line item, using generic, standard-practice
source-document wording per Section (`SOURCE_DOCUMENT_LABELS` / `SOURCE_DOCUMENT_PHRASES` in
`DocumentGeneration.gs`: "the bank statement furnished by me", "the EPFO statement furnished by
me", etc.), matching how the *normal* case reads in a real signed letter — every amount is
backed by a standard document type. The letter carries one general "auto-generated draft —
review before sending" note near the top rather than per-clause flags. If a specific item needs
something more noted (a statement from a notably different date, an unusual valuation basis),
the CA edits that one generated clause directly — same as reviewing any drafted letter before
signing. To change the wording used for a given asset type, edit the two label maps at the top
of `DocumentGeneration.gs`.

**This part of the code is unverified against real Apps Script/Docs execution** — the data
aggregation and number-to-words logic were tested (see conversation history: the AED conversion
and amount-in-words were checked against the real sample certificate and matched exactly), but
the `DocumentApp` calls that actually build the Google Docs couldn't be run outside a real Apps
Script environment. Do a test generation and report back anything that looks off.

## Deployment

Deploys automatically to GitHub Pages on every push to `main` via `.github/workflows/deploy.yml`.
The custom domain is configured through `public/CNAME` and `astro.config.mjs` (`site`) —
DNS must point to GitHub Pages (see GitHub repo Settings → Pages).

## Tech stack

- [Astro](https://astro.build) — static site generation + Content Collections
- [Tailwind CSS](https://tailwindcss.com) — styling
- No client-side framework, no database, no server
