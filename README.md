# RBHDEV.ORG

A modern, responsive family tech site celebrating five brothers who turn dreams into reality. Built with semantic HTML, custom CSS, and vanilla JavaScript.

## Features

- Immersive hero with parallax motion and neon tech aesthetic.
- Dedicated pages for Home, About, Blog, and Contact.
- Inspirational storytelling, responsive grids, and matrix-inspired animations.
- Newsletter + contact forms with instant feedback and accessible labels.
- Site-wide telemetry logger capturing visitor IP, geo, session duration, and referrers.
- Hidden, password-protected `/admin/logs` console (passphrase `RBH123`).

## Getting Started

1. Place the provided family hero photo at `assets/images/family-hero.jpg` (or update the CSS/HTML paths).
2. Use any static server or open `index.html` directly in a browser.
3. Visit `/admin/logs` and enter `RBH123` to inspect captured telemetry stored in `localStorage`.

## Telemetry

- Visitor metadata fetched via `ipapi.co` and stored locally.
- Logs retained for the latest 200 sessions.
- Entries also POST to a hidden endpoint `/.rbhdev/telemetry` for future backend integration.

## Tech Stack

- HTML5, CSS3 (custom, mobile-first)
- Vanilla JavaScript modules (`main.js`, `logger.js`)
- Google Fonts: Space Grotesk & Source Code Pro

## Scripts

No build tooling required. Use any static server, e.g.:

```powershell
# from project root
powershell -Command "Start-Process powershell -ArgumentList '-NoExit','-Command','cd \"'${PWD}'\"; python -m http.server 8080'"
```

Then browse to `http://localhost:8080`.

## Credits

Hero image © RBHDEV family (see attachment). Replace only with permission.
