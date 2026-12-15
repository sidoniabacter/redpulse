# Public landing page

Status: draft · Owner: project owner

The public landing page is the root Vue route, `#/`.

## Goal

Visitors can choose a demo role, open the appropriate sign-in page, and set
the site's language.

## Out of scope

- Creating accounts or authenticating real users.
- Server-backed language preferences or user profiles.

## Behavior

- [ ] Opening `/` shows the RedPulse introduction and choices for Donor,
      Patient, Relative, and Admin sign-in.
- [ ] Donor, Patient, and Relative choices open `#/login` with the matching
      role selected.
- [ ] The Admin choice opens `#/admin-login`.
- [ ] Romanian is selected by default when no language preference exists;
      choosing RO or EN updates the page and saves the preference for other
      routes and later visits in this browser.
- [ ] The landing page remains usable on phone and desktop widths.

## Done when

- [ ] every behavior line has been checked
