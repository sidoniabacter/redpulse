# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress
- None.

## Current behavior

- 2026-12-15 session (2): the patient/relative requests page
  (`#/patient/requests`, `#/relative/requests`) now shows ALL live requests
  as a list, most recently active first, instead of a single active-request
  card. `src/lib/request-store.js` gives every request `createdAt`/`updatedAt`
  timestamps (set on create and on every accept/close/update mutation, with a
  `requestRecency` helper; demo seed uses timestamps relative to page load
  matching its "updated" labels); the view sorts by recency desc with an id
  fallback for pre-timestamp localStorage data. Each card has its own Edit
  and Close buttons (edit dialog saves to that card's id); "Create request"
  moved to the page header. Closing a request keeps the existing Closed
  status — it disappears from the patient/relative list (Closed filtered out)
  and the donor matched list (already excluded), while the admin table and
  admin Home counts keep it as Closed history. The old "Request closed" note
  is gone since closed cards no longer render here. Tests: updated the
  patient edit test (scoped selectors), added newest-first-order and
  close-hides-from-patient-but-stays-for-admin tests (46 total). Verified:
  container `yarn build`, all 46 Playwright tests, bin/check green (6
  pre-existing doc warnings).

- 2026-12-14 session (3): fixed the post-login nav highlight in
  `src/components/AppDashboardShell.vue`. A hardcoded `activeKey = "home"`
  forced the Home item active on every page, so two sections were colored at
  once (e.g. Home and Requests on `#/donor/requests`). `isActive` now
  highlights exactly one item: the route page currently shown, or the
  in-page anchor clicked (`#notifications`, `#nearby-centers`); a `watch` on
  the route clears the anchor highlight on any navigation. No CSS change —
  the mockup pink `.active` style already existed and now applies to a
  single item on desktop sidebar and mobile bottom nav. Regression
  assertion added to the donor Home test (Home not active on the requests
  page). Verified: container `yarn build`, all 44 Playwright tests,
  bin/check green (6 pre-existing doc warnings).

- 2026-12-14 session (2): the role Home dashboards now read live store data.
  Admin Home (`#/admin-home`) stat cards became real counts (Active = Open,
  Matched, Closed, Total — "New today" was replaced because the store has no
  dates; owner chose store statuses), its Recent requests list shows the 3
  newest store requests with real status badges, and the activity lines use
  live counts. Patient/relative Home activity card shows the current
  request's live status badge instead of the hardcoded donor-viewed story
  (owner chose request status). Donor Home already counted live. Admin-Home
  tests updated from the old demo figures (24/6/18/3) to seed-derived values
  (2/0/1/3), plus an assertion that creating a request updates the totals.
  Verified: Vite build, all 43 Playwright tests, bin/check green (6
  pre-existing doc warnings).

- 2026-12-14 session: patient and relative can create blood requests from
  `#/patient/requests` and `#/relative/requests` (Create request button +
  dialog, shared by both roles via `PatientDashboardView`); the new request
  becomes that role's active card and appears automatically in the donor
  matched-requests list and the admin requests table. Requests now persist
  in localStorage (`redpulse_requests` key) through `src/lib/request-store.js`
  — every mutation saves, and stored data replaces the demo seed on load.
  A request created by a relative carries a "Created by a relative /
  Creată de un aparținător" tag in the donor card and admin table. The
  active-request lookup in the patient/relative Home and dashboard now
  prefers the newest request created by the signed-in role and falls back to
  demo request id 1, and the "Urgent" label only renders for urgent
  requests. Verified: Vite build, all 43 Playwright tests, and bin/check
  green (6 pre-existing doc warnings; one flaky timeout on the login
  language-persistence test passed on rerun).

- 2026-12-14 session: the admin login opens a mockup-matched, bilingual Home
  dashboard at `#/admin-home` with summary cards, recent requests, activity,
  responsive navigation, and the shared language selector. Requests opens
  the preserved moderation panel at `#/admin-requests`; Users and Blood Groups
  are display-only in this scope. Verified: Vite build, all 41 Playwright
  tests, and `bin/check.cmd` pass; check reports the 6 existing doc warnings.

- 2026-12-13 session, rebuilt donor and patient/relative dashboard screens to
  match their desktop and phone mockups. Donors get request filters/cards and
  an approximate nearby-center map; patient/relative Home pages summarize
  the active request and donor response, while their shared request panel is
  available under each role's `/requests` route. Successful public demo login
  now routes by role. Donor Home is a separate overview at `#/donor`, with the
  mockup-matched requests page at `#/donor/requests`. Demo data remains in
  memory. Vite build and all 40 Playwright tests pass; bin/check is green with
  six existing documentation warnings.

- 2026-12-10 session, two steps. (1) Reorganized src/ after the task-list
  reference project: the 9 page components moved from src/ into src/views/
  with a View suffix (App.vue → views/LoginView.vue, Index.vue →
  views/IndexView.vue, Home.vue → views/HomeView.vue, Admin.vue →
  views/AdminView.vue, AdminHome.vue → views/AdminHomeView.vue, Signup.vue →
  views/SignupView.vue, SignupSuccess.vue → views/SignupSuccessView.vue,
  Recovery.vue → views/RecoveryView.vue, RecoverySent.vue →
  views/RecoverySentView.vue). (2) Added vue-router (owner-requested; the
  dependency reopens the 2026-12-04 "Fără Router" choice): the app is now a
  single-page app exactly like task-list — src/main.js entry, src/router.js
  with hash history, src/App.vue shell rendering <RouterView/>. The 9 HTML
  pages and 9 per-page entries are gone; index.html is the one shell. Routes:
  #/ (landing), #/login, #/home, #/admin-login, #/admin-home, #/signup,
  #/signup-success, #/recovery, #/recovery-sent. Each view imports its css/
  stylesheet (imported styles are global; navigation accumulates them).
  js/login.js and js/admin.js keep their logic but each body is wrapped in an
  exported init function (initLoginForm / initAdminForm) called from the
  view's onMounted, because the router can remount a view without a reload;
  their navigations use location.hash. LoginView reads the role from the
  router query (#/login?role=donator) instead of location.search. All 32
  Playwright tests updated to hash URLs (assertions unchanged). Verified:
  yarn build green, 32/32 tests pass in the container.
- The public landing page offers Donor, Patient, Relative, and Admin sign-in.
  Romanian is the default language; the landing-page RO/EN selector saves the
  preference for all current pages. Desktop and phone mockups are in
  `docs/mockups/redpulse.excalidraw`. The build, 32 Playwright tests, and
  `bin/check.cmd` pass.

- 2026-12-07 session, Pages/verification fixes (commit 2a2e5c8): moved
  google38514f9b28a15b2f.html and favicon.svg into public/ (Vite copies
  public/ verbatim into dist; both were unreachable from the deployed
  Pages site at the repo root) and changed the favicon href in all 8
  pages from /favicon.svg to ./favicon.svg (an absolute path resolves to
  the domain root on a project Pages site). Verified: yarn build puts
  both files in dist, 28 Playwright tests pass in the container. The
  Safe Browsing "Dangerous site" flag on the Pages URL is a known false
  positive for static login demos (documented in the 2026-12-04
  decision); the owner is running the Google Search Console
  verification + review request to clear it. Remote renamed by the
  owner to github.com/sidoniabacter/redpulse.

- Fixed CI's `corepack yarn install --immutable` failure (YN0028): the
  2026-12-07 rename hand-edited yarn.lock and left the workspace entry
  out of alphabetical order. Regenerated with `yarn install` in the
  Docker app container; no dependency versions changed; `--immutable`
  verified green in the container. Committed as dce2950.

- Renamed the app from "Blood Bank" to "RedPulse" (2026-12-07 session):
  all variants (Blood Bank, BloodBank, Blood-Bank, bloodbank, blood_bank)
  across 99 tracked files — pages, src, js, tests, tooling, docs, both
  excalidraw mockups (docs/mockups/redpulse.excalidraw, renamed from
  blood_bank.excalidraw via git mv) and the regenerated preview/ SVG+PNG
  set. Storage keys and demo e-mails are now redpulse_role /
  *@redpulse.test. docs/ai-log.md untouched (hard rule 1), so it keeps the
  historical name. Verified: vite build green, 28 Playwright tests pass;
  bin/check's Docker browser tests couldn't run (Docker Desktop was off).
  The repo folder is still named "Proiect- Blood_Bank" — the owner will
  rename it outside the session.

- Sign-up and recovery pages (2026-12-04 session): signup.html,
  signup-success.html, recovery.html, recovery-sent.html render
  src/Signup.vue, SignupSuccess.vue, Recovery.vue, RecoverySent.vue (entries
  src/signup.js etc.), with Romanian copy from the mockups. Forms bind with
  v-model, validate natively, and hand the typed e-mail to their success page
  through src/lib/demo-flow.js (sessionStorage, display only). The success
  pages fall back to nume@exemplu.ro on direct visits. One shared stylesheet
  css/signup-recovery.css serves all four pages. login.html now links to
  signup.html and recovery.html (the previous placeholder hrefs).
- Verified 2026-12-04: yarn build green (4 new bundles); 5 new Playwright
  tests in tests/signup-recovery.spec.js; screenshots of all four pages at
  375 px and 1280 px compared against the mockups; bin/check green with the
  6 pre-existing warnings.
- Prototype app screens removed (2026-12-04 session): at the owner's request,
  while index.html is being reworked, the "Open the app" button was deleted
  from Index.vue and the whole app.html prototype with it — app.html,
  src/AppScreens.vue, src/app.js, css/app.css, src/views/ (DonorRequests,
  PatientCreateRequest, AdminRequests), the ScreenMenu/StatusBadge/
  RequestCard/RequestRow/EmptyState components, tests/app-screens.spec.js
  (11 tests), and the "app" build input in vite.config.js. Kept: the three
  specs in docs/specs/ and the historical entries in docs/decisions.md.
- AuthForm.vue fields bind with v-model (emailTyped/passwordTyped refs
  feeding the live preview). js/login.js and js/admin.js stay untouched and
  still own submit, validation, and toggles; the refs are display-only.
- Specs kept though their screens were removed: docs/specs/donor-matched-requests.md,
  patient-create-request.md, admin-requests-panel.md.
- Still owed by the owner: copy the drafted decisions entry (app screens +
  v-model) into docs/decisions.md, write the ai-log entry, and a visual pass
  over the patient and admin screens at both widths (only the donor screen
  was screenshotted).

## Open questions

- None.

## Rejected proposals

- 2025-01-17: Leave skills non-compliant - Refused; skills were updated to follow all 5 project specifications.
