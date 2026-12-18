# Admin users panel

Status: draft · Owner: project owner

This screen is available at `#/admin-users` from the admin sidebar
("Users") and follows the "Admin / UTILIZATORI (PANOU DE ACTIUNI)" mockup
in `docs/mockups/redpulse.excalidraw`. Vue Router renders the screen; the
account list is fixed demo data, masked like the mockup.

## Goal

An administrator can browse demo accounts, search and filter them, and try
the account actions (role change, suspend, delete with confirmation) from
the mockup's actions panel, all client-side.

## Out of scope

- Real account storage or server calls; nothing is persisted.
- "Suspend account" has no lasting effect beyond the current page state.
- Editing the four demo test accounts in `js/login.js` and `js/admin.js`.

## Behavior

- [ ] When I open Users from the admin sidebar, I see four demo accounts
      (U-201..U-204) with masked e-mails and their roles in a table.
- [ ] When I type a name or e-mail fragment in the search field, the table
      shows only the matching accounts, without a reload.
- [ ] When I choose a role in the filter, the table shows only the accounts
      with that role.
- [ ] When I click an account's actions entry, an actions panel opens for
      that account showing its ID, name, masked e-mail and account state.
- [ ] When I change the role in the panel's select, the table row updates
      to the new role (page state only).
- [ ] When I click "Suspend account", the account state in the panel
      becomes Suspended.
- [ ] When I click "Delete account", a confirmation line appears and the
      delete only happens after I confirm with the "Delete" button;
      "Cancel" keeps the account.
- [ ] The page remains usable at 375 px and 1280 px.
- [ ] The route requires an admin session, like `#/admin-requests`.

## Done when

- [ ] every behavior line has been checked
