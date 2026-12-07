# Donor matched requests

Status: draft · Owner: project owner

This screen follows the "Donator – cereri potrivite" mockup in
docs/mockups/redpulse.excalidraw. It is one screen of the prototype app
page (`app.html`), switched with `v-if` from the screen menu — no Vue Router.

## Goal

A signed-in donor sees the patient requests that match their availability and
can act on them, so the prototype shows the donor's main workflow after login.

## Out of scope

- Real matching logic; the request list is demo data in a `ref`.
- Sending anything to a server; everything stays client-side.
- The map/centers screen and the request-detail screen (other mockups).

## Behavior

- [ ] When I open `app.html`, I see a screen menu with at least three entries
      (Donor, Patient, Admin) and the donor screen is shown first.
- [ ] When I pick "Patient requests" from the menu, the donor screen is
      replaced by the patient screen without a page reload (v-if switching).
- [ ] When the donor screen is shown, I see a list of patient requests
      rendered with `v-for` from an array of objects held in a `ref`, each
      with its own stable `:key`.
- [ ] Given the demo list is non-empty, when I look at a request card, then I
      see the patient name, blood group, hospital, and a status badge.
- [ ] When I click "Accept" on a request, the request's status changes on
      screen (the badge text updates) without a reload.
- [ ] When I click "Remove" (or dismiss) on a request, the request disappears
      from the list without a reload.
- [ ] Given I remove every request, when the list becomes empty, then an
      empty-state message is shown instead of the list (v-if/v-else).
- [ ] When I switch to another screen and back, the donor screen shows the
      demo state again (screens hold their own state).

## Done when

- [ ] every behavior line has been checked
