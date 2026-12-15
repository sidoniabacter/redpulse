# Demo sign-up flow

Status: draft · Owner: project owner

The sign-up form is available at `#/signup`; its confirmation screen is
available at `#/signup-success`.

## Goal

A visitor can try the prototype's account-creation flow and see a
confirmation without creating a real account.

## Out of scope

- Creating or storing a user account.
- Sending data to a server or verifying the address.
- Production authentication.

## Behavior

- [ ] The sign-up form has role, full name, email, password, and terms
      controls.
- [ ] The browser requires the name, a valid email, a password, and accepted
      terms before the form can be submitted.
- [ ] Submitting valid values opens `#/signup-success`, saves the selected
      role for login preselection, and displays the submitted email on the
      confirmation screen.
- [ ] The confirmation email is passed through sessionStorage for this demo;
      opening the confirmation route directly shows the mockup fallback
      address.
- [ ] The confirmation screen explains the next step and links back to
      `#/login`; no account is created.
- [ ] Both routes use the saved language preference and remain usable at
      phone and desktop widths.

## Done when

- [ ] every behavior line has been checked
