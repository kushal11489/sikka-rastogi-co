# Sikka Rastogi & Company — Website

Static website for Sikka Rastogi & Company, Chartered Accountants (Sector 65, Gurugram).
Built with **Astro + Tailwind CSS** — compiles to plain HTML/CSS/JS with no server required,
so it can be hosted for free.

## Pages

- `/` — Home
- `/about` — About the firm
- `/services` — Full list of services
- `/team` — Partner profiles (CA Vaishali Sikka Mahajan, CA Kopal Rastogi)
- `/insights` — Articles (blog) on tax, GST and compliance topics
- `/contact` — Contact form, address, map
- `/privacy`, `/terms` — Legal pages

## Local development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs static site to dist/
npm run preview   # preview the production build locally
```

## Before you launch — replace these placeholders

Everything below lives in one place: **`src/data/site.ts`**.

- [ ] `firm.addressLine1` — office/building name (currently `[Office No./Building Name]`)
- [ ] `firm.phone` / `firm.phoneHref` — real phone number
- [ ] `firm.whatsapp` — real WhatsApp number (`https://wa.me/91XXXXXXXXXX`)
- [ ] `firm.email` — real firm email address
- [ ] `partners[].bio` — full partner profiles, ICAI membership details, experience, specialisations
- [ ] Partner photos — currently initials-only avatars (`PartnerCard.astro`); swap in real photos when available
- [ ] `public/logo.svg` / `public/favicon.svg` / `public/og-image.png` — replace with the firm's real logo once designed
- [ ] `astro.config.mjs` → `site` — set to your real domain once registered (currently `sikkarastogicompany.com`)
- [ ] `src/components/Contact.astro` → form `action` — replace `YOUR_FORM_ID` (see below)

**Note on ICAI advertising guidelines:** the Institute of Chartered Accountants of India has
specific rules on what a CA firm's website may and may not contain (e.g. restrictions on
soliciting, promotional language, and what details can be published). Have a partner review
final copy against the current ICAI website/advertisement guidelines before publishing.

## Contact form (free tier)

The contact form posts to [Formspree](https://formspree.io), which has a free tier (50
submissions/month) and requires no backend. Sign up, create a form, and paste your form ID into
`src/components/Contact.astro`:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" ...>
```

Alternatively, remove the form and rely on the phone/email/WhatsApp links already on the
Contact page — zero setup required.

## Deploying for free

### Option A: GitHub Pages (included, recommended)

This repo includes `.github/workflows/deploy.yml`, which builds and deploys automatically on
every push to `main`.

1. Create a GitHub repo and push this project to it.
2. In the repo, go to **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` — the site deploys automatically to `https://<username>.github.io/<repo>/`.
4. If you're **not** using a custom domain, uncomment the `base: '/<repo>'` line in
   `astro.config.mjs` and set it to your repo name, so internal links resolve correctly.
5. To use a custom domain, add it under **Settings → Pages → Custom domain** and update
   `site` in `astro.config.mjs` to match (no `base` needed in that case).

### Option B: Netlify or Cloudflare Pages

Both have generous free tiers and pick up this project with zero config:

- Connect the GitHub repo.
- Build command: `npm run build`
- Output directory: `dist`

`public/_redirects` (www redirect) and `public/_headers` (security headers) are already set up
for these platforms; GitHub Pages ignores them harmlessly.

## SEO & "AI answer engine" optimization

**No website change can guarantee a #1 Google ranking or being the answer
ChatGPT/Claude give for "CA in Gurugram."** Both depend heavily on factors this
codebase doesn't control — competition, backlinks, reviews, business
verification, and how much authority the domain builds up over time. What's
built into the site is everything on-site that's within your control:

**Already done, on-site:**
- Per-page title/meta description, canonical URLs, Open Graph/Twitter cards
- `AccountingService`/`LocalBusiness` structured data (JSON-LD) with address,
  geo-coordinates, opening hours, services catalog — this is what lets Google
  show a rich result and what AI systems parse to extract firm facts reliably
- `BreadcrumbList` and `FAQPage` structured data
- `Article` structured data on every Insights post
- Auto-generated `sitemap-index.xml` (via `@astrojs/sitemap`) and `robots.txt`
  that explicitly doesn't block AI crawlers (GPTBot, ClaudeBot, PerplexityBot,
  Google-Extended, etc.)
- `llms.txt` — an emerging convention giving AI systems a concise, structured
  summary of the site (see [llmstxt.org](https://llmstxt.org))
- An `/insights` article section — content depth and freshness are ranking
  signals for Google, and give AI systems more indexed, citable material about
  the firm
- Fast, static output (no server round-trip) — good Core Web Vitals out of the box
- Semantic HTML, descriptive alt text, mobile-responsive layout

**What you should do off-site (this is most of what actually moves rankings):**
- [ ] **Google Business Profile** — create/claim one for the firm with the
      Sector 65 address; this is the single biggest lever for "CA near me" /
      "CA in Gurugram" style local search and map results
- [ ] **Google Search Console** — verify the domain, submit
      `sitemap-index.xml`, monitor indexing
- [ ] **Bing Webmaster Tools** — same idea; Bing's index also powers Microsoft
      Copilot's web results
- [ ] **Consistent NAP** (Name, Address, Phone) across every listing — ICAI
      firm directory, Justdial, Sulekha, IndiaMART, LinkedIn company page —
      inconsistent details across the web actively hurt local SEO
- [ ] **Genuine client reviews** on Google Business Profile — do not fabricate
      or incentivize reviews; a handful of real ones outweighs a large number
      of fake ones and fake reviews violate Google's policies
- [ ] **Backlinks** — links from ICAI/industry directories, local business
      associations, or guest content are what build domain authority over time
- [ ] **Publish new Insights articles regularly** — the 3 included are a
      starting point; a steady cadence (even monthly) compounds over months,
      both for Google indexing and for being cited/retrieved by AI systems
- [ ] Register the domain and point DNS once you've picked
      `sikkarastogicompany.com` or an alternative

None of the off-site steps require anything beyond what's already free — Google
Business Profile, Search Console and Bing Webmaster Tools all have no cost.

## Tech stack

- [Astro](https://astro.build) — static site generation, with Content
  Collections powering the `/insights` blog
- [Tailwind CSS](https://tailwindcss.com) — styling
- No client-side framework, no database, no server — just static files
