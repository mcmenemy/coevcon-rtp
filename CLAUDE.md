# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**coevconrtp.com** is a single holding page: one message ("We're in discussion to bring an official CoevCon to RTP") and one big button linking to https://coevcon.com/. All earlier CoevCon RTP branding and content (hero, tracks, sponsors, interest form) was removed while an official collaboration with CoevCon is discussed. Don't add branding or content back unless asked. The full earlier site is in git history (commit `078a86b` and before) if it needs to come back.

It's plain HTML and CSS: no build step, no JavaScript, no tests. It's served by **GitHub Pages** from a **public** repo, so never commit secrets or private data.

## Files

- `index.html`: the page.
- `css/style.css`: night-sky background (`assets/stars.svg` plus radial gradients), Cinzel for the button, EB Garamond for the message (Google Fonts).
- `CNAME`: sets the custom domain. Keep it; deleting it drops coevconrtp.com.
- `.nojekyll`: turns off Jekyll processing.
- `reference/` (git-ignored): coevcon.com's background images, local reference only. Never commit them.

## Commands

- Preview: `python3 -m http.server 8765 --bind 127.0.0.1`, then open http://127.0.0.1:8765. Port 8000 is taken by another app on this machine.
- Deploy: push to `main`. GitHub Pages rebuilds in about a minute.

## Domain

coevconrtp.com is registered at Namecheap. DNS (Advanced DNS) has four `A @` records pointing at GitHub Pages (185.199.108–111.153) and `CNAME www → mcmenemy.github.io.`. GitHub issues the Let's Encrypt certificate, and HTTPS is enforced.

## Formspree

The form "CoevCon RTP Interest List" (`https://formspree.io/f/xjyrvwae`) still exists in the Formspree account, holding past submissions, but the page no longer posts to it.
