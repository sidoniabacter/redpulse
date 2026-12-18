# State

Read this file first. Keep it short and current; it replaces a session
history.

## In progress

- None.

## Current behavior

- RedPulse is a Vue 3 single-page app with Vue Router hash routes. Public
  screens include the landing page, login, sign-up, and password recovery.
  Successful demo login opens the Home route for the selected role.
- Donor, patient, relative, and admin dashboards have separate Home and
  request routes where applicable. Patient and relative share Home and
  request-management implementations.
- Demo requests are shared reactively in the browser and persisted in
  localStorage. Created, edited, published-draft, seen, matched/interested,
  fulfilled, and closed requests update their activity timestamps and emit
  role-scoped notifications persisted in localStorage. Patient/relative and
  donor lists hide Closed and Fulfilled requests; the admin list retains
  them as history.
- Requests with at least two units or raised urgency are marked urgent.
  Patient/relative can create (dedicated page with draft support), publish
  drafts, edit (including city and needed-by date), mark fulfilled, and
  close requests; the closed state on Home offers "Publish again".
- Donors can filter requests across all 8 blood groups with `0`/`O`
  normalization and optional ABO/Rh compatibility matching, mark requests as
  seen/interested with persisted cross-role updates, complete an advisory
  INTS/WHO eligibility self-check and donation cooldown tracker on Donor
  Home, and browse structured donation centers (7 cities) with opt-in
  geolocation, real Haversine distances, and Google Maps/OpenStreetMap
  links. The empty-search default list stays Cluj-only; other cities surface
  via search or a granted location.
- Requests carry units-based pledges: donors pledge, edit (center, planned
  date), withdraw, and complete pledges on the request details page; a
  request becomes Matched only when pledged units cover the needed units.
  Patients/relatives see a per-pledge "Mark completed", an Active/History
  tab (Closed/Fulfilled with Reopen), a "Copy / Share Appeal" message with
  compatible donor groups, and an ownership filter (seed requests without
  `createdBy` stay visible to all roles). Request creation supports ward,
  component (whole blood/platelets/plasma), and a CTS note.
- Donor Home has a personal donation log with .ics calendar download; the
  donor dashboard sorts matches by urgency then deadline with an
  expiring-soon badge and a component filter; the nearest-center card is
  derived from the donor profile city.
- Admins can filter requests (including Fulfilled, with close confirmation),
  delete them, manage a persisted demo user list with role change, suspend,
  and confirmed deletion, and view the shared blood-group compatibility
  matrix.
- Notifications (role-scoped, with topbar unread badge and live search),
  blood-group selection, and per-role isolated profile screens exist for
  donor, patient, relative, and admin (with "Reset password" linking to
  `#/recovery` and topbar Help dialog).
- Demo authentication is client-side only. The selected role is saved in
  localStorage; the current demo-auth gate uses sessionStorage. This is not
  production authentication or a shared server-backed service.
- Romanian and English are supported, with the preference saved in the
  browser. Dashboard layouts adapt to phone and desktop widths.
- The published demo is https://sidoniabacter.github.io/redpulse/.

## Verification

- Production build (`yarn build`), all 60 Playwright tests (`yarn test` in
  Docker), and `bin/check` verified after final edits (bin/check green; its
  6 warnings are pre-existing doc TODOs). No horizontal overflow at 375 px
  on patient requests, donor centers, and donor Home.

## Open questions

- None.
