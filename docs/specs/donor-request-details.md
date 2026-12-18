# Donor request details

Status: draft · Owner: project owner

A donor screen at `#/donor/requests/:id`, following the
"LARGE · DONATOR / DETALII ȘI VIZUALIZARE" mockup in
`docs/mockups/redpulse.excalidraw`. Request cards on the matched-requests
page link here instead of expanding in place.

## Goal

A donor can review one matched request in full, with privacy-limited patient
information, and record a demo "seen" or "interested" response.

## Out of scope

- Real donor responses, notifications, or matching; the seen/interested
  state lives only in the page for the current visit.
- Draft and Closed requests; they are not reachable from the donor list.

## Behavior

- [ ] "View request" on a matched-request card opens that request's details
      route while signed in as a donor.
- [ ] The details page shows the group heading with the urgent badge when
      the request is urgent, the publisher line (role and last update), the
      patient initials with a "limited information" note, the hospital with
      city, and the units needed.
- [ ] When the request has a needed-by date, the needed line shows it;
      otherwise it shows only the units.
- [ ] The "What's next?" panel shows the three steps and the note that
      matching is indicative and eligibility is confirmed at the center.
- [ ] "Mark as seen" shows the after-viewing state note in the side panel.
- [ ] "I'm interested" shows the demo-response note in the side panel.
- [ ] Opening the details route of a missing, Draft, or Closed request shows
      an empty state with a link back to the matched list.
- [ ] The page remains usable at 375 px and 1280 px.
- [ ] Signing out clears the current demo-auth session.

## Done when

- [ ] every behavior line has been checked
