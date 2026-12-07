# Patient create request

Status: draft · Owner: project owner

This screen follows the "Pacient – creare cerere" mockup in
docs/mockups/redpulse.excalidraw. It is one screen of the prototype app
page (`app.html`), switched with `v-if` from the screen menu — no Vue Router.

## Goal

A patient (or caregiver) fills in a blood request form so the prototype shows
how a new request would be created, with client-side validation only.

## Out of scope

- Sending the request to a server or storing it persistently; "Save" adds it
  to the in-memory demo list only.
- Editing or closing an existing request (other mockups).
- Real validation of blood groups against medical rules.

## Behavior

- [ ] When I pick "Create request" from the screen menu, I see a form with
      patient name, blood group (a `select`), hospital, and units needed
      (number) fields, all bound with `v-model`.
- [ ] Given I type in any form field, when I look at the summary line under
      the form, then it shows the current field values as I type and the
      computed volume (units × 450 ml), so the units value behaves as a
      number (interpolation from the refs).
- [ ] Given I submit the form with a required field empty, when I click
      "Save request", then an inline error is shown with `v-if` and no
      request is added.
- [ ] Given I fill in all fields, when I click "Save request", then the new
      request appears at the top of the requests list on the same screen
      (`v-for` list updated from the `ref` array) and the form fields are
      cleared.
- [ ] When the error is shown, then editing any field clears the error
      message.
- [ ] The layout stays usable at 375 px and at 1280 px viewport width.

## Done when

- [ ] every behavior line has been checked
