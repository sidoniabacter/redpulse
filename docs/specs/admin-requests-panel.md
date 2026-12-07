# Admin requests panel

Status: draft · Owner: project owner

This screen follows the "Admin – panou cereri" mockup in
docs/mockups/redpulse.excalidraw. It is one screen of the prototype app
page (`app.html`), switched with `v-if` from the screen menu — no Vue Router.

## Goal

An administrator sees all blood requests in one table and can filter them by
status, so the prototype shows the moderation view from the mockup.

## Out of scope

- The admin user-management screen (admin user-actions mockup).
- Real moderation; actions only change the in-memory demo data.
- Pagination or server queries.

## Behavior

- [ ] When I pick "Admin panel" from the screen menu, I see a table of all
      demo requests rendered with `v-for` from an array of objects in a
      `ref`, with stable `:key`s.
- [ ] When I choose a status in the filter (All, Open, Matched, Closed), the
      table shows only the requests with that status, without a reload.
- [ ] Given the filter is "Open" and no open request exists, when the table
      would be empty, then a "No requests match the filter" message is shown
      instead (v-if/v-else).
- [ ] When I click "Close" on a request, its status changes to Closed and the
      row updates on screen (the visible text changes through an event).
- [ ] When I click "Delete" on a request, the row disappears from the table.
- [ ] A counter line shows how many requests are currently displayed out of
      the total, and it updates after every action.
- [ ] The layout stays usable at 375 px (stacked rows) and at 1280 px (table)
      viewport widths.

## Done when

- [ ] every behavior line has been checked
