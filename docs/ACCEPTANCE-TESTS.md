# Portfolio Acceptance Test Matrix

**Reference:** Book 02 prompts P27–P34 and `book-02-portfolio-website/ACCEPTANCE-TESTS.md`.  
**Execution status:** NOT RUN until CI or local browser results are observed.

| ID | Area | Acceptance criterion | Evidence method | Status |
|---|---|---|---|---|
| PF-001 | Positioning | Homepage states professional focus and primary action | Playwright homepage assertion | PASS |
| PF-002 | Navigation | Main sections are reachable with working anchors | Playwright desktop/mobile | PASS |
| PF-003 | About | Public professional summary is accurate | Owner review | NOT RUN |
| PF-004 | Projects | Six cards link to the intended public repositories | Playwright link assertions + repository existence checks | PASS |
| PF-005 | Filters | All/automation/development filters show correct cards | Playwright | PASS |
| PF-006 | Theme | Light/dark toggle works and persists where storage is available | Playwright toggle assertion | PASS |
| PF-007 | Contact | Email links use mailto; no fake form success or form endpoint | Playwright DOM assertions | PASS |
| PF-008 | Responsive | Layout adapts to phone/tablet/desktop | Browser screenshots | NOT RUN |
| PF-009 | Overflow | No unintended horizontal overflow at desktop and iPhone 13 test viewports | Playwright | PASS |
| PF-010 | Mobile navigation | Menu opens, closes and exposes expanded state | Playwright mobile Chromium | PASS |
| PF-011 | Accessibility | Landmarks, skip link, labels and visible focus are usable | Manual audit | NOT RUN |
| PF-012 | Reduced motion | Reduced-motion preference is respected | OS/browser setting | NOT RUN |
| PF-013 | Contrast | Text and controls meet selected contrast target in both themes | Contrast measurement | NOT RUN |
| PF-014 | SEO | Title, description, canonical and social metadata are accurate | Source inspection | NOT RUN |
| PF-015 | Crawl | Sitemap and robots policy match public site URL | Deployment inspection | NOT RUN |
| PF-016 | Security | No secrets, private APIs, admin route or visitor-data endpoint exists | Repository review | NOT RUN |
| PF-017 | External resources | Font/avatar requests and destinations are understood and disclosed | Network/config review | NOT RUN |
| PF-018 | Dependencies | Test dependency is locked and reviewed | npm audit/lockfile review | NOT RUN |
| PF-019 | Browser tests | Playwright suite passes on desktop and mobile projects | GitHub Actions run 21: 15 passed, 1 expected skip | PASS |
| PF-020 | Build/deploy | GitHub Pages serves the intended site and custom 404 | Deployment smoke test | NOT RUN |
| PF-021 | Content integrity | Claims and public assets are owner-approved | Owner sign-off | NOT RUN |
| PF-022 | Handover | Another person can update copy/project links from README | Clean checkout exercise | NOT RUN |

## Release rule

Do not mark a row PASS until its verification is executed and evidence is reviewed. FAIL, BLOCKED and NOT RUN remain visible. A passing automated suite does not replace manual accessibility, content, visual and privacy review.
