# Testing

How to check that something works. Read this before saying that it does.

## The quick check

```
bin/check          macOS, Linux, Git Bash
bin\check.cmd      Windows (cmd or PowerShell)
```

Out of the box, bin/check verifies the agent configuration: AGENTS.md is
complete and stays short, every document in docs/ has its line in AGENTS.md
and every line points to a file that exists, CLAUDE.md and
.github/copilot-instructions.md point to AGENTS.md instead of copying it.

The landing-page and login browser tests run in the Docker container with
`docker compose exec app yarn test` and are included in `bin/check`, so one
command still answers "is it green?" (Docker Desktop must be running).

## Rules

- "Done" is said only after bin/check is green and the behaviour was tried by hand.
- A failing test is reported, not removed or rewritten to pass.

## Project tests

The app must be served by Vite so Tailwind CSS and Bootstrap Icons are
processed. To check the login prototype manually:

1. Start the Vite development server with `yarn dev --host`.
2. Open `http://localhost:5173/` in a browser and confirm the public landing
   page appears with Donor, Patient, Relative, and Admin sign-in choices.
3. Choose each public role and confirm the login page opens with that role
   selected. Confirm Admin sign-in opens the admin login route.
4. Confirm **Login** stays disabled while either field is empty and enables
   when both fields contain text.
5. Enter a malformed e-mail address and a password, submit, and confirm an
   e-mail validation message appears next to the e-mail field.
6. Enter a valid-formatted but incorrect e-mail or password, submit, and
   confirm a general error appears without leaving the page.
7. Sign in with `donor@redpulse.test` (or the demo accounts
   `pacient@redpulse.test` / `apartinator@redpulse.test`) and
   `GiveLife2026`; confirm the selected role's dashboard opens.
8. After an error appears, edit either field and confirm the error clears.
9. Confirm the demo credentials are hidden initially, **Show demo account**
   reveals them, and **Hide demo account** hides them again.
10. Enter a password and toggle **Show password** / **Hide password**; confirm
   the value stays unchanged and its visibility toggles.
11. On the donor dashboard, filter by blood group and distance, expand a
   request, and reveal the additional demo center.
12. On patient and relative Home, confirm the active-request and donor
   response summaries appear, then open Requests to edit or close it.
13. Confirm donor login opens Home, its overview uses demo data, and Requests
   opens the matched-requests mockup screen.
14. At 375 px, confirm the dashboard side navigation is replaced with the
   bottom navigation and the page has no horizontal overflow. At 1280 px,
   confirm the desktop sidebar and multi-panel layouts are visible.

The credentials are public demo values checked in client-side JavaScript, not
real authentication.

Run `docker compose exec app yarn test` (Yarn in the container, per the
course rule: never npm on the host) to test Tailwind and Bootstrap Icons
loading, login validation, credential handling, field-error clearing,
demo-account disclosure, password visibility, navigation, and browser/page
errors. Playwright starts a dedicated Vite server on port 4174 inside the
container, or reuses one already running on that port. The tests use the
system chromium installed in the image (CHROMIUM_EXECUTABLE_PATH in
compose.yaml); the Chromium that Playwright downloads does not run on
Alpine.
The suite verifies that `/` serves the public landing page, role links prefill
the public login form, and successful demo login opens the selected role's
dashboard. It also checks the responsive dashboard interactions, default
Romanian selection, language persistence and translations across routes,
localized form validation, and the landing header at a 320 px viewport.

The credentials are public demo values checked in client-side JavaScript, not
real authentication. The tests do not represent production authentication.
