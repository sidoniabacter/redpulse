# Admin Home dashboard

Status: draft · Owner: project owner

The admin overview is available at `#/admin-home`; request moderation is a
separate screen at `#/admin-requests`.

## Goal

An administrator can review request totals, recent requests, and activity,
then open the moderation table.

## Out of scope

- User or blood-group management.
- Server-backed statistics, moderation, or request storage.
- Real authentication or access control.

## Behavior

- [ ] Successful admin demo sign-in opens `#/admin-home`; signing out clears
      the current demo-auth session.
- [ ] Four summary cards show Active (Open), Matched, Closed, and total counts
      from the shared request list.
- [ ] The recent-requests panel shows up to three requests from that list,
      with each request's current status.
- [ ] The activity panel reflects the current Open and Matched counts.
- [ ] The Requests action opens `#/admin-requests`.
- [ ] Users and Blood Groups remain visible as display-only navigation items
      and do not open management screens.
- [ ] The shared dashboard language selector uses the saved preference.
- [ ] The page remains usable at 375 px and 1280 px.

## Done when

- [ ] every behavior line has been checked
