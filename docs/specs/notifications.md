# Notifications

Status: draft · Owner: project owner

A shared screen at `#/donor/notifications`, `#/patient/notifications`, and
`#/relative/notifications`, following the "LARGE · NOTIFICĂRI" mockup in
`docs/mockups/redpulse.excalidraw`.

## Goal

A signed-in role can review demo updates about requests and responses in one
place, filtered by read state.

## Out of scope

- Real notifications, push messages, or event wiring; the entries are
  illustrative demo content held in the component.
- An admin notifications route; the admin shell has no notifications item.

## Behavior

- [ ] The notifications sidebar item in each role's navigation opens that
      role's notifications route and is highlighted there.
- [ ] The page shows the "All" and "Unread" filters and a demo notification
      list with type, detail line, and time.
- [ ] "All" shows every demo notification; "Unread" shows only the unread
      ones; an empty unread list shows the empty state.
- [ ] Opening a notification marks it read in this page session, and it
      leaves the Unread filter.
- [ ] Read state is not persisted; a reload restores the demo data.
- [ ] The page remains usable at 375 px and 1280 px.

## Done when

- [ ] every behavior line has been checked
