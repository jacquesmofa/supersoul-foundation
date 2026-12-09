# Development notes: SuperSoul Foundation Inc.

Toronto community nonprofit (founded 2023): advocacy for women and girls, mental health awareness, food outreach (Feed the Homeless), the Walk It Off Sis! campaign, SuperSoul Sisterhood, partnerships and volunteering.

- Domain: **not bought yet.** The site is written for `https://supersoulfoundation.org` as a working address. When the real domain is known, change it in ONE place, `src/content/seo.json > site.url`, plus `scripts/cms-registry.mjs > SITE.url` and `public/api/oauth-common.php` (editor sign-in), then `npm run cms:config`. `public/.htaccess` works for any domain (www → bare, http → https).
- Host: not chosen yet. Owner steps for hosting: `docs/DEPLOY.md`.
- Free preview while there is no domain: GitHub Pages, https://jacquesmofa.github.io/supersoul-foundation/ (`.github/workflows/preview-pages.yml`, hidden from Google).
- Design: `brand-dna.md`. Everything still to confirm or supply: `PLACEHOLDERS.md`.
- Source of facts: the organisation's own one-page demo (black and gold) supplied by Jacques on 9 Dec 2026. Nothing else about SuperSoul is published online.

## Studio rules (apply to every task)
- This site must look custom-made for this client, never like a template. Never reuse another client's palette, font pairing, layout rhythm or signature element.
- Read `brand-dna.md` before any design or content change. Don't invent facts: no invented people, statistics, events, partners or testimonials. Every placeholder goes in `PLACEHOLDERS.md`; missing details are hidden, never shown as "to be added".
- Community audience: photos show Black women and girls (about 95% Black faces). Never reuse another client's photos.
- Stand-in photos: licence-free stock photos are simply shown, with NO note to visitors about them (owner rule). They are replaced when SuperSoul's own photos arrive; PLACEHOLDERS.md is the only record.
- Done means: `npm ci && npm run build` passes, desktop (1440) and phone (390, 768, 1000) checked, alt text, AA contrast, page titles/descriptions, compressed images.
- Push to `main` only after the build passes and the change is verified. Never commit secrets.
- Commits: author `Jacques Mofa <245858745+jacquesmofa@users.noreply.github.com>`. No co-author, session or tool attribution lines in commit messages or pull requests.

## Stack (studio engine, built 9 Dec 2026)
- Vite 8 + React 19 + TypeScript + Tailwind 3 + React Router 7. Fonts self-hosted (@fontsource: Prata, Outfit, Parisienne). Icons: Remix Icon bundled from npm.
- `npm ci && npm run build` → `out/` (= `vite build` + `scripts/social-pages.mjs` + `scripts/prerender.mjs`). `npm run dev` for local preview.
- Routes: `/`, `/about`, `/programs`, `/programs/:slug` (6 programs), `/get-involved` (#volunteer, #partner, #message), `/donate`, `/gallery`, `/gallery/:slug`, `/contact`, `/privacy`, `/accessibility`, 404. Every route has a line in `src/content/seo.json` (add one for a new page; gallery albums are added automatically).
- Brand pictures: `node scripts/brand-assets.mjs` redraws the favicon PNGs and the share card (`public/social/supersoul-share.jpg`) from `public/favicon.svg`. The mark itself is `src/components/Mark.tsx` (keep `public/favicon.svg` in step).

## Content and editors
- ALL visitor-facing text, photos and links live in `src/content/`: `site.json` (organisation, contact, socials, Web3Forms key, donation link), `programs.json` (the six programs and their pages), `gallery.json`, `layout/*.json`, `pages/*.json`, `seo.json`.
- Contact lines come from `site.json > contact` through `src/lib/contact.ts`; an empty line is hidden. Forms (`src/lib/forms.ts`): Web3Forms when `forms.web3formsKey` is set, otherwise the visitor's email app opens with the message ready (as in the organisation's demo).
- Donate page: shows "Donate now" only when `site.json > donate.link` is set; otherwise visitors email the foundation.
- Photos are full addresses; `src/lib/photo.ts` sizes Cloudinary and Pexels addresses and passes editor uploads (`/media/uploads/...`) through.
- Pages CMS (`.pages.yml`) and Sveltia (`public/admin/`). BOTH GENERATED: `npm run cms:config` from the JSON + `scripts/cms-registry.mjs`; `npm run cms:check` runs in CI. Never edit them by hand.

## Deploy
- `.github/workflows/deploy.yml`: push to `main` → build → FTPS upload of `out/` → live check. Until the secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` exist, the build is still checked and the upload is skipped with a warning. Repo variable `DEPLOY_TARGET`: `preview` (→ /preview/, noindex) or `production` (default).
- `.github/workflows/preview-pages.yml`: the same build under `/supersoul-foundation/` on GitHub Pages, for showing the client before the domain exists. Turn it off (Settings → Pages → Unpublish) once the real site is live.
- The workspace can't load Pexels photos: check photos on the preview or live site in a browser.
