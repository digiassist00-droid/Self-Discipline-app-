# Notes for developers and AI coding agents

## Architecture
- Vanilla JS, no framework, no build. `index.html` holds static markup; `app.js` renders dynamic parts.
- All clicks go through **one delegated handler** using `data-action="..."` attributes. **Never add inline
  `onclick=""` or inline `<script>`** — the Content-Security-Policy in `netlify.toml` (`script-src 'self'`) blocks them.
- `window.SDApp` (app.js) is the API used by `sync.js`. `window.SDSync` is the sync API.

## Text / translations (mandatory: English + Filipino)
- Every user-facing string lives in `assets/js/i18n/en.js` **and** `fil.js`, with the same keys and the same `{placeholders}`.
- Static HTML uses `data-i18n`, `data-i18n-html`, `data-i18n-ph` (placeholder), `data-i18n-aria`, `data-i18n-title`.
- In JS use `t(key, params)` for textContent and `tH(key, params)` inside innerHTML (params are escaped).
- English plurals may be `{ one: '…', other: '…' }` (picked by `params.n`).
- Book pages (`modals`) are arrays of blocks: `tags, p, h, ul, callout, quote, compare, phrases`.
- Activity-log entries store a key + params (`{k, p}`), so old entries re-render in the current language.

## Themes (mandatory: Light default + Dark)
- Colors only via CSS variables in `assets/css/app.css` (`:root` = light, `[data-theme="dark"]` = dark).
- Check every new component in both themes and keep WCAG AA contrast (4.5:1 text, 3:1 large text/UI).

## Data
- Keys: `sd10_goals`, `sd10_log`, `sd10_active_goal`, `sd10_deleted` (deletion markers for sync), `sd10_schema` (=2),
  `sd10_lang`, `sd10_theme`, sync keys `sd10_sheet_url`, `sd10_device_name`, `sd10_last_sync`, `sd10_sync_log`, `sd10_script_version`.
- `normalizeGoal()` is the single gate for stored, imported and synced data — extend it when the schema changes.
- Step status is stored by step index (compatible with v1); steps carry a stable `id` so edits/removals are re-mapped on save.
- One daily log per calendar day (`dateKey` = local `YYYY-MM-DD`).

## Security
- Always escape user data (`esc()`), never inject stored values into `style=""` or URLs.
- Sync URLs must match `https://script.google.com/(a/macros/<domain>/)?macros/s/<id>/exec`.
- No secrets in the code. The Apps Script Web app URL is stored only on the user's device.

## Releasing
Bump the version in the four places listed in README.md so the service worker refreshes caches.
