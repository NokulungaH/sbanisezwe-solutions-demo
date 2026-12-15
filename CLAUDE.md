# CLAUDE.md: Prospect demo site

This repo is a **concept/demo website** built for a potential client. It is hosted on
GitHub Pages so the prospect can view it at a shareable link. Read this file fully
before making changes.

## Project facts (fill these in for each prospect)

- **Business name:** Sbanisezwe Solutions
- **Industry / what they do:** Telecommunications / connectivity provider: Fibre, LTE, Satellite Internet, Voice Solutions and Business Communication Services, for homes and businesses. Sells packages via a Vox reseller shop: https://shop.vox.co.za/sbanisezwe
- **Location / service area:** Not published. Office line is a 031 (Durban / eThekwini, KZN) number, but service area is unconfirmed, so the site does not state one. Address and hours are placeholders.
- **Phone / email to display:** Lloyd Nzimande 078 722 2026 · Office 031 001 5544 · lloyd.nzimande@sbanisezwesolutions.co.za (supplied by the business)
- **Brand colors:** From the client's poster (assets/img/sbanisezwe-poster.jpg): black #111111, lime green #8cc63f (deep green #4a7a1c for text on white, for AA contrast), light-bulb yellow #ffd60a. Wordmark is rebuilt in code (Poppins 800 + Allura script + lime swoosh + bulb icon); swap for an original logo file if the client supplies one.
- **Websites & web apps service:** Same company as Zentesting (user's words: "it's one company"). Presented as Sbanisezwe's own service with NO Zentesting name or link; enquiries go to Lloyd. Content and prices mirror the Zentesting site: Launch R1 500 (5 working days), Growth R3 500 (10 working days), Build from R8 000, care plans from R199/month, 50% deposit. Keep in step if those prices change.
- **Service cards:** the five connectivity cards expand on click to a "Good for" list plus "Browse the shop" / "Ask about…" buttons. The card descriptions and "Good for" lists were written for the demo (no speeds, prices or coverage claims) and need client approval.
- **Tagline:** "Smart Solutions. Stronger Connections." Brand themes: Smart Solutions · Stronger Connections · Better Tomorrow.
- **Tone:** Trustworthy, modern, approachable; plain-spoken tech, not jargon-heavy.
- **Key goal of the site:** Send visitors to the online shop to order packages, and get calls/emails for advice.

## Tech rules

- Plain **HTML, CSS and vanilla JavaScript only**. No frameworks, no npm, no build step.
  The site must work by opening `index.html` directly and on GitHub Pages as-is.
- All paths must be **relative** (`css/styles.css`, not `/css/styles.css`), because
  GitHub Pages serves project sites from a subfolder (`username.github.io/repo-name/`).
- Theme the site through the CSS custom properties at the top of `css/styles.css`
  (`--color-*`, `--font-*`). Don't hard-code colors elsewhere.
- Keep `.nojekyll` in the root so GitHub Pages serves files untouched.
- Images go in `assets/img/`. Use compressed `.webp` or `.jpg`, max ~300 KB each,
  and always set `width`, `height`, `alt` and `loading="lazy"` (except the hero image).
- No external dependencies except Google Fonts (already wired up in `index.html`).

## Design and quality bar

- **Mobile-first.** Check every section at 375px wide before calling it done.
- Accessible: semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1`,
  logical heading order, visible focus states, color contrast at WCAG AA or better,
  and the mobile menu must work with keyboard and screen readers.
- Fast: no heavy animation libraries; respect `prefers-reduced-motion`.
- Make it look specific to this business. Avoid generic stock-template layouts:
  pick a layout, imagery style and typography that suit the brand.

## Honesty rules (important)

- This is a **demo**. Keep the "Concept preview" banner and the `noindex` meta tag
  and `robots.txt` until the client signs and the site goes live.
- **Never invent** reviews, testimonials, awards, prices, staff names, certifications
  or statistics. Use clearly marked placeholders (e.g. `[Customer review here]`) or
  only real, public information the business has published.
- Only use the business's logo or photos if they're publicly available and it's
  clear this is a concept for them; otherwise use neutral placeholder images.

## Contact form

The contact section uses `mailto:` and `tel:` links by default (no backend on
GitHub Pages). If a working form is wanted later, use a hosted form service
(e.g. Formspree or Netlify Forms) and note it in the README.

## Cache busting

GitHub Pages lets browsers keep CSS/JS for 10 minutes, so a new page can run with an old
script. `index.html` loads `css/styles.css?v=N` and `js/main.js?v=N`: **bump N on every
change to either file.**

## Git workflow

- Commit in small, descriptive steps (e.g. "Add services section with 6 cards").
- Push to `main`; GitHub Pages deploys from `main` / root.
- Before pushing, re-check: relative paths, no console errors, mobile layout, banner present.

## Going live (when a client signs)

1. Remove the demo banner (`.demo-banner` in `index.html`).
2. Remove `<meta name="robots" content="noindex, nofollow">` and update `robots.txt`
   to allow crawling, and add a `sitemap.xml`.
3. Replace all placeholders with real, client-approved content.
4. Set the canonical URL, Open Graph tags and favicon for the real domain.
5. Move hosting if desired (Netlify / Vercel / Cloudflare Pages connect to this repo).
