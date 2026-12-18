# Blood group view and change

Status: draft · Owner: project owner

A screen at `#/donor/blood-group`, `#/patient/blood-group`, and
`#/relative/blood-group`, following the "LARGE · ... VIZUALIZARE/SCHIMBARE
GRUPA DE SANGE" mockups in `docs/mockups/redpulse.excalidraw`. All three
roles share one component with the mockup layout: the big group card and
the side edit card.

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

### Mockup layout (all roles, including donor)

- [ ] The page shows a "Blood group search" field; in change mode it
      filters the group options, and an unmatched search shows a
      "no group matches" note.
- [ ] The saved group is shown as huge letters inside a large light-pink
      rounded card labeled "Your blood group".
- [ ] A side card titled "Edit blood group" holds the "See details"
      expansion and the red "Edit blood group" button.
- [ ] After saving a group different from the one the page opened with,
      the side card offers "Reset blood group" with a "Reset" button that
      reverts to the original group.

## Done when

- [ ] every behavior line has been checked
