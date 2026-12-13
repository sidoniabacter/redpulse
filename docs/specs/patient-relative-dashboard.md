# Patient and relative dashboard

Status: draft · Owner: project owner

This shared screen follows the
"LARGE · PACIENT / APARȚINĂTOR / PANOU" mockup in
`preview/app-pacient-apartinator-panou-desktop.png` and its phone variant in
`preview/app-pacient-apartinator-panou-phone.png`.

## Goal

A patient or relative can follow the active blood request, its recent
activity, and donor responses in a responsive dashboard.

## Out of scope

- Real authentication or server-side access control.
- Sending updates to a server; changes stay in in-memory demo data.
- Live donor matching or real-time notifications.

## Behavior

- [ ] Opening `#/patient` as a patient or `#/relative` as a relative shows
      the shared request dashboard.
- [ ] On desktop, the dashboard shows the active request and progress,
      recent activity, and donor response panels.
- [ ] The patient can edit the active request; saving updates its blood group,
      hospital, patient initials, or number of units without reloading.
- [ ] The patient can close the active request and see its closed status.
- [ ] "View response" reveals the demo donor response details.
- [ ] At phone width, panels stack and the desktop side navigation is replaced
      by bottom navigation.
- [ ] The page remains usable at 375 px and 1280 px viewport widths.

## Done when

- [ ] every behavior line has been checked
