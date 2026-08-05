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

- `src/pages` — routes (`/`, `/about`, `/services`, `/team`, `/insights`, `/contact`, `/privacy`, `/terms`)
- `src/content/blog` — Insights articles (Markdown, via Astro Content Collections)
- `src/data/site.ts` — firm details, services, partners (single source of truth)
- `src/components`, `src/layouts` — shared UI

## Remaining TODOs

- [ ] Contact form: replace `YOUR_FORM_ID` in `src/components/Contact.astro` with a real [Formspree](https://formspree.io) form ID, or remove the form and rely on the phone/email/WhatsApp links
- [ ] Replace `public/logo.svg`, `public/favicon.svg`, `public/og-image.png` with the firm's real logo once designed
- [ ] Add partner photos (currently initials-only avatars in `PartnerCard.astro`)
- [ ] Have a partner review site copy against current ICAI advertisement guidelines before publishing

## Deployment

Deploys automatically to GitHub Pages on every push to `main` via `.github/workflows/deploy.yml`.
The custom domain is configured through `public/CNAME` and `astro.config.mjs` (`site`) —
DNS must point to GitHub Pages (see GitHub repo Settings → Pages).

## Tech stack

- [Astro](https://astro.build) — static site generation + Content Collections
- [Tailwind CSS](https://tailwindcss.com) — styling
- No client-side framework, no database, no server
