# Donor donation centers

Status: draft · Owner: project owner

A donor screen at `#/donor/centers`, following the
"LARGE · DONATOR / CENTRE ȘI HARTĂ" mockup in
`docs/mockups/redpulse.excalidraw`.

## Goal

A donor can search the demo donation centers by city or postal code and
check each center's schedule before travelling.

## Out of scope

- A live map or geolocation; the "Use my location" action is a demo stub
  and the centers are fixed demo data.
- Real schedules or center APIs.

## Behavior

- [ ] The Centers item in the donor navigation opens `#/donor/centers` and
      is highlighted there.
- [ ] The page shows a search field for city or postal code, a "Use my
      location" action, and the location privacy note.
- [ ] Below the search, the page shows a two-column layout matching the
      mockup: a light map placeholder labeled "Map with approximate
      locations" with demo pin dots on the left, and the center cards with
      the yellow staff note on the right.
- [ ] The center list shows the two demo centers with their distance and
      schedule; "See details" expands an extra detail line per center.
- [ ] Typing in the search field filters the list live; a search with no
      matches shows the empty state.
- [ ] "Use my location" fills the search with the demo city; it does not
      request browser geolocation.
- [ ] The page remains usable at 375 px and 1280 px.

## Done when

- [ ] every behavior line has been checked
