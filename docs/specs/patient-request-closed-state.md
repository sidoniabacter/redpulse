# Patient and relative closed-request state

Status: draft · Owner: project owner

This behavior extends the shared Home view at `#/patient` and `#/relative`
and follows the "LARGE · Pacient / CERERE INCHISA (STARE FINALA)" mockup in
`docs/mockups/redpulse.excalidraw`.

## Goal

A patient or relative whose request is Closed sees the final state of that
request on Home and can publish it again.

## Out of scope

- The close-confirmation and closed-state mockups for the requests list page;
  the list keeps its current behavior.
- Real notifications or donor responses.

## Behavior

- [ ] When the request shown on Home is Closed, the request card shows a
      Closed badge, a completed progress line (Published, Seen by donors,
      Closed), and the note that the request was closed by me.
- [ ] When the shown request is Closed, a "Publish again" action is visible.
- [ ] Selecting "Publish again" sets that request back to Open, refreshes
      its activity timestamp, and the card shows the active state again.
- [ ] The open state keeps working exactly as before (badge, summary,
      primary action).

## Done when

- [ ] every behavior line has been checked
