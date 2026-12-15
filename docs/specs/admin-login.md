# Admin login

Status: draft · Owner: project owner

## Goal

Staff with an admin account can sign in through a separate, dedicated login
page that is linked from the donor login page. A public demo admin account is
checked in client-side JavaScript; this is not real authentication.

## Out of scope

- Authenticating real accounts or determining whether an admin exists.
- Sending credentials to a server, storing them, or creating a persistent
  session.
- Admin user management, blood-group management, and real moderation.
- A role dropdown on the admin page: the donor roles (Donator / Pacient /
  Apartinator) apply only to the public login, which stays untouched.
- Password recovery.

## Behavior

- [ ] The public login page links to the separate `#/admin-login` route.
- [ ] The admin login page has labeled email and password fields and a Login
      button that is disabled until both fields contain text.
- [ ] The admin page has no role dropdown.
- [ ] Given I submit without an email address, when the form is submitted,
      then an inline email error is shown.
- [ ] Given I submit without a password, when the form is submitted, then an
      inline password error is shown.
- [ ] Given I enter an invalid email format, when I submit the form, then an
      inline email-format error is shown and I remain on the admin page.
- [ ] Given I enter a valid-format email or password that does not match the
      demo admin account, when I submit the form, then an
      incorrect-credentials message is shown and I remain on the admin page.
- [ ] Given I enter the demo admin credentials, when I submit the form, then
      I am navigated to `#/admin-home`, which shows the admin dashboard from
      the mockup with request summary cards, recent requests, activity, and
      admin navigation.
- [ ] Successful demo sign-in marks the current browser session as admin;
      signing out clears that session.
- [ ] The Home dashboard language selector uses the shared saved language
      preference and translates its labels between Romanian and English.
- [ ] The Requests navigation opens `#/admin-requests`, where the existing
      demo request filter and moderation actions remain available.
- [ ] Users and Blood Groups are visible in the Home navigation but do not
      open management pages in this scope.
- [ ] The demo admin credentials are hidden initially and can be revealed or
      hidden using the demo-account control.
- [ ] I can show or hide the password without changing its value.
- [ ] The page uses the saved language preference.

## Done when

- [ ] Every behavior above has been checked in the browser tests.
