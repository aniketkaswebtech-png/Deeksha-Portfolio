# Deeksha Portfolio

React 19 and Vite portfolio for Deeksha, with responsive pages, local project screenshots, SVG icons, animations and an email contact form.

## Run locally

```sh
npm ci
npm run dev
```

Production build: `npm run build`. Output: `dist`.

## Deploy on Vercel

Import this repository into Vercel. Keep Root Directory at the repository root. Framework: Vite. Build Command: `npm run build`. Output Directory: `dist`. The included `vercel.json` configures deep links for About, Services, Portfolio, Apps, Reviews and Contact.

No environment variables are required for this static site.

## Contact form

FormSubmit forwards project enquiries to `aniket.kaswebtech@gmail.com` after the inbox owner confirms the activation email. A new production domain may require activation. Recipient and request handling live in `src/ContactForm.jsx`.

## Content

The homepage toolkit strip is a seamless, continuously repeating logo/service marquee. It includes all twelve service labels from the supplied Kuldeepak reference plus the existing Figma item. Existing brand SVGs are reused unchanged. It keeps moving on hover and uses two identical groups for a seamless repeat. Reduced-motion preferences provide a manually scrollable list.

Deeksha portfolio projects are drawn from the supplied portfolio. Items marked Reference work belong to the supplied Kuldeepak reference portfolio. Profile figures and feedback are from the supplied Upwork screenshot.

Browser checks: start Vite and run `node scripts/validate-browser.mjs` (requires locally installed Chrome at the path configured in the script). Provider calls are mocked during checks.
