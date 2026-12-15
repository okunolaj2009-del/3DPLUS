# Security Policy

## Reporting a vulnerability
Please do not open a public issue for security problems.
Email **threedplus01@gmail.com** with the subject line `SECURITY` and include:
- a short description of the problem and where it occurs,
- steps to reproduce it,
- the browser and device you used.

We aim to acknowledge reports within 72 hours and to fix confirmed issues
as quickly as possible.

## Security measures in this site
- Static site only: no server, database or login, so there is nothing to
  break into through a server-side route.
- Content Security Policy (CSP) restricts scripts to this origin, blocks
  plugins (`object-src 'none'`) and blocks forms from sending data anywhere
  (`form-action 'none'`).
- `X-Content-Type-Options: nosniff` and a strict referrer policy.
- All booking and contact messages are sent by the visitor to WhatsApp; the
  site itself stores no personal data.
- External links use `rel="noopener"`.
- Dependencies: none. There are no npm packages or third-party scripts.

## Hosting recommendations
- Serve over HTTPS only (GitHub Pages does this automatically).
- If you host on Netlify or Cloudflare Pages, the `_headers` file adds
  stronger headers (HSTS, frame denial, permissions policy).
- Enable two-factor authentication on the GitHub account and restrict who can
  push to the `main` branch (branch protection).
- Never commit passwords, API keys or private customer data to this repository.
