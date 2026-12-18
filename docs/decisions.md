# Decisions

Why things are the way they are. Read this before reopening a decision.
Newest first. One entry per decision; do not rewrite old entries, add a new
one that replaces them.

## Entry format

```
## YYYY-MM-DD: short title
- Decision: what was decided, in one sentence.
- Why: the reason, and what it costs.
- Rejected: the alternatives considered and why they lost.
```

## Entries

## 2026-12-07: Public landing page and signed-in home

- Decision: Serve the public role-selection page from index.html, link its
  three public roles to login.html with the chosen role preselected, link
  Admin to admin-login.html, and use home.html for the post-login welcome.

- Why: The site root should be the general entry point on Vite and GitHub
  Pages, while keeping the existing signed-in welcome behavior. The cost is
  maintaining a separate signed-in page and role-prefill behavior.

- Rejected: Redirecting the root to login.html, because the public landing
  page should be the site entry point; reusing index.html after login, because
  that would return users to the public role choices.

## 2026-10-17: Demo credential visibility

- Decision: Provide controls to reveal and hide the demo credentials and password.

- Why: This keeps the demo details out of view until requested; it does not make the public demo credentials secure.

- Rejected: No alternatives were recorded.

## 2026-10-22: Browser tests

- Decision: Use the existing Playwright dependency to test the login and home-page behavior.

- Why: It automates the documented checks without adding a dependency or requiring a server.

- Rejected: A manual-only checklist; automated tests catch regressions more consistently.

## 2026-10-26: Decision Draft skill

- Decision: Create the decision-draft skill at `.agents/skills/decision-draft/SKILL.md` with proper YAML frontmatter and procedure matching the project's decisions.md format.

- Why: Enables drafting decision entries in chat following the project's format, while never editing `docs/decisions.md` directly. Requested by human, verified file exists and follows pattern.

- Rejected: No alternatives were recorded.

## 2025-01-17: Skills specification compliance

- Decision: Update all 7 workspace skills to fully comply with the 5 project specifications (guard-first, agent-unknown focus, backward-path checklists, under 500 lines, guards as tools).

- Why: Ensures consistent, verifiable agent behavior across all tasks; the previous skills lacked guards at start, checklists with backward paths, and had some missing the guard-as-tool pattern, creating ambiguity and potential for misinterpretation. The cost was the time to rewrite all 7 skills.

- Rejected:
  - Leave skills as-is: would perpetuate non-compliance and inconsistent agent behavior.
  - Update only some skills: would create a mixed environment where some tasks follow specs and others don't, leading to confusion.

## 2026-10-31: Docker for local development

- Decision: Use Docker with Yarn 4.18.1 for local RedPulse development.

- Why: Docker container isolates the environment, avoiding Windows EPERM errors when Corepack tries to write to `C:\Program Files\nodejs`. This allows Yarn 4.18.1 and Vite to work correctly without admin rights. Cost: slightly more complex setup, but provides consistent cross-platform behavior.

- Rejected:
  - Local Yarn install: blocked by EPERM errors on Windows Program Files directory.
  - Corepack enable on Windows: requires admin rights and fails with permission errors.
  - Global Yarn 1.x: conflicts with package.json's `packageManager` field requiring Yarn 4.18.1.

## 2026-10-31: Dual development environment support

- Decision: Support both direct file access and Docker container for RedPulse development.

- Why: Provides flexibility — direct access for quick testing/preview, Docker for consistent environment and dependency isolation (avoiding Windows Corepack permission issues). Cost: maintaining two methods in documentation.

- Rejected:
  - Docker-only approach: would break existing workflow for users without Docker or for simple file previews.
  - Direct-only approach: doesn't solve Windows Corepack permission errors and lacks dependency isolation.

## 2026-11-06: Login as the server landing page

- Decision: Keep the login form in `login.html` and have the root `index.html` redirect to it.

- Why: Opening the server’s base URL should show login first. The cost is an extra redirect and maintaining two entry files.

- Rejected: Moving the login form into `index.html`; keeping the welcome screen as the root page would not meet the requested landing behavior.

## 2026-11-06: Vite with Tailwind and Bootstrap Icons

- Decision: Use Vite to serve and build the pages with Tailwind CSS and Bootstrap Icons, while keeping Playwright as the browser test runner.

- Why: Vite processes the course styling tools, and Playwright continues testing the existing login behavior. The cost is requiring the Vite workflow instead of opening the HTML files directly.

- Rejected: Loading the pages directly from disk, because that bypasses Vite’s CSS processing.

## 2026-11-06: Isolate Docker dependencies

- Decision: Give the app container its own `/app/node_modules` volume.

- Why: Container dependencies need Linux-compatible packages rather than the host’s Windows packages. The cost is installing packages inside the container as well.

- Rejected: Sharing the host’s `node_modules`, which caused missing native bindings and install errors.

## 2026-11-06: Heart icon color

- Decision: Use Tailwind’s `text-white` utility for the heart-pulse icon on the login and home pages.

- Why: White contrasts with the burgundy background and matches the requested appearance; it ties the icon color to that background.

- Rejected: Black, because it has less contrast against the burgundy panel.

## 2026-11-06: Separate server root from post-login page

- Decision: Redirect Vite’s server root (/) to login.html, keep the welcome page at index.html for successful login, and remove home.html.

- Why: The app should show login when opened from the server link while still having a destination after successful login. The cost is custom Vite middleware that must work in both development and preview.

- Rejected: Making index.html redirect to login, because successful login also needs to open index.html; keeping a separate home.html was unnecessary.

## 2026-11-06: RedPulse README guidance

- Decision: Keep the “Set up your project,” “What is inside,” and “Rules of thumb” sections in `README.md`, but tailor them to the current RedPulse application.

- Why: The README should remain a useful entry point while accurately describing the app’s Vite workflow, project structure, testing, Docker option, and demo-login behavior. The cost is maintaining some setup guidance in both the README and the more detailed development and testing docs.

- Rejected: Keeping the generic template setup instructions, because they describe creating a new repository rather than using this RedPulse project; removing the three sections, because the project owner wanted to retain them.

## 2026-11-13: Desktop and phone login mockups

- Decision: Keep the desktop and phone login mockups in the same Excalidraw file, using the same visual style and only shapes and text.

- Why: This keeps both screen layouts together for comparison and avoids adding code; the larger canvas may require more zooming and navigation.

- Rejected: It has not been rejected

## 2026-11-21: Pages rendered through Vue components

- Decision: Render index.html and login.html through Vue single-file components (src/App.vue for the login page, src/Index.vue for the home page), each with its own JS entry point (src/login.js, src/index.js), leaving only <div id="app"></div> in the HTML pages.

- Why: Follows the Vue-Vite pattern from the task-list reference project; markup, script, and page-specific styles live in one place per page, and adding a future page means an HTML shell + entry + component, with no markup duplication. The cost is that pages appear empty until Vue loads, and browser rendering depends on Vite's pipeline.

- Rejected: A single src/App.vue that picks the page by location.pathname — it was implemented first but does not scale, and component names stop matching which page they serve; keeping static HTML and only appending Vue behaviour would make the Vue integration pointless; porting js/login.js into Vue — see the separate decision below.

## 2026-11-21: js/login.js stays outside Vue

- Decision: Keep js/login.js untouched and have it attach to the markup rendered by the Vue component, instead of porting the login validation into Vue reactivity.

- Why: The existing behaviour is known-good, and the 10 Playwright tests in tests/login.spec.js check the ids of the elements this script binds to; porting it would risk regressions for no prototype benefit. The cost is that the DOM queries in js/login.js would silently bind nothing if a module ever loads before Vue mounts.

- Rejected: Rewriting the validation in <script setup> with refs (more idiomatic Vue, but a behavioural rewrite with regression risk); deleting js/login.js, which would break the validation and the tests.

## 2026-11-21: Design tokens centralized in the Tailwind theme

- Decision: Move the page colors and fonts into an @theme static block in src/style.css and replace the hardcoded hex values in css/login.css with var() references to those theme variables.

- Why: The brand accent was duplicated (it lived twice: as --accent in css/login.css and as --color-brand in src/style.css); a single source of truth for colors and fonts means one change propagates the visual identity across all pages, and Tailwind utilities such as text-brand or font-display become available. The cost is that css/login.css now depends on src/style.css, and a brief unstyled flash is possible in development before Tailwind finishes loading (the production build links the CSS before first paint).

- Rejected: Renaming style.css to main.css or theme.css, because style.css is the standard name in Vite/Vue starter templates; leaving the hardcoded hex values in css/login.css, which works but keeps the accent duplication and makes future brand changes error-prone.

## 2026-11-21: Open role dropdown mockups

- Decision: Add desktop and phone mockups of the open role dropdown, with Donator selected and “Patient” as an option.

- Why: This matches the reference image and the requested spelling. The cost is that these mockups say “Patient” while the app still says “Pacient.”

- Rejected: Use “Pacient” to match the app; the reference spelling was requested for these mockups.

## 2026-11-21: Phone interaction-state mockups

Decision: Add phone-sized counterparts for each desktop login interaction-state mockup.
Why: This shows how the states fit the phone layout. The cost is a larger canvas and tighter spacing in some phone screens.
Rejected: Keep the interaction states desktop-only; phone versions were requested.

## 2026-11-21: Accurate default and mobile mockup layouts

- Decision: Show demo details hidden on the initial login screens and reposition the admin phone controls inside its screen.
- Why: This matches the app’s initial toggle state and keeps the mobile controls visible. The cost is adjusting existing mockup elements.
- Rejected: Leave demo details visible by default or keep the misplaced controls; both would misrepresent the initial screens.

## 2026-11-21: Separate login interaction states

- Decision: Represent password visibility, demo-account reveal, invalid e-mail, and incorrect-credential results as separate donor and admin login screens.

- Why: Each screen clearly shows one interaction result. The cost is more screens to navigate in the Excalidraw canvas.

- Rejected: Combine the outcomes on the default login screens; that would obscure the distinct states. Home screens remained out of scope.

## 2026-11-23: Shared Vue components and full page layout

- Decision: Extract the repeated pieces of the 4 pages into shared components — src/components/PageLayout.vue (the entire two-panel page shell, with slots for the card content), which includes WelcomePanel.vue and BrandHeader.vue, plus AuthForm.vue and DemoAccount.vue for the shared account form and demo box — and reduce each page to its unique Shopify text and its component composition; at the same time, move the last 3 hardcoded colors from css/login.css into tokens (--color-brand-deep, --color-brand-light, --color-surface) in src/style.css and unify the role logic in src/lib/app-config.js.

- Why: Every visual or user logic edit becomes a single edit ("change a color and it changes everywhere"); before, the burgundy panel, the logo, the form, and the demo box were copy-pasted in 4 files, and the gradient still had hardcoded hex values. The costs: the pages appear empty until Vue loads (existing limitation), the shared form components must keep the exact element IDs (#email, #password-toggle, #demo-details...) which the scripts in js/ bind to, and the demo toggle labels in the components must remain synchronized with the textContent in js/login.js/ js/admin.js (noted in comments in the components).

- Rejected: Medium extraction (just separate blocks without a full layout component): leaves the page shell duplicated in 4 files, so a change to the structure would still have had 4 edit points. Merging js/login.js with js/admin.js into a shared module: the admin script was kept separately documented ("the known-good script is never touched"); I asked the user, who chose to keep them separate. See the decision from 2026-11-21 regarding keeping the behavior outside Vue. Vue handler in AuthForm/DemoAccount for the domain behavior: it would have duplicated the behavior of the scripts from js/ and risked double toggling.

## 2026-11-23: Keep tooling scripts at the project root

- Decision: Keep `mockup-update.mjs`, `mockup-fixup.mjs`, `preview.mjs`, and `playwright.config.js` in the project root, and add short comments explaining their purpose.
- Why: These tools are direct project-entry scripts or standard Playwright configuration, so the root location keeps commands simple and paths easy to understand; comments clarify their role without changing the app behavior. The cost is a busier project root and a few more comments to maintain.
- Rejected: Moving mockup and preview scripts into a `scripts/` folder, because this would add unnecessary path and execution changes with no current benefit.

## 2026-11-23: Separate stylesheet per page

- Decision: Give each of the four pages its own standalone stylesheet in css/ — index.css, login.css, admin-login.css, admin-home.css — each linked only by its own HTML page, with every file carrying a header comment naming its page and warning that the copies must be kept in sync.

- Why: Each page's CSS can now be edited independently, which is what the user asked for, first for index.html/login.html and then for the admin pages. The cost: because all pages render the same shared Vue components, the four files are complete copies of each other, so a shared visual change (card width, panel gradient, buttons, breakpoints) must now be edited in 4 places or the pages drift apart; only colors and fonts remain centralized in the src/style.css tokens.

- Rejected: A shared css/base.css plus small per-page files — one edit point for the ~90% of shared styles, but the user explicitly chose simple independent files over this after the agent proposed it; keeping the single
  css/login.css for all pages — this is the duplication of edit targets the split was requested to remove.

## 2026-11-23: Safe reruns for merged mockups

- Decision: Skip legacy fixup edits on the merged Excalidraw drawing and preserve existing previews while generating previews for the added screens.
- Why: The legacy fixup uses fixed phone coordinates that do not fit the merged layout, and overwriting the four existing previews would replace outputs the user wanted to keep. The cost is that those legacy previews will not refresh automatically.
- Rejected: Running the legacy fixup on the merged drawing, because it displaced phone elements; regenerating all previews, because it overwrote the existing outputs.

## 2026-11-28: Live preview handlers in AuthForm

- Decision: Allow limited Vue event handlers in AuthForm.vue — an optional `live-preview` prop that shows "Signing in as: <e-mail>" and a "Long password"/"Short password" readout under the fields while typing — and enable it on both login.html (App.vue) and admin-login.html (Admin.vue). This relaxes the "do not add Vue handlers" comment in AuthForm.vue.
- Why: The course (Tehnologii și aplicații web, lecture 5) teaches interpolation, @input events, and ref() reactivity, and the owner wants the prototype to demonstrate them. The handlers only fill two refs that feed the preview lines; the login behaviour (validation, submit, toggles) stays in js/login.js and js/admin.js, so no behaviour moved and the 22 Playwright tests still pass. The cost: two listeners now exist on the fields' input events (the form-level delegated listener in js/ plus the Vue ones), the preview text must not be relied on by the scripts, and a future refactor must keep the preview lines out of elements the scripts write with textContent.
- Rejected: @submit.prevent on the form and @click on #password-toggle, because js/login.js already owns submit and the toggle; doubling them risked double validation or double toggling (the risk recorded in the 2026-11-23 decision). Keeping the preview outside Vue (plain addEventListener), which would defeat the purpose of demonstrating Vue reactivity from the course. Restricting the preview to the public login page via the prop was implemented first, then reversed when the owner asked for the same readout on the admin page.

## 2026-11-28: Named volume for container dependencies

- Decision: Store the container's dependencies in a named volume
  (`node_modules:/app/node_modules`) instead of the anonymous one, keeping the one-time ownership pre-creation in .docker/Dockerfile.
- Why: The anonymous volume's lifecycle is tied to the container, so every `docker compose down` (or any container recreation, e.g. `up -d` after an image rebuild) wiped `node_modules` and forced a fresh `yarn install`. Proven by comparing the volume id before and after a down+up cycle. A named volume declared in compose.yaml survives down/up and rebuilds; verified the same volume returned with all 37 packages and `yarn dev` started without reinstall. The cost: the volume stays on disk after `down` until `docker compose down -v` or `docker volume prune`, and the 2026-11-06 "Isolate Docker dependencies" decision is updated by this one.
- Rejected: Baking `yarn install` into the image — it would move the install into every rebuild and bloat the image; sharing the host's `node_modules` again — rejected already in 2026-11-06 for Windows/Linux package mismatch; keeping the anonymous volume with a documented "run yarn install after every down" step — it works, but the repeated reinstall was exactly the friction the change removes.

## 2026-11-30: Playwright tests run in the container

- Decision: Run the Playwright tests inside the Docker container with Yarn
  (`docker compose exec app yarn test`), using Alpine's system chromium
  baked into the image; bin/check no longer runs npm on the host.
- Why: Follows the course rule that Node and Yarn run only in the container
  and npm is never used on the host; the container's musl system cannot run
  the Chromium that Playwright downloads (glibc), so the image installs the
  distro's chromium and compose.yaml points Playwright at it through
  CHROMIUM_EXECUTABLE_PATH. The move exposed a real 404 on /favicon.ico
  that the container's Chromium surfaces and the bundled one did not; fixed
  with a brand favicon.svg linked from all four pages. Cost: bin/check now
  needs Docker Desktop running, and the image is ~100 MB larger.
- Rejected: Playwright's downloaded Chromium — its builds target glibc and
  do not start on musl Alpine; switching the image to Debian-based
  node:24-slim — cleaner for Playwright but deviates from the course's
  fixed node:24.22.1-alpine3.24 Dockerfile; filtering the favicon 404 in
  the tests — would have weakened a correct test instead of fixing the app.

## 2026-11-30: Gap-filling screens in the Excalidraw blueprint

- Decision: Add 12 screens to docs/mockups/redpulse.excalidraw covering the blueprint's gaps — donor profile (large+phone), patient close-request (confirmation dialog + closed state), patient edit-request (large+phone),
  password-reset and sign-up success states, donor empty results state (large+phone), and admin user-actions and request-close confirmations.
- Why: The existing screens promised these flows (menu links, buttons) without showing them; a developer would have had to invent the UI. All screens are appended below the existing ones as clones of existing screens, append-only, verified against a pre-write backup (0 old elements modified, 0 overlaps).
- Rejected: Screens 9-11 (center detail on map, English header, 404 page) —
  proposed but the owner chose only suggestions 1-8.

## 2026-12-02: Phone screens for the desktop-only screens

- Decision: Add 6 phone screens (390x844) below all existing content in
  docs/mockups/redpulse.excalidraw for the large screens that had no phone
  counterpart — Pacient close-request confirmation dialog and closed state,
  Admin user-actions panel and request-close confirmation, and the sign-up
  and password-reset success states.

- Why: Completes the large+phone pairing so a developer building the mobile
  layout has a reference for every screen. The append was verified against a
  pre-write backup (183 elements added, 0 old elements modified, 0 overlaps).
  The cost is a larger canvas and one more row to navigate; the backup file
  (redpulse.backup-2026-12-02-phone-gap-screens.excalidraw) can be deleted
  after the visual check.

- Rejected: Partial coverage (dialogs only, skipping the near-empty success
  states) — proposed by the agent but the owner chose all 6. Scaling the
  large screens' content down to phone width — text would have become
  unreadable (~4 px), so the content was relaid out at phone scale instead,
  with chrome cloned from the existing phone screens.

## 2026-12-04: GitHub Pages demo deployment

- Decision: Keep GitHub Pages as the project host, build `dist` in Actions, and clearly label both login pages as browser-only demos.
- Why: This meets the project’s Pages requirement, avoids tracking generated build output, and clarifies that the login forms do not send credentials to a server. The cost is a more involved Actions workflow and less production-like login copy. [The exact reason Google Safe Browsing flagged the URL is unknown; the notice does not guarantee removal.]
- Rejected: Committing `dist`, replacing Pages with localhost, or asking visitors to bypass Chrome’s warning; these would respectively reintroduce generated files, fail the Pages requirement, or undermine browser protection.

## 2026-12-04: Prototype app screens with v-if switching

- Decision: Add app.html rendering src/AppScreens.vue, where a screen menu switches three mockup screens (donor matched requests, patient create request, admin requests panel) with v-if — no Vue Router — and AuthForm.vue fields bind with v-model while js/login.js keeps owning submit, validation, and toggles.
- Why: Status 1 requires at least three mockup screens with reactivity (v-model, v-for from a ref array, v-if, events) and explicitly no Router for now; keeping the login behaviour in js/ preserves the 22 existing Playwright tests and the ownership decisions from 2026-11-21/23/28. The cost: screen state is per-screen (not shared), app.css is a fifth stylesheet, and AuthForm refs go stale if a script ever writes to the fields programmatically (it does not today).
- Rejected: Vue Router with one route per screen (rejected for now — the Status 1 checklist the owner follows says "Fără Router"); moving login validation into Vue (rejected in 2026-11-21, regression risk); sharing one request array between the three screens (would make the donor screen change under the user after actions elsewhere and contradicts "screens hold their own state").

## 2026-12-04: Login pages match the mockups

- Decision: Bring login.html and admin-login.html to the mockup layout — mockup
  description texts, "Ai uitat parola?" and "Nu ai cont? Creează un cont" as
  placeholder links — while keeping the demo-only notice on a separate line.
- Why: The mockups are the blueprint for the screens; the notice from the
  GitHub Pages decision stays visible but no longer replaces the mockup copy.
  The cost is two dead links until the sign-up/recovery pages are built.
- Rejected: Replacing the notice entirely (it was added on purpose for Pages);
  building simple recovery.html/sign-up.html now (out of scope by owner
  choice); leaving the notice in the description (tests pinned it there and
  the mockup text would be lost).

## 2026-12-04: One shared stylesheet for the sign-up and recovery pages

- Decision: Build the four sign-up/recovery pages (signup, signup-success, recovery, recovery-sent) on a single shared stylesheet, css/signup-recovery.css, instead of one standalone copy per page.

- Why: These four pages share one visual design and one demo flow (sessionStorage handoff through src/lib/demo-flow.js), so a shared file gives a single edit point instead of four copies that must be kept in sync — the exact drift problem the 2026-11-23 "Separate stylesheet per page" decision created for the other four pages. The cost: this reopens part of that decision; the signup/recovery pages can no longer be styled independently of each other.

- Rejected: Four separate stylesheet copies matching the 2026-11-23 pattern — it would preserve consistency with the older decision but reintroduces four-fold duplication for pages that are near-identical; putting the styles into src/style.css — would mix page-specific styles with the global design tokens.

## 2026-12-04: Remove the prototype app screens

- Decision: Delete the "Open the app" button from Index.vue and the entire app.html prototype wired to it — app.html, src/AppScreens.vue, src/app.js, css/app.css, the three src/views/ screens (DonorRequests, PatientCreateRequest, AdminRequests), the ScreenMenu/StatusBadge/RequestCard/RequestRow/EmptyState components, tests/app-screens.spec.js, and the "app" build input in vite.config.js.

- Why: The owner is reworking the post-login home page and did not want the prototype in the way; the screens were a demo of the mockups, and the Excalidraw blueprint still documents those behaviors. The cost: the v-if screen-switching demo and its 10 Playwright tests are gone, so the spec behaviors in docs/specs/ are no longer exercised in code, and the 2026-12-04 "Prototype app screens with v-if switching" decision is now superseded for the removed parts (the v-model part of that decision stays, since AuthForm.vue keeps it).

- Rejected: Hiding the button instead of deleting (the owner explicitly chose deletion, and a dead page behind a hidden link would rot); also deleting src/App.vue (rejected because it renders login.html — the donor login page — and removing it would break the login flow); deleting the three specs in docs/specs/ and the historical entries in docs/decisions.md (rejected: specs describe mockup behaviors that may be rebuilt, and old decision entries are never rewritten).

## 2026-12-07: Rename the app to RedPulse

- Decision: Rename the app everywhere from "Blood Bank" to "RedPulse" —
  all five variants (Blood Bank, BloodBank, Blood-Bank, bloodbank,
  blood_bank), case-aware, across 99 tracked files including the Excalidraw
  blueprint (renamed on disk to docs/mockups/redpulse.excalidraw), the
  storage key (redpulse_role), the demo e-mails (\*@redpulse.test), the
  package name, and the regenerated preview/ SVG and PNG set.

- Why: The owner chose a new brand name for the app; leaving any old-name
  mention would make the two names drift apart in the UI, tests, and docs.
  The cost is that the historical record keeps the old name by design
  (docs/ai-log.md is never edited per hard rule 1, so it still says Blood
  Bank), and the repository folder itself is still "Proiect- Blood_Bank"
  until it is renamed by hand outside the agent session.

- Rejected: Renaming docs/ai-log.md's mentions too — forbidden by hard
  rule 1 (it is the human's own account of AI use); hand-editing the
  tracked preview/ PNGs — binary files, so they were re-rendered from the
  renamed SVGs instead of pixel-edited; keeping slogans like "GIVE BLOOD.
  GIVE LIFE." as-is — kept deliberately, since they describe the domain,
  not the app name; fixing preview.mjs in the same task — out of the
  approved scope, and it was already broken before the rename (expects
  13+13 screens, the mockup holds 43/11), so it is left as a separate
  issue; keeping the repository folder name — it is outside the agent's control and can be renamed by hand later.

# 2026-12-07: Public landing page and signed-in home

- Decision: Serve the public landing page from index.html, preselect the chosen role on the existing login page, and use home.html for the post-login welcome page.

- Why: The site root should be the general entry point on Vite and GitHub Pages while preserving the signed-in welcome behavior. The cost is maintaining a separate signed-in page and role-prefill behavior.

- Rejected: Redirecting the root to login, because that hides the public landing page; reusing index.html after login, because it would return users to the role choices; creating separate login pages per role, because the existing login form supports all three.

## 2026-12-10: Shared language module name

- Decision: Name the shared translations and language-preference module `src/lib/language.js`.
- Why: `language.js` is easier to recognize than the shorthand `i18n.js` and describes the module’s purpose. The cost is that the name is broad, though its location under `src/lib/` provides context.
- Rejected:
  - `lgButton` or `language-button.js`: these imply a UI component, but the file contains shared translation and preference logic; the dropdown is in `src/Index.vue`.
  - `localization.js`: considered, but `language.js` was preferred as the simpler name.

## 2026-12-10: Project-wide language preference

- Decision: Default the app to Romanian, offer RO/EN selection on the landing page, and persist the choice across all current pages.
- Why: Users can use the project in either language without repeating their choice on each page. The cost is maintaining translations across pages; changing the choice requires returning to the landing page.
- Rejected: Translating only the landing page, because the requested language choice should apply throughout the project.

## 2026-12-10: Single-page app with vue-router

- Decision: Convert the multi-page site to a single-page Vue app on the
  task-list pattern — vue-router with hash history, one index.html shell,
  src/main.js + src/router.js + App.vue (<RouterView/>), views in src/views/
  mapped to #/ routes, page styles imported by the views, and the js/ login
  scripts wrapped in init functions called from the views' onMounted.
- Why: The owner requested router-based navigation like the reference
  project; hash history keeps GitHub Pages working without rewrite rules.
  The costs: the 2026-12-04 "Fără Router" choice is superseded, URLs are now
  hash-based, navigating accumulates each visited view's global stylesheet,
  and the js/ scripts' bodies were re-wrapped (logic unchanged) so rebinding
  survives route remounts.
- Rejected: History-mode routing (needs server fallbacks GitHub Pages does
  not provide); keeping the 9-page setup alongside a router (two navigation
  systems); moving login validation into Vue (rejected in 2026-11-21).

# 2026-12-13: Role dashboards and reactive request data

- Decision: Add separate Vue dashboards for donors, patients, and relatives, plus a request-management table in the admin home, using shared components and a reactive in-memory request store.
- Why: This gives the role pages meaningful request workflows and demonstrates Vue lists, forms, events, and component communication. The cost is that demo requests are not persisted and the dashboards do not provide real authentication or server-side access control.
- Rejected:
  - A single screen with a role selector: separate routes better match the role-specific pages.
  - Server-backed requests and authentication: outside the current client-side prototype’s scope.

## 2026-12-13: Separate role Home and Requests pages

- Decision: Give each role a dedicated Home route (`#/donor`, `#/patient`, `#/relative`) and keep its full Requests screen at the corresponding `/requests` route; Patient and Relative share one Home overview.

- Why: Each role gets a useful landing page while the mockup-based request workflows remain available. The cost is maintaining extra routes, localized UI, and tests; existing patient and relative root links now open Home.

- Rejected: Keeping the request panel as Home and making Requests only scroll to it, because Home and Requests would not be distinct destinations.

## 2026-12-14: Admin Home dashboard

- Decision: Make `#/admin-home` the mockup-based admin overview, keep request moderation at `#/admin-requests`, reuse the shared EN/RO language preference, and leave Users and Blood Groups as display-only navigation items.
- Why: This matches the requested admin landing screen while preserving the existing request workflow and avoiding unrequested management pages. The cost is maintaining another localized route and its tests, and the dashboard figures remain demo content.
- Rejected:
  - Keep the request table as the admin Home screen: it does not match the supplied overview mockup.
  - Build Users and Blood Groups pages now: those workflows were outside the approved Home-only scope.
  - Add a separate language mechanism: the existing shared preference already supports both languages.

## 2026-12-14: Patient and relative request creation with localStorage

- Decision: Let patients and relatives create blood requests from their
  requests page (a "Create request" dialog shared by both roles in
  PatientDashboardView) and persist every request mutation in localStorage
  (`redpulse_requests`) instead of keeping the store in memory only.

- Why: Requests now reach the donor list and admin table through the same
  reactive store, and survive a page reload, which makes the demo flow
  believable across roles. The cost: storage is per browser (requests are
  not shared between visitors or devices — that still needs a server), the
  stored data replaces the demo seed on load, and the active-request lookup
  now prefers the newest request created by the signed-in role with a
  fallback to demo request id 1.

- Rejected: Keeping the in-memory-only store (the owner asked for
  persistence, and requests vanished on reload); sessionStorage (lost when
  the tab closes, weaker than localStorage for this purpose); a server
  backend (outside the client-side prototype's scope, per the 2026-12-13
  decision); reusing the existing src/components/RequestForm.vue for the
  dialog (its labels are hardcoded English while the app is bilingual, so
  the edit-dialog form pattern was copied instead).

## 2026-12-14: Relative tag on created requests

- Decision: Show a small "Created by a relative / Creată de un aparținător"
  tag on requests created by a relative in the donor's matched-requests
  cards and the admin requests table.

- Why: The donor and admin can tell that a family member sent the request,
  not the patient themselves; the owner chose this over identical treatment
  when asked. The cost is one more localized string and a small style in
  two stylesheets.

- Rejected: Treating relative requests identically to patient requests
  (simplest, proposed first, but the owner chose the tag); labeling patient
  requests too (adds noise — only the relative case carries information).

## 2026-12-14: Live Home dashboards wired to the request store

- Decision: Wire the role Home pages to live request-store data — the admin
  Home stat cards show real counts (Active = Open, Matched, Closed, Total),
  its Recent requests list shows the three newest store requests with real
  status badges and live activity figures, and the patient/relative Home
  activity card shows the current request's live status badge instead of the
  hardcoded demo story.
- Why: The owner asked that the Home dashboards reflect the current state
  (the current number of requests, the most recent request) rather than the
  demo figures, which already went stale the moment requests became
  creatable and persisted. The cost is that the demo "donor viewed your
  request" story is gone, the admin "New today" card was replaced by a
  Matched count (requests carry no creation dates), and the tests are now
  pinned to seed-derived figures (2/0/1/3) plus a create-request assertion.
- Rejected: Keeping the hardcoded dashboard figures, because they contradicted
  the persisted store the moment a request is created; adding creation
  timestamps to requests to keep a "New today" card, which invents data the
  demo requests do not have; moving the admin Home onto the full request
  table, rejected already in the 2026-12-14 "Admin Home dashboard" decision
  (the overview mockup calls for stat cards, not the table).

## 2026-12-15: Urgency derived from units

- Decision: Make a patient or relative request urgent automatically when it
  needs 2 or more units (isUrgentUnits in src/lib/request-store.js), applied
  at creation and recomputed when the edit dialog changes the units.
- Why: The owner chose automatic derivation over a manual checkbox, so no new
  form field or translation is needed and the existing urgent badges on the
  donor cards, admin table, and Home dashboards light up on their own. The
  threshold of 2 keeps the demo seed consistent (request 1 has 2 units and is
  urgent, request 2 has 1 unit and is not). The cost is that urgency cannot
  be set independently of units, and requests stored in localStorage before
  this change keep their old flag until edited.
- Rejected:
  - A manual "Urgent" checkbox in the create and edit dialogs: proposed
    first, but the owner chose deriving it from units instead.
  - A checkbox plus sorting urgent requests first in the donor list: the
    owner chose the plain units rule, and reordering the donor list was not
    requested.
  - Deriving urgency only at creation and never on edit: the flag would go
    stale the moment the edit dialog changed the units, since units are
    editable and urgency follows them.

## 2026-12-14: Nav highlight follows the current section only

- Decision: Derive the post-login nav highlight from the current route
  (or the clicked in-page anchor) in `AppDashboardShell.vue`, so exactly
  one section is colored at a time, instead of hardcoding the Home item
  as always active.

- Why: The hardcoded `activeKey = "home"` left "Acasă" highlighted on
  every page, so two sections were colored at once (Home plus the page
  you clicked into), which contradicted the mockup and the requested
  click-what-you-color behavior. The existing pink `.active` style
  needed no CSS change; a route `watch` clears an anchor highlight on
  any navigation. The cost: right after login "Acasă" is highlighted
  without a click (it follows the current page, matching the mockup and
  the existing tests), and anchor items (`#notifications`,
  `#nearby-centers`) need the watch to avoid staying lit after
  navigating away via links that bypass the click handler.

- Rejected: Highlighting only on literal nav clicks (nothing lit right
  after login) — proposed as the strict reading of the request, but the
  mockup shows "Acasă" lit on the Home page and existing tests pin that
  behavior; a CSS-only fix — the bug was in the active-item logic, not
  the styling; per-page highlight state in each view — duplicates what
  the shared shell's `useRoute()` already knows.

## 2026-12-15: Patient requests list with last-activity ordering

- Decision: Replace the patient/relative single active-request card with a
  list of all live requests sorted by last activity (createdAt/updatedAt
  timestamps added to the store), give each card its own Edit and Close
  buttons, and hide Closed requests from the patient/relative and donor
  views while the admin table keeps them as Closed history.

- Why: The owner asked to see every request with the most recent first and
  to be able to close and edit any of them, with closed ones erased from
  the role views — but kept visible to the admin, who moderates. The cost
  is that requests now carry timestamps (which an earlier decision avoided
  for the admin Home "New today" card, a different purpose), and pre-
  timestamp localStorage data falls back to id order until edited.

- Rejected: Deleting the request on close (proposed first; the owner chose
  keeping it for the admin); sorting by creation only, without bumping on
  edit (the owner chose last-activity ordering, so an edit surfaces a
  request again); filtering the list to requests created by the signed-in
  role only (the store is shared demo data and the seed requests have no
  createdBy, so the page would start empty).

## 2026-12-15: Patient requests list with last-activity ordering

- Generated by AI: with Mistral Vibe, replaced the single active-request
  card on #/patient/requests and #/relative/requests with a list of all
  live requests sorted by last activity. Added createdAt/updatedAt
  timestamps to src/lib/request-store.js (set on create, accept, close,
  and update, with a requestRecency helper and id fallback for older
  stored data; demo seed timestamps relative to page load), rewrote
  src/views/PatientDashboardView.vue as the card list with per-card Edit
  and Close buttons and "Create request" moved to the page header, added
  the .patient-request-list style to css/mockup-dashboard.css, and updated
  tests/role-dashboards.spec.js: scoped the existing edit test to its
  card, added a newest-first-ordering test (create and edit each move a
  card to the top) and a close-hides-from-patient-but-stays-for-admin
  test. Updated docs/state.md and drafted the decisions.md entry in chat.
- Written by me: I verified the changes and made minor adjustments, including fixing two incorrect test assertions (expected order after an edit and a "1 units needed" text that matched two cards). I also checked the list by hand in the browser at 375 px and 1280 px; everything looked correct.
- Verified: the agent ran yarn build and the full Playwright suite in the
  Docker container — 46/46 passed, bin/check green with the 6 pre-existing
  doc warnings. Two of the agent's first test assertions were wrong
  (expected order after an edit, and a "1 units needed" text that matched
  two cards); the app was correct and only the tests were fixed. [Have /
  have not] checked the list by hand in the browser at 375 px and
  1280 px; [note anything that looked wrong].
- Decided: closing a request keeps its Closed status — erased from the
  patient/relative and donor views but kept in the admin table and admin
  Home counts (I chose this over the agent's first proposal of deleting
  the request everywhere); ordering is last-activity first, so an edit
  surfaces a request again (over creation-only order); the list shows all
  store requests, not only ones created by the signed-in role (the seed
  requests have no createdBy, so role-filtering would start empty).

## 2026-12-14: Patient request card component

- Decision: Extract each patient/relative request card from `PatientDashboardView.vue` into `PatientRequestCard.vue`, passing the request through a prop and emitting `edit` and `close` events.
- Why: This makes the repeated card a reusable component and demonstrates parent-child communication while keeping dialogs and request-store mutations in the parent. The cost is one more component and an explicit events interface to maintain.
- Rejected: Keeping the card markup inline, because it would not provide the additional reusable component; moving store mutations into the card, because that would mix display with request-management logic.

## 2026-12-14: Explanatory comments across the source

- Decision: Add reader-oriented comments to every hand-written source file —
  a header comment per view/component/lib file (route, purpose, props and
  events) plus inline comments on non-obvious logic, and a "what it does"
  comment above every named function — covering all 15 views, 12 components,
  4 lib modules, and vite.config.js, with zero logic changes.

- Why: A reader (or grader) can follow what each file and function does
  without inferring it from the code, which matters for a course prototype
  that demonstrates Vue concepts; the comments also record the fragile
  contracts in one place (the element IDs the js/ scripts bind to, the
  display-only live-preview lines, urgency derived from units, the
  localStorage schema). The costs: ~31 files now carry comments that must
  be kept true when the code changes, and a future reader may trust a stale
  comment over the code it describes.

- Rejected: Commenting the tests, CSS files, and docs/ — tests pin
  assertions and the CSS files already carry header comments from the
  2026-11-23 per-page stylesheet decision (docs/ also has its own
  conventions); padding the already fully commented files (js/login.js,
  js/admin.js, demo-flow.js, playwright.config.js, the sign-up/recovery
  views) with restatements of the code line-by-line; documenting every
  inline template handler (`@click="..."` one-liners), which would be noise
  around expressions the surrounding comments already cover.

## 2026-12-14: Dashboard shell emits sign-out

- Decision: Have `AppDashboardShell.vue` emit `sign-out` from its logout links and let the six parent views call `clearAuth`, while the links continue navigating to `/login`.
- Why: This keeps authentication cleanup in the parent and gives the shared shell a meaningful event alongside its `role` prop, bringing the project to five components with both props and emits. The cost is maintaining the event contract and listener in each parent view.
- Rejected: Calling `clearAuth` directly inside the shell, because it couples shared UI to authentication storage; adding an event with no real behavior just to meet the component count.

## 2026-12-15: Mockup dashboard screens as demo-only routes

- Decision: Implement the remaining Excalidraw mockup screens (patient
  create-request page and closed state, donor request details and centers,
  admin users and compatibility matrix, plus notifications, blood-group,
  and profile screens) as Vue routes backed only by client-side demo data,
  with a shared localStorage demo profile and a dedicated create-request
  page instead of the previous create dialog.

- Why: The mockups define full screens, and the project has no backend, so
  routes with static or localStorage-backed demo data match the existing
  dashboards and keep every screen reachable and testable in the browser.
  The cost is that notifications, role/account changes, and donor responses
  are page-local or browser-local only — nothing is persisted server-side,
  and the four test accounts remain fake.

- Rejected: Keeping the create dialog inside the requests list, because the
  mockup shows a full create-request page with consent and draft actions;
  persisting the new screens' state in localStorage, because only the
  shared demo profile and requests need to survive reloads, and stale
  demo notifications would contradict the "no backend" stance; disabling
  the admin "Users" and "Blood Groups" nav items until real account
  management exists, because the mockups include those screens and demo
  data is the project's established pattern for them.

## 2026-12-15: Patient/relative mockup pages as separate components

- Decision: Implement the mockup layouts for the blood-group and profile
  screens as new patient/relative-only views
  (PatientBloodGroupView.vue, PatientProfileView.vue) and point only the
  patient/relative routes at them, leaving the shared
  BloodGroupView.vue and ProfileView.vue (and the donor routes) exactly
  as they were.

- Why: The mockups for patient/relative differ from what the donor pages
  already show, and the user asked to keep donor as it is; separate
  components keep the donor pages and their tests untouched, with zero
  regression risk. The cost is duplicated account logic
  (demo-account usage, edit/save/cancel flow) across two pairs of
  components and two extra files to maintain.

- Rejected: Adding a role branch inside the shared views, because it
  would double both templates in already large files and every future
  edit would have to consider two layouts at once; restyling the shared
  views for all roles, because the user explicitly asked to leave donor
  as it is now; moving the shared logic into a new lib module, because
  the duplication is small (a few reactive bindings) and premature
  abstraction would cost more than it saves.

## 2026-12-16: Admin screens match the compatibility and profile pictures

- Decision: Restyle the admin compatibility matrix into the mockup's
  two-column layout — selected group opens a side detail card with
  "Can donate to" / "Can receive from" (computed as the inverse of the
  donation table) and the eligibility note, the legend rendered as chips —
  and add an admin profile route (#/admin/profile) served by the shared
  ProfileView with administrator data and the picture's field order.
- Why: The pictures show both admin screens in the same visual language
  as the role pages finished earlier the same day. The cost is one more
  guarded route and a demo e-mail branch for admin in demo-account.js.
- Rejected: A separate AdminProfileView component — the picture is the
  same card as the donor/patient mockups, so a role branch in the shared
  view avoids a fourth copy of the account logic; moving the "Can receive
  from" lists into hard-coded data — they are derivable from the single
  canDonateTo table, and duplicating them invites drift.

## 2026-12-18: Client-side cross-role sync, per-role isolation, and advisory eligibility

- Decision: Complete the end-to-end donor–patient–admin workflow strictly in browser `localStorage` without adding a backend or new dependencies, normalizing `0`/`O` blood-group notation internally (`src/lib/blood-compatibility.js`), isolating profiles (`src/lib/demo-account.js`) and notifications (`src/lib/notification-store.js`) by role, routing all navigation/topbar and password-reset actions to their real views, and keeping the INTS/WHO eligibility check (`src/lib/donor-eligibility.js`) advisory only.

- Why: This fixes disconnected demo controls (donor interest, patient responses, draft publishing, profile category leakage, role-mismatched notifications, and Reset password / mobile Profile / admin Profile / Donor Home centers navigation) while keeping GitHub Pages static compatibility, medical safety boundaries, and all 60 Playwright tests green. The cost is that data remains browser-local rather than shared across devices, and `localStorage` stores additional role-scoped keys.

- Rejected:
  - Adding a server backend or BaaS SDK now: would enable multi-device sync, but introduces new dependencies, hosting, and GDPR/security scope not requested for the static prototype.
  - Standardizing UI labels exclusively on `O` or `0`: would conflict with either Romanian patient notation (`0+`/`0-`) or compatibility-matrix notation (`O+`/`O-`), whereas internal normalization supports both transparently.
  - Presenting app checks as medical clearance: rejected under WHO and INTS guidance because only transfusion center staff confirm eligibility and compatibility.

## 2026-12-18: Single new dependency for directed donations (date-fns)

- Decision: Add `date-fns` as the only new dependency for the
  directed-donations work (date math for expiry highlighting, .ics strings,
  cooldown days) and build everything else — .ics export, clipboard appeal
  copy, Haversine distances, pledge IDs — on browser-native APIs.

- Why: date-fns is popular, tree-shakeable, and has no known
  vulnerabilities; native APIs cover the remaining needs, so fewer packages
  mean a smaller bundle and less supply-chain surface for a client-side
  prototype. The cost is hand-rolled .ics string building that must be kept
  RFC 5545-correct by hand.

- Rejected: leaflet for an interactive centers map — it conflicted with the
  pinned test expecting exactly 2 center cards and the spec kept a live map
  out of scope, so real Google Maps/OpenStreetMap links are used instead;
  adding a share/library or an ID library (crypto.randomUUID is native);
  adding any further package for features already covered by the standard
  library.

## 2026-12-18: Centers page keeps a Cluj-only default list

- Decision: Keep the donor centers empty-search default list at the two
  Cluj-Napoca centers, with the other five cities reachable through search,
  and show the full center list sorted by real Haversine distance only after
  a granted geolocation; on geolocation denial the search box falls back to
  the "Cluj-Napoca" city stub.

- Why: The pinned Playwright test expects exactly 2 center cards on an empty
  search and the search value "Cluj-Napoca" after "Use my location" in a
  denied-permission browser; the expanded 7-city dataset must not break it.
  The cost is that visitors who never search or grant location never see the
  other cities, and the fallback overwrites whatever the visitor had typed.

- Rejected: Showing all 7 centers by default (breaks the pinned test and
  buries the Cluj default); making "Use my location" only show a note
  without filling the stub (test pins the filled value); a live leaflet map
  (rejected in the dependency decision above).

## 2026-12-18: Request history tab, ownership filter, and per-pledge completion

- Decision: Split the patient/relative request list into an Active/History
  tab pair (Active default, History holds Closed/Fulfilled with a Reopen
  button), hide requests that carry a `createdBy` different from the signed-in
  role while seed requests without `createdBy` stay visible to everyone, and
  make a per-pledge "Mark completed" call completePledge on that pledge
  instead of fulfilling the whole request.

- Why: Closed/Fulfilled requests stay reachable and reversible by their
  owner without re-cluttering the active list; the ownership filter keeps
  the shared demo store believable once relatives create their own requests,
  while seed data remains visible to all roles (the pinned tests depend on
  that); completing one donor's pledge is a pledge-level fact, not a
  whole-request one. The costs are two more localized strings, a tab state
  per page visit, and an emit contract change on PatientRequestCard
  (fulfill now passes the pledge as a second argument).

- Rejected: Showing Closed/Fulfilled inline with active requests (the
  2026-12-15 ordering decision deliberately hid them from role views);
  hiding seed requests too (they have no createdBy, so the page would start
  empty — same reason the earlier role-filter proposal was refused);
  keeping the whole-request fulfill for per-pledge buttons, which marked
  every unit done because one donor finished theirs.
