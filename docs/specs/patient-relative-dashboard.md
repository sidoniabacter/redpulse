# Patient and relative Home dashboards

Status: draft · Owner: project owner

The shared Home view is available at `#/patient` and `#/relative`. It uses
the role-specific dashboard shell and links to the matching requests route.

## Goal

A patient or relative can review the current request summary and activity,
then open that role's request-management page.

## Out of scope

- Real authentication or server-side access control.
- Server-side request storage, live donor matching, and real-time
  notifications.

## Behavior

- [ ] Opening `#/patient` or `#/relative` while signed in with the matching
      demo role shows the shared Home layout with role-specific heading and
      copy.
- [ ] The request summary shows the newest request created by that role, or
      the seeded request with id 1 when no role-created request exists.
- [ ] The summary and activity show the request's current status and show an
      urgency label only when the request is urgent.
- [ ] The primary action opens `#/patient/requests` for a patient and
      `#/relative/requests` for a relative.
- [ ] The shared dashboard navigation highlights the current route and
      supports the saved Romanian/English language preference.
- [ ] Signing out clears the current demo-auth session and returns to login.
- [ ] At 375 px, dashboard navigation uses the mobile layout; at 1280 px,
      the desktop navigation and dashboard layout are usable.

## Done when

- [ ] every behavior line has been checked
