# RedPulse

RedPulse is a front-end prototype for connecting blood donors with the
patients they want to support. It uses HTML, CSS, and JavaScript, with Vite
for development and builds.

[Open the published demo](https://sidoniabacter.github.io/redpulse/).

## Set up your project

### Requirements

- Node.js 20.19 or newer
- Corepack with Yarn 4.18.1
- A modern web browser
- Docker Desktop only for the optional Docker workflow

### Run locally

From the project directory, install dependencies and start Vite:

```sh
corepack yarn install
corepack yarn dev --host 127.0.0.1
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser to see
the public landing page. Use the Vite URL instead of opening an HTML file
directly with `file://`.

### Run browser tests

```sh
docker compose up -d
docker compose exec app yarn install
docker compose exec app yarn test
```

Playwright starts a dedicated Vite server on port 4174. See
[`docs/testing.md`](docs/testing.md) for the behaviors tested and manual
verification steps.

### Build and preview

```sh
corepack yarn build
corepack yarn preview
```

Open [http://localhost:5173/](http://localhost:5173/) to view the public
landing page in the production build from `dist/`. Stop another server using
port 5173 before starting the preview.

### Docker (optional)

```sh
docker compose up -d
docker compose exec app yarn install
docker compose exec app yarn dev --host
```

Open [http://localhost:5173/](http://localhost:5173/) to see the public
landing page. Run browser tests with `docker compose exec app yarn test`.
Stop the container with:

```sh
docker compose down
```

For detailed setup and troubleshooting instructions, see
[`docs/dev-environment.md`](docs/dev-environment.md).

## What is inside

| File or folder                   | Purpose                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------ |
| `index.html`                     | Single HTML shell; all pages are Vue views rendered by vue-router             |
| `css/`                           | Page-specific styles (imported by the views)                                   |
| `js/`                            | Page-specific JavaScript, including demo login behavior                        |
| `src/`                           | Vue app: main.js entry, router.js, views/, components/, lib/, style tokens     |
| `vite.config.js`                 | Vite, Tailwind CSS, and single-page build setup                                |
| `playwright.config.js`, `tests/` | Browser-test configuration and tests                                           |
| `package.json`                   | Dependencies and development, test, build, and preview scripts                 |
| `compose.yaml`, `.docker/`       | Optional containerized development setup                                       |
| `docs/`                          | Project state, rules, architecture, environment, testing, decisions, and specs |
| `AGENTS.md`                      | Project instructions and index to the documentation                            |
| `bin/check`                      | Project documentation checks and browser tests                                 |

## Rules of thumb

- Run the site through Vite; opening HTML files with `file://` will not
  process Tailwind CSS or load the Vite-managed assets correctly.
- The Vite root URL serves the public landing page. Successful public demo
  login opens `#/donor`, `#/patient`, or `#/relative`; admin login opens
  `#/admin-home`. Screens are hash routes handled by Vue Router.
- `#/home` remains a generic signed-in demo screen; role-specific sign-in
  opens the matching role dashboard instead.
- Demo credentials are checked in the browser, not on a server. The selected
  role is saved in localStorage and the demo-auth gate uses sessionStorage;
  neither is production authentication.
- Request changes persist in this browser's localStorage and are not shared
  between visitors or devices.
- Browser tests use port 4174; development and production preview use port
  5173 by default.
- Read the relevant guide in `docs/` before making changes, and use
  `bin/check` (or `bin\check.cmd` on Windows) to verify the project.
- Keep project guidance in its owning document: use
  [`docs/dev-environment.md`](docs/dev-environment.md) for setup details and
  [`docs/testing.md`](docs/testing.md) for test instructions.
