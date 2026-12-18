# Blood group view and change

Status: draft · Owner: project owner

A shared screen at `#/donor/blood-group`, `#/patient/blood-group`, and
`#/relative/blood-group`, following the "LARGE · ... VIZUALIZARE/SCHIMBARE
GRUPA DE SANGE" mockups in `docs/mockups/redpulse.excalidraw`.

## Goal

A signed-in donor, patient, or relative can view the demo account's blood
group and correct it when it was entered wrong.

## Out of scope

- Real medical verification of the blood group; the value is demo data.
- Sending a confirmation e-mail; the e-mail field on the change form is
  display-only.

## Behavior

- [ ] A new "Blood group" sidebar item appears for donor, patient, and
      relative and opens the role's blood-group route.
- [ ] The view mode shows the saved blood group prominently with a
      "View details" expansion that shows a short compatibility note.
- [ ] "Edit blood group" switches to the change form with a group select,
      the demo e-mail shown read-only, and Save and Reset actions.
- [ ] Save stores the selected group in the browser (localStorage) and
      returns to the view mode showing the new group.
- [ ] Reset restores the last saved value without saving changes.
- [ ] The saved group is used by the profile page; it persists across
      reloads in this browser only.
- [ ] The page remains usable at 375 px and 1280 px.

## Done when

- [ ] every behavior line has been checked
