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
  create, edit, and close requests; donors can filter and review them; admins
  can filter, close, and delete them.
- Demo authentication is client-side only. The selected role is saved in
  localStorage; the current demo-auth gate uses sessionStorage. This is not
  production authentication or a shared server-backed service.
- Romanian and English are supported, with the preference saved in the
  browser. Dashboard layouts adapt to phone and desktop widths.
- The published demo is https://sidoniabacter.github.io/redpulse/.

## Verification

- Last recorded before this documentation update: production build and all
  46 Playwright tests passed; `bin/check` was green with six existing
  documentation warnings. This documentation update has not rerun those
  checks.

## Open questions

- None.
