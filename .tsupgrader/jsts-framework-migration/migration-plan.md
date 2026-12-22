# Migration Plan

## Contract changes
| contract | source value | target value | why required | alternatives considered | validation evidence | approval status |
|---|---|---|---|---|---|---|
| framework | static HTML/CSS/JS | Next.js App Router | requested full migration | none | build and browser/HTTP parity | approved |
| deployment output | direct repository upload | static export `out/` | Next.js framework cutover | Vercel or other host | GitHub Actions workflow | approved |
| package scripts | none | `dev`, `build`, `start`, `lint` | establish target framework commands | preserve direct HTML server | clean install/build/run | approved |

## Work items
1. [done] Add Next.js/React dependencies and static-export configuration.
   - Source: repository root.
   - Target: in-place Next.js App Router package.
   - Validation: clean install and production export.
2. [done] Create shared root layout, metadata, and global styles.
   - Source: `index.html`, `register.html`, `styles.css`.
   - Target: `app/layout.tsx` and `app/globals.css`.
   - Validation: `/` and `/register` render matching structure.
3. [done] Convert login behavior to a client component.
   - Source: `script.js` login selectors.
   - Target: React controlled/event handlers.
   - Validation: password toggle, validation, theme, and session restoration.
4. [done] Convert registration behavior to routes/components.
   - Source: `register.html` and role-switching JavaScript.
   - Target: `/register` client component.
   - Validation: vendor/client switching, range label, validation, theme, and session restoration.
5. [done] Update GitHub Pages workflow for Next.js build/export.
   - Source: direct repository upload.
   - Target: npm install/build then upload `out/`.
   - Validation: workflow syntax and local static output.
6. [done] Remove obsolete static source files.
   - Source: `index.html`, `register.html`, `styles.css`, `script.js`.
   - Target: Next.js source only.
   - Validation: final build and route probes.
