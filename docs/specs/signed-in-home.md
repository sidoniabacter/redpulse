# Generic signed-in Home

Status: draft · Owner: project owner

This legacy/demo Home screen is available at `#/home`. Successful role
sign-ins now open their role-specific Home routes instead.

## Goal

The prototype can show a simple welcome screen with the saved demo role and
a way to return to login.

## Out of scope

- Role-specific dashboards or request management.
- Real authentication or a server-backed session.

## Behavior

- [ ] Opening `#/home` shows the generic welcome layout and a localized
      signed-in role label.
- [ ] The label uses the saved role when it is a supported role and defaults
      to Donor when no supported role is saved.
- [ ] The Return to login link opens `#/login`.
- [ ] The page uses the saved language preference.

## Done when

- [ ] every behavior line has been checked
