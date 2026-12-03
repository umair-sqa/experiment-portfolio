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

1. Run GitHub Actions and inspect actual Playwright results.
2. Fix any failing tests before merging.
3. Perform manual keyboard, contrast, responsive and content reviews.
4. Confirm the canonical URL and configure GitHub Pages.
5. Verify deployed routes, metadata, sitemap and custom 404.
6. Update acceptance statuses only with observed evidence.
7. Merge to `main` only after owner review.

## Current evidence boundary

Files have been committed to the implementation branch. This handoff does not claim the site has passed browser tests, accessibility review, visual QA, security audit or deployment verification.
