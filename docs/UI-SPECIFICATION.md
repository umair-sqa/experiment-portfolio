# UI Specification — Editorial Engineering

**Approval:** Direction A — Editorial Engineering; approved theme behaviour: both light and dark modes.  
**Reference:** Book 02 prompts P11–P15.  
**Status:** Implementation created; full visual review NOT RUN.

## 1. Audience and positioning

Primary audience: hiring teams, engineering leaders, QA peers and professional collaborators evaluating Umair Haider's quality engineering and automation work.

Positioning statement: a QA Automation Engineer who helps teams ship reliable software through thoughtful testing, maintainable automation and an end-to-end engineering mindset.

Primary action: contact by email. Secondary actions: inspect public project repositories and professional profiles.

## 2. Art direction

- Personality: precise, calm, editorial, technically literate and approachable.
- Palette: warm ivory surfaces, deep navy/charcoal text, cobalt blue accent, restrained muted neutrals.
- Typography: Manrope for display, DM Sans for body, DM Mono for technical labels; Georgia for editorial italic contrast.
- Layout: generous whitespace, clear section numbering, strong grid, deliberate alignment and readable line lengths.
- Media: original CSS project illustrations and the owner's public GitHub avatar.
- Surfaces: fine borders, restrained shadows and square/low-radius geometry.
- Motion: short transitions only; respect `prefers-reduced-motion`.
- Themes: light and dark, controlled by a visible toggle; persist preference locally when storage is available.

## 3. Design tokens

Tokens are implemented in `styles.css` under `:root` and `:root[data-theme="dark"]`.

| Role | Light | Dark |
|---|---|---|
| Page | `#f5f3ee` | `#151922` |
| Secondary surface | `#ece9e1` | `#1c222d` |
| Primary text | `#171b23` | `#f2f0e9` |
| Muted text | `#72777c` | `#a2a8b2` |
| Border | `#d8d5cc` | `#343b48` |
| Accent | `#315ce8` | `#91a8ff` |

Contrast still requires measured review for all text/control combinations before any WCAG conformance claim.

## 4. Information architecture

Single-page information architecture:
1. Home / positioning / primary contact action.
2. About / experience summary.
3. Capabilities.
4. Selected public work.
5. Engineering approach.
6. Forward-looking professional focus.
7. Footer / public profiles and contact.

A custom 404 page handles unknown routes. No separate writing, service, credential, admin or blog pages are included because the supplied portfolio content does not establish a need.

## 5. Components and interactions

- Sticky header with primary section navigation.
- Theme toggle with accessible label and local preference.
- Responsive mobile navigation with expanded state.
- Hero CTA and clear email links.
- Capability list.
- Six project cards with verified repository links.
- Project filters: all, automation, development.
- Approach grid and closing CTA.
- Footer with external profile links.
- Skip link, visible keyboard focus and semantic landmarks.

## 6. Responsive rules

CSS breakpoints currently adapt around 900px, 700px and 390px. Verify 320–375px narrow mobile, tablet, laptop and wide desktop manually and with browser tests. No horizontal overflow is the target.

## 7. Content rules

Use only information supported by the owner's public GitHub profile README or explicitly supplied by the owner. No employers, role dates, client names, endorsements, certifications, quantified outcomes or CV download are invented. Project descriptions are concise summaries, not independent claims about completion or business impact.

## 8. Open verification items

- Manual contrast measurements in both themes.
- Keyboard and screen-reader spot check.
- Visual screenshot comparison across target widths.
- Verify current external asset and font loading behaviour.
- Confirm deployed canonical URL after GitHub Pages setup.
