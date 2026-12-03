# AI Handoff — Experiment Portfolio

## Repository state

- Repository: `umair-sqa/experiment-portfolio`
- Implementation branch: `build/book-02-portfolio`
- Base branch: `main`
- Source specification: `umair-sqa/prompt-books`, branch `book-02-portfolio-website`
- Book: Book 02 — Build a Professional Portfolio Website
- Approved art direction: A — Editorial Engineering
- Approved theme: both light and dark modes

## Architecture decisions

- Static-first HTML, CSS and vanilla JavaScript.
- Git-backed content editing.
- GitHub Pages target.
- No database, authentication, admin panel, custom API, analytics or contact form.
- Contact through explicit email link.
- Playwright is development-only browser test tooling.
- GitHub Actions runs the browser test suite on branch pushes and pull requests.

## Files

- `index.html`: portfolio content and page structure.
- `styles.css`: light/dark tokens, layout, components and responsive styles.
- `script.js`: theme persistence, mobile navigation and project filtering.
- `tests/portfolio.spec.js`: critical browser journey tests.
- `playwright.config.js`: desktop/mobile browser projects.
- `.github/workflows/quality.yml`: CI workflow.
- `docs/`: UI specification, acceptance matrix and security/privacy review.
- `README.md`: setup and owner handover.

## Content boundaries

Use the public profile README as the source of truth. Do not invent employers, client names, metrics, credentials, endorsements or role dates. Current CV asset was not supplied; no download link is included. Reconfirm any public contact/portrait data before release.

## Next actions

1. Add and commit a generated `package-lock.json` before routine dependency upgrades; current CI uses `npm install` and the latest verified install reported zero vulnerabilities.
2. Perform manual keyboard, contrast, responsive and content reviews.
3. Confirm the canonical URL and configure GitHub Pages.
4. Verify deployed routes, metadata, sitemap and custom 404.
5. Update acceptance statuses only with observed evidence.

## Current evidence boundary

GitHub Actions run 21 completed successfully: 15 Playwright tests passed and one desktop-only skip was expected because the mobile navigation test is not applicable to desktop. The suite covers homepage positioning, section navigation, filters, theme toggle, safe project links, email contact behaviour, horizontal overflow at tested viewports and mobile menu operation.

Manual keyboard/screen-reader, contrast, visual review, owner content sign-off, full security review and GitHub Pages deployment remain NOT RUN. The passing browser suite is not evidence of those manual gates.
