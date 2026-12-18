# Patient and relative create-request page

Status: draft · Owner: project owner

A dedicated page at `#/patient/requests/new` and `#/relative/requests/new`,
following the "LARGE · PACIENT / CREARE CERERE" mockup in
`docs/mockups/redpulse.excalidraw`. It replaces the create dialog that used
to open from the requests list.

## Goal

A patient or relative can publish a blood request from a full page form and
see what happens after publishing.

## Out of scope

- Sending anything to a server; the request lives in the browser demo store.
- The edit flow, which stays on the requests list as today.
- Donor notifications triggered by publishing.

## Behavior

- [ ] The "Create request" button on the role's requests list navigates to
      the create page for that role.
- [ ] The page shows the form (blood group, units, hospital, city, needed-by
      date, urgency level, publisher) and the "After publishing" info panel.
- [ ] The publisher field shows the signed-in role and is not editable.
- [ ] The estimated volume line shows units multiplied by 450 ml.
- [ ] "Publish request" requires the consent checkbox and the required
      fields, then adds an Open request with the entered details to the
      shared store and navigates back to the role's requests list.
- [ ] "Save as draft" stores the request with Draft status without requiring
      consent; a Draft request appears in the role's requests list and on
      Home but is hidden from the donor matched list.
- [ ] Cancel returns to the role's requests list without storing anything.
- [ ] The page remains usable at 375 px and 1280 px.

## Done when

- [ ] every behavior line has been checked
