# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A one-page static interest site for **CoevCon RTP**, a Research Triangle Park edition of the Coevolution Conference. The visual style follows https://coevcon.com/. It is served by **GitHub Pages** from a **public** repo, so never commit secrets, personal emails or private data. Its only job is to collect people interested in attending.

Plain HTML, CSS and JS. No build step, no package manager, no tests.

## Commands

- Preview locally: `python3 -m http.server 8000`, then open http://localhost:8000. Opening the file directly also works, but the form's `fetch` needs http.
- Deploy: push to `main`. GitHub Pages serves the repo root (Settings → Pages → Deploy from branch → `main` / `/ (root)`). `.nojekyll` turns off Jekyll processing.
- Domain: **coevconrtp.com**, registered at Namecheap. The `CNAME` file in the repo root sets the custom domain, so don't delete it. DNS (Namecheap → Advanced DNS) has four `A @` records pointing at GitHub Pages (185.199.108–111.153) and `CNAME www → mcmenemy.github.io.`; GitHub serves HTTPS.

## Layout

- `index.html`: the whole page, in order: fixed header, hero (`assets/img/hero.jpg`, a generated painting of Duke Chapel in the coevcon.com style), three questions, "The Triangle" (Durham, Chapel Hill and Raleigh as arched photos), "Built in the Triangle" (a featured card for Science Corp's MEMS foundry), "The Tracks" (Neurotech, Biomaterials, Pluralism), "Sponsors" (logos in `assets/img/sponsors/`), the interest-form panel, and the footer (`assets/img/footer.jpg`, a generated Blue Ridge painting fading up into the night sky). Reusable glyphs (`#spark`, `#triangle`) are SVG `<symbol>`s at the top of `<body>`, used via `<use href>`.
- `css/style.css`: every style lives here. Palette and fonts are CSS variables in `:root`, taken from coevcon.com (night `#170a15`, paper `#22111f`, ink `#f6ead8`, accent `#ebb48d`; Cinzel for display, EB Garamond for body, General Sans for `.caps` labels). Fonts load from Google Fonts and Fontshare.
- `js/main.js`: toggles the header's `.scrolled` class and handles form submission.
- `assets/img/`: web-sized copies of the photos. The large originals sit at the repo root (`duke_chapel.jpg`, `uncwell.jpg`, …) and the page doesn't use them. `durhamskyline.png` is a screenshot of third-party poster art, so keep it out of the page.
- `reference/` (git-ignored): coevcon.com's own background images, kept locally as references for image generation only. Never move them into `assets/` or commit them, because this repo is public.

## Interest form

GitHub Pages can't run server code, so the form posts JSON to **Formspree**. The endpoint (`https://formspree.io/f/xjyrvwae`, form "CoevCon RTP Interest List") is the `data-endpoint` attribute on `form.interest-form` in `index.html`. If it is ever reset to a `YOUR_FORM_ID` placeholder, submitting shows a "not connected" message instead of sending. Formspree stores submissions (dashboard, CSV export) and emails the form owner. The `_gotcha` field is Formspree's honeypot, and `_subject` is set in JS.

To add a field, add a named input inside the form. `main.js` sends every named field through `FormData`, so the JS doesn't need to change.
