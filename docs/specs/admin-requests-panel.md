# Admin requests panel

Status: draft · Owner: project owner

This screen is available at `#/admin-requests` from the admin dashboard and
follows the admin requests mockup in `docs/mockups/redpulse.excalidraw`.
Vue Router renders the screen; requests are shared with other dashboards
through this browser's localStorage-backed demo store.

## Goal

An administrator sees all blood requests in one table and can filter them by
status, so the prototype shows the moderation view from the mockup.

## Out of scope

- The admin user-management screen (admin user-actions mockup).
- Real moderation or server-side request storage. Changes persist only in
  this browser's localStorage.
- Pagination or server queries.

## Behavior

- [ ] When I open Requests from the admin dashboard, I see all requests,
      including Closed history, in a table.
- [ ] When I choose a status in the filter (All, Open, Matched, Closed), the
      table shows only the requests with that status, without a reload.
- [ ] When the selected filter has no requests, an empty-state message
      replaces the table.
- [ ] When I click Close on a row, a confirmation dialog asks "Close
      request #REQ-x?" with the three consequence lines from the mockup
      (group and city, donor visibility, patient notification); only the
      "Close request" button applies the change, "Cancel" keeps the status.
- [ ] When I click Delete on a row, that request is removed from the shared
      list and from localStorage.
- [ ] A counter line shows how many requests are currently displayed out of
      the total, and it updates after every action.
- [ ] A request created by a relative is marked in the table.
- [ ] Request changes made on this page are reflected in the donor and
      patient/relative views in the same browser.
- [ ] The page remains usable at 375 px and 1280 px.
- [ ] Signing out clears the current demo-auth session.

## Done when

- [ ] every behavior line has been checked
