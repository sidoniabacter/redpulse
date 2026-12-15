# Patient and relative request management

Status: draft · Owner: project owner

This shared page is available at `#/patient/requests` and
`#/relative/requests`. Both routes use the same request list and forms, with
the signed-in role determining who created a new request.

## Goal

A patient or relative can create, edit, and close blood requests in the
browser-only prototype.

## Out of scope

- Sending requests to a server, sharing data between browsers or devices, or
  validating medical eligibility.
- Real donor responses or notifications.

## Behavior

- [ ] Opening either role's requests route while signed in with that role
      shows every request except Closed requests, ordered by latest activity
      first.
- [ ] Each request card shows its status and request details and provides
      Edit and Close actions for that request.
- [ ] Selecting Edit opens a prefilled dialog; saving valid changes updates
      that request, refreshes its activity order, and recalculates urgency
      from its units (2 or more units is urgent).
- [ ] Selecting Close changes the request status to Closed and removes it
      from patient/relative and donor lists while keeping it in the admin
      history.
- [ ] Selecting Create request opens a dialog with patient name, blood
      group, hospital, and units fields. Required fields and valid unit
      bounds are enforced by the browser.
- [ ] Submitting a valid new request adds an Open request to the shared
      list, marks its creator role, and clears the form. It appears in the
      patient/relative and admin lists; it appears in the donor list when it
      matches the current filters.
- [ ] The form shows the estimated volume as units multiplied by 450 ml;
      requests with 2 or more units are marked urgent.
- [ ] Request changes persist in this browser's localStorage after reload.
      They are not shared with other browsers or devices.
- [ ] The response panel can reveal and hide its illustrative donor-response
      details.
- [ ] The page remains usable at 375 px and 1280 px, with mobile navigation
      on the narrow layout.

## Done when

- [ ] every behavior line has been checked
