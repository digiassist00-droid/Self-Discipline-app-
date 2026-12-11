# Self-Discipline in 10 Days — app (v2.0.0)

A bilingual (English / Filipino) Progressive Web App that summarizes *Self-Discipline in 10 Days* and lets you apply its
4-stage process — **Decision → Preparation → Action → Completion** — to your own goals.

- **No build step.** Plain HTML, CSS and JavaScript. Upload the folder as-is.
- **Data stays on the device** (browser `localStorage`). Optional backup file and optional Google Sheets sync.
- **Works offline** after the first visit (service worker).
- **Light mode by default**, Dark mode available. **English by default**, Filipino available. Both choices are remembered.
- **No API keys, passwords or environment variables** are needed — there is nothing secret in this folder.

## Files

```
index.html               App shell + all screens (icons are an inline SVG sprite)
sw.js                    Service worker (offline + update handling)
manifest.json            PWA install info
netlify.toml             Netlify hosting: redirects + security headers (CSP)
icon-192.png, icon-512.png
assets/css/app.css       Design system (tokens, light/dark themes, components, animations)
assets/js/boot.js        Sets theme + language before first paint (no flash)
assets/js/i18n/en.js     English text (UI + book content)
assets/js/i18n/fil.js    Filipino text (same structure as en.js)
assets/js/app.js         App logic (navigation, 4 stages, dashboard, dialogs, migration)
assets/js/sync.js        Backup file + Google Sheets sync (+ Apps Script v3 source)
assets/fonts/            Self-hosted Inter + Playfair Display (OFL)
```

## Run locally

Any static file server works, for example: `python3 -m http.server 8080` inside this folder, then open
`http://localhost:8080`. (Opening `index.html` directly also works, but offline mode needs http/https.)

## Releasing a new version

1. Change the version in **four places**: `APP_VERSION` in `assets/js/app.js`, `VERSION` in `sw.js`, every `?v=` in
   `index.html`, `<meta name="app-version">` in `index.html`.
2. Deploy. Open phones get a "A new version is ready — Reload" message.

See `AGENTS.md` for developer rules (translations, data schema, security).
