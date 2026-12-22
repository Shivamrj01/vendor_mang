# Source Inventory

## Repository
- Repository: `Shivamrj01/vendor_mang`
- Source framework: plain HTML/CSS/JavaScript static site
- Package topology: single root package; no existing package manifest
- Source units:
  - Login route: `index.html`
  - Registration route: `register.html`
  - Shared styles: `styles.css`
  - Shared behavior: `script.js`
- Deployment: GitHub Pages via `.github/workflows/static.yml`

## Source behavior
- Login form with email/password, remember checkbox, password visibility, social placeholders, validation, session data, and temporary success state.
- Vendor/client registration with role switching, vendor and client forms, range input, file inputs, validation, and temporary success state.
- Shared light/dark theme state toggled by the sun button.
- Shared form data is stored in `sessionStorage` by form id.
- Desktop layout has a marketing panel and dashboard preview; mobile layout hides the marketing panel.

## Source baseline
- Runtime host: Node.js v24.16.0, npm 11.13.0.
- Baseline server: `npx --yes serve@14.2.5 -l 4173`.
- `GET /index.html`: HTTP 200, 7026 bytes.
- `GET /register.html`: HTTP 200, 14750 bytes.
- Status: `pristine-baseline` (no source dependencies or source modifications).

## Contract changes
| contract | source value | target value | why required | alternatives considered | validation evidence | approval status |
|---|---|---|---|---|---|---|
| framework | static HTML/CSS/JS | Next.js App Router | requested full migration | none | production build, HTTP route probes | approved by full-cutover request |
| deployment output | repository root uploaded to Pages | Next.js static export in `out/` | GitHub Pages cannot serve Next.js App Router source directly | Pages-compatible serverless deployment | workflow build/deploy update | approved by full-cutover request |
| runtime floor | no declared floor | project minimum reconciled to target framework floor | Next.js requires a supported Node runtime | older Next.js release | validate on Node 24 host | preserved/approved as Node 24 |
