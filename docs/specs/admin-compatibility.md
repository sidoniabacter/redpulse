# Admin compatibility matrix

Status: draft · Owner: project owner

This screen is available at `#/admin-compatibility` from the admin sidebar
("Blood Groups") and follows the "Admin / COMPATIBILITATE GRUPE DE SANGE
(MATRICE)" mockup in `docs/mockups/redpulse.excalidraw`, including the
second state where group A+ is selected.

## Goal

Staff see which blood groups can donate to which recipients in an 8x8
matrix, and can highlight one donor group's row and column.

## Out of scope

- Real medical data or server storage; the matrix is the standard
  donation-compatibility table, hard-coded client-side.
- Editing the compatibility table.

## Behavior

- [ ] When I open Blood Groups from the admin sidebar, I see the matrix
      with the caption "Donor (rows) / Recipient (columns)" and eight
      groups O-, O+, A-, A+, B-, B+, AB-, AB+ on both axes.
- [ ] The checkmark cells match the standard compatibility table (for
      example O- can donate to everyone; AB+ can only donate to AB+).
- [ ] A legend explains that a checkmark means "can donate to", rows are
      donors and columns are recipients.
- [ ] When I select a group (for example A+), its row and column are
      highlighted, a summary line names the selected group, and a side
      detail card opens with the group in large letters, "Can donate to",
      "Can receive from", and the note that final eligibility is confirmed
      at the donation center.
- [ ] The legend items are rendered as small chips below the matrix.
- [ ] When I select the same group again (or use the clear control), the
      highlight and summary disappear.
- [ ] The page remains usable at 375 px and 1280 px.
- [ ] The route requires an admin session, like `#/admin-requests`.

## Done when

- [ ] every behavior line has been checked
