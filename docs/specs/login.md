# Login

Status: draft · Owner: project owner

## Goal

Users can use a login form to enter the RedPulse prototype. Public demo
accounts, one per role (Donator, Pacient, Apartinator), are checked in
client-side JavaScript; this is not real account authentication.

## Out of scope

- Authenticating real accounts or determining whether an account exists.
- Sending credentials to a server, storing them, or creating a persistent
  session.
- Password recovery, including an “Forgot password” link or flow.

## Behavior

- [ ] When I open the site root, I see the public landing page with choices
      for Donor, Patient, Relative, and Admin sign-in, and a language selector
      with Romanian (RO) selected by default and English (EN) available.
- [ ] Given I choose RO or EN on the landing page, when I visit any current
      project page or return later, then the page copy and document language
      use my saved choice.
- [ ] Given I choose Donor, Patient, or Relative on the landing page, when the
      public login page opens, then the matching role is selected.
- [ ] Given I choose Admin on the landing page, when I follow the link, then
      the admin login page opens.
- [ ] When I open the login page, I see labeled fields for my email address and
      password, and the Login button is disabled until both fields contain
      text.
- [ ] When I open the login page, I see a role dropdown with exactly three
      options: Donator, Pacient, and Apartinator. Donator is selected by
      default; there is no Admin option.
- [ ] Given I pick a role, when I visit the login page again, then the dropdown
      shows the role I last picked.
- [ ] Given I picked a role and then sign in, when the post-login home page
      (`home.html`) opens, then it shows "Signed in as:" with the role I
      picked; if I never picked a role, it shows the default (Donator).
- [ ] Given I submit without an email address, when the form is submitted, then
      an inline email error is shown.
- [ ] Given I submit without a password, when the form is submitted, then an
      inline password error is shown.
- [ ] Given I enter an invalid email format, when I submit the form, then an
      inline email-format error is shown and I remain on the login page.
- [ ] Given I enter a valid-format email or password that does not match the
      public demo account, when I submit the form, then an incorrect-credentials
      message is shown and I remain on the login page.
- [ ] Given I enter any of the public demo account e-mails
      (donor@redpulse.test, pacient@redpulse.test, or
      apartinator@redpulse.test) with the demo password, when I submit the
      form, then I am navigated to `home.html`.
- [ ] When I open `home.html` directly, I see the prototype welcome page and
      can return to the login page.
- [ ] The demo credentials are hidden initially and can be revealed or hidden
      using the demo-account control.
- [ ] I can show or hide the password without changing its value.
- [ ] Landing, login, signed-in home, admin login/home, sign-up, and
      password-recovery pages display in the selected language.
- [ ] I do not see an “Forgot password” link or password-recovery flow on the
      login page.

## Done when

- [ ] Every behavior above has been checked in the browser tests.
