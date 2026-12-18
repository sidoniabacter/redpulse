# Donor matched requests

Status: draft · Owner: project owner

This screen follows the "LARGE · DONATOR / CERERI POTRIVITE" mockup in
`preview/app-donator-cereri-potrivite-desktop.png` and its phone variant in
`preview/app-donator-cereri-potrivite-phone.png`.

## Goal

A signed-in donor can review suggested requests and nearby donation centers
in a responsive dashboard.

## Out of scope

- Real matching logic; the requests are client-side demo data.
- A live map or live center search; the map panel is illustrative.
- Sending data to a server or sharing localStorage data between browsers.

## Behavior

- [ ] Opening `#/donor/requests` while signed in as a donor shows the
      matched-requests dashboard with Requests selected in navigation.
- [ ] Donor Home navigation returns to `#/donor`.
- [ ] On desktop, the dashboard shows the top bar, side navigation, blood
      group and distance filters, request cards, and nearby-center panel.
- [ ] Changing the blood group or distance filter applies the selected
      filters without reloading; submitting the filter form applies them too.
- [ ] Each request shows its blood group, hospital, patient initials, units,
      urgency or distance, and a "View request" action.
- [ ] "View request" opens that request's full details screen at
      `#/donor/requests/<id>` (see donor-request-details.md).
- [ ] Closed requests are excluded. Open and Matched requests can appear,
      subject to the selected filters.
- [ ] A request created by a relative carries a relative-created label.
- [ ] The open-request count reflects the shared request data.
- [ ] The nearby-center panel shows an approximate map and can reveal the
      additional demo center.
- [ ] At phone width, the side navigation is replaced with bottom navigation,
      the distance filter is omitted, and the request and center panels stack.
- [ ] The page remains usable at 375 px and 1280 px viewport widths.
- [ ] Signing out clears the current demo-auth session.

## Done when

- [ ] every behavior line has been checked
