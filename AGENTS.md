# RedPulse

RedPulse project: an app that facilitate the bonding between the blood donator and the pacient for whom he or she wants to donate blood. This app uses plain HTML, JavaScript, and CSS with Vite, Tailwind CSS, and
Bootstrap Icons. Playwright is used for browser tests. Give me the plan first.

## Non-standard

- No UI framework or application server. Use Vite to serve and build the pages;
  open them through the Vite development server.
- The test accounts in `js/login.js` and `js/admin.js` are not real accounts.

## Structure

Root HTML pages · `src/` Vite entry point and shared styles · `css/` page
styles · `js/` page scripts · `tests/` Playwright tests · `docs/` project
knowledge.

## Where to look

- `docs/state.md`: first, in every session.
- `docs/hard-rules.md`: before changing any file.
- `docs/dev-environment.md`: when asked how to start the project.
- `docs/testing.md`: before saying something works.
- `docs/architecture.md`: before structural changes.
- `docs/conventions.md`: before writing code or committing.
- `docs/workflow.md`: before opening a pull request or release.
- `docs/decisions.md`: before reopening a decision.
- `docs/specs/`: read the relevant specification before building a feature.
- `docs/mockups/`: design mockups for the page layouts.
- `docs/ai-log.md`: read it when relevant; never edit it.
