# Password recovery

Status: draft · Owner: project owner

## Goal

Users who cannot remember their password can submit a demo recovery form and
see a confirmation screen. No email is sent.

## Out of scope

- Sending a password-reset email or making a request to a server.
- Checking whether an account exists.
- Resetting or changing a password.
- Persistently storing the submitted email address.

## Behavior

- [ ] The login page's recovery link opens `#/recovery`.
- [ ] The recovery page has a required email field and a submit button.
- [ ] Submitting an empty or invalid email keeps the user on the recovery page
      and lets native browser validation identify the invalid field.
- [ ] Submitting a valid email opens `#/recovery-sent` and shows the submitted
      address. The address is passed through sessionStorage for this demo.
- [ ] Opening `#/recovery-sent` directly shows the mockup fallback address.
- [ ] The confirmation page states that no real email was sent and links back
      to `#/login`.
- [ ] Both pages use the saved language preference.

## Done when

- [ ] Every behavior above has been checked.
