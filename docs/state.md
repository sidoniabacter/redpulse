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
  localStorage. Created, edited, matched, and closed requests update their
  activity timestamps. Patient/relative and donor lists hide Closed requests;
  the admin list retains them as history.
- Requests with at least two units are marked urgent. Patient/relative can
  create (dedicated page with draft support), edit, and close requests; the
  closed state on Home offers "Publish again". Donors can filter requests,
  open a per-request details page with demo seen/interested actions, and
  browse a donation-centers page. Admins can filter requests (closing asks
  for confirmation), delete them, manage a demo user list with role change,
  suspend, and confirmed deletion, and view the blood-group compatibility
  matrix with group highlighting.
- Notifications, blood-group selection, and profile screens exist for the
  donor, patient, and relative roles with client-side demo data. The demo
  profile (name, blood group, city) is stored in localStorage. Donor,
  patient, relative, and admin share one blood-group component and one
  profile component (donor and admin show a Role row instead of the phone
  row), both matching the mockup pictures. The donor centers page shows a
  demo map placeholder next to the center cards and a yellow staff note.
  The admin compatibility matrix highlights the selected group and opens
  a side detail card with "Can donate to" / "Can receive from"; the admin
  has a profile route at #/admin/profile.
- Demo authentication is client-side only. The selected role is saved in
  localStorage; the current demo-auth gate uses sessionStorage. This is not
  production authentication or a shared server-backed service.
- Romanian and English are supported, with the preference saved in the
  browser. Dashboard layouts adapt to phone and desktop widths.
- The published demo is https://sidoniabacter.github.io/redpulse/.

## Verification

- Last recorded before this documentation update: production build, all 56
  Playwright tests, and `bin/check` passed (green, with six existing
  documentation warnings). This documentation update has not rerun those
  checks.

## Open questions

- None.
