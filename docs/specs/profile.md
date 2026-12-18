# Profile

Status: draft · Owner: project owner

A shared screen at `#/donor/profile`, `#/patient/profile`, and
`#/relative/profile`, following the "LARGE · Donator / PROFIL" and
"LARGE · Pacient/Apartinator / PROFIL" mockups in
`docs/mockups/redpulse.excalidraw`.

## Goal

A signed-in role can review and lightly edit its demo account data.

## Out of scope

- Real account management, password changes, or server updates; everything
  is client-side demo data.
- Changing the e-mail address.

## Behavior

- [ ] The "Profile" link in the role sidebar opens the role's profile route
      instead of the role home.
- [ ] The page shows the avatar initials, name, role, member-since line, and
      the fields full name, e-mail, blood group, role, and city.
- [ ] "Edit profile" turns name and city into editable fields with Save and
      Cancel; saving updates the demo account and the shown values.
- [ ] The blood group shown comes from the saved demo account, so a change
      made on the blood-group page is reflected here.
- [ ] "Change password" shows a demo-only note; nothing is sent or changed.
- [ ] The page remains usable at 375 px and 1280 px.

## Done when

- [ ] every behavior line has been checked
