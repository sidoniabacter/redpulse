# Donor Home dashboard

Status: draft · Owner: project owner

The donor Home view is available at `#/donor` and uses the shared dashboard
shell.

## Goal

A signed-in donor can see an overview of open requests and continue to the
matched-request and nearby-center page.

## Out of scope

- Live center search, directions, or map data.
- Real donor matching, notifications, or server-backed request data.

## Behavior

- [ ] Opening `#/donor` without a donor demo session redirects to `#/login`;
      a donor session shows the donor Home dashboard.
- [ ] The open-request count reflects the current shared request list and
      updates when requests change in this browser.
- [ ] The primary request actions open `#/donor/requests`.
- [ ] The nearby-center card shows the illustrative nearest-center details
      and links to the donor requests/centers page.
- [ ] The shared dashboard shell provides the saved language selector and
      signing out clears the current demo-auth session.
- [ ] The page remains usable at 375 px and 1280 px.

## Done when

- [ ] every behavior line has been checked
