# Profile

Status: draft · Owner: project owner

A shared screen at `#/donor/profile`, `#/patient/profile`,
`#/relative/profile`, and `#/admin/profile`, following the "LARGE · Donator
/ PROFIL" and "LARGE · Pacient/Apartinator / PROFIL" mockups in
`docs/mockups/redpulse.excalidraw` (the admin profile picture reuses the
same card with administrator data). One component serves all roles; the
donor and admin mockups show a "Role" row instead of the phone row.

## Goal

A signed-in role can review and lightly edit its demo account data.

## Out of scope

- Real account management, password changes, or server updates; everything
  is client-side demo data.
- Changing the e-mail address.

## Behavior

- [ ] The "Profile" link in the role sidebar opens the role's profile route
      instead of the role home.
- [ ] The page shows the avatar initials, name, role, member-since line,
      and the mockup fields for the role (see the layout sections below).
- [ ] "Edit profile" turns name and city into editable fields with Save and
      Cancel; saving updates the demo account and the shown values.
- [ ] The blood group shown comes from the saved demo account, so a change
      made on the blood-group page is reflected here.
- [ ] "Change password" shows a demo-only note; nothing is sent or changed.
- [ ] The page remains usable at 375 px and 1280 px.

### Donor layout (mockup picture)

- [ ] The donor sees no phone row; instead a "Role" row shows "Donor".
- [ ] The field order follows the donor mockup: full name, e-mail, blood
      group, role, city.

### Admin layout (profile picture)

- [ ] The admin opens the screen through the "Profile" link in the shell
      footer, at `#/admin/profile`; the route requires an admin session.
- [ ] The admin sees no phone row; instead a "Role" row shows
      "Administrator", and the demo e-mail is admin@redpulse.test.
- [ ] The field order follows the profile picture: full name, e-mail,
      blood group, city, role.

### Patient and relative layout (mockup picture)

- [ ] The field list follows the mockup order: full name, e-mail, phone
      number (demo-only "Not available"), city, blood group.
- [ ] A demo-data note ("The data is fictional · used only in this
      mockup.") sits above the actions.
- [ ] Edit mode shows the red "Save changes" button next to the outlined
      "Cancel changes" button; view mode shows "Edit profile" and
      "Change password".

## Done when

- [ ] every behavior line has been checked
