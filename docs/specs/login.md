# Login

Status: draft · Owner: project owner

## Goal

Users can use a login form to enter the RedPulse prototype. Public demo
accounts, one per role (Donator, Pacient, Apartinator), are checked in
client-side JavaScript; this is not real account authentication.

## Out of scope

- Authenticating real accounts or determining whether an account exists.
- Sending credentials to a server or creating a real account.
- Production authentication or security.

## Behavior

- [ ] Opening `#/login` shows a labeled role selector with Donator, Pacient,
      and Apartinator; Admin uses the separate `#/admin-login` page.
- [ ] Opening `#/login?role=donator`, `#/login?role=pacient`, or
      `#/login?role=apartinator` preselects the matching role. Without a
      valid role query, the saved role is used when available.
- [ ] When I open the login page, I see labeled fields for my email address and
      password, and the Login button is disabled until both fields contain
      text.
- [ ] Selecting a role saves it for later preselection.
- [ ] Given I submit without an email address, when the form is submitted, then
      an inline email error is shown.
- [ ] Given I submit without a password, when the form is submitted, then an
      inline password error is shown.
- [ ] Given I enter an invalid email format, when I submit the form, then an
      inline email-format error is shown and I remain on the login page.
- [ ] Given I enter a valid-format email or password that does not match the
      public demo account, when I submit the form, then an incorrect-credentials
      message is shown and I remain on the login page.
- [ ] Typing in the email or password shows a live preview; the password
      preview indicates whether it has at least eight characters.
- [ ] Given valid public demo credentials for the selected role, submitting
      the form opens that role's Home route: `#/donor`, `#/patient`, or
      `#/relative`.
- [ ] The demo role is retained in localStorage and the current demo-auth
      session is held in sessionStorage; neither is real authentication.
- [ ] The demo credentials are hidden initially and can be revealed or hidden
      using the demo-account control.
- [ ] I can show or hide the password without changing its value.
- [ ] The login page links to `#/admin-login`, `#/signup`, and `#/recovery`.
- [ ] The saved language preference is used by the login page.

## Done when

- [ ] Every behavior above has been checked in the browser tests.
