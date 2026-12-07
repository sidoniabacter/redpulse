# Development environment

How to start the project. This is the page the agent must find when asked
"how do I start the project?".

Write commands exactly as they are typed. If a command differs on Windows,
give both versions.

---
## Requirements

TODO: what must be installed, with versions (for example Docker Desktop, Git).

- Web browser (Chrome, Firefox, Edge, Safari)
- Node.js 20.19+ and Corepack (for Vite, Yarn, and Playwright)
- Yarn 4.18.1 (provided through Corepack)
- Docker Desktop (for containerized development)
- Git (optional, for version control)

---
## Start

TODO: the commands that start the project
TODO: the address where it opens (for example http://localhost:5173).

### Local development:
```
corepack yarn install
corepack yarn dev --host 127.0.0.1
```
Open **http://localhost:5173/** in your browser to see the public landing
page. Vite processes Tailwind CSS and Bootstrap Icons; do not open the HTML
files through `file://`.

### Browser tests:
```sh
docker compose exec app yarn test
```
Playwright runs in the Docker container (Docker Desktop must be running and
the container up). It starts the Vite server inside the container
automatically, or reuses one already running on port 4174.

### Production preview:
```sh
corepack yarn build
corepack yarn preview
```
Open **http://localhost:5173/** in your browser to see the public landing
page. The preview serves the production build from `dist/`.
Stop the development server first if it is already using port 5173. Playwright
tests are separate; run `docker compose exec app yarn test` to execute them.

### Docker container:
```bash
docker compose up -d                                  # Start container
docker compose exec app yarn install                  # Install dependencies
docker compose exec app yarn dev --host              # Start Vite server
```
Open **http://localhost:5173/** in your browser to see the public landing
page. Run `docker compose exec app yarn test` to run Playwright tests in the
container.

---
## Stop

TODO: the commands that stop it

### Docker container:
```bash
docker compose down                                  # Stop and remove container
```

---
## Common problems

TODO: problems that actually happened, each with its fix.

### Vite:
- **Dependencies are missing**: Run `corepack yarn install` from the project root.
- **Tailwind CSS or icons are missing**: Use the Vite URL instead of opening the HTML through `file://`.
- **Port 5173 already in use**: Stop the other Vite process or run `docker compose down`.

### Docker container:
- **Port 5173 already in use**: Run `docker compose down` first, then restart.
- **bin/check fails at "browser tests"**: Docker Desktop is not running or the
  container is down. Start Docker Desktop, then `docker compose up -d`, and
  run bin/check again; the tests run in the container.
- **404 Not Found**: Ensure `index.html` and `login.html` are in the project
  root.
- **Yarn errors in container**: Run `docker compose exec app yarn install` to reinstall dependencies.
- **`EACCES: permission denied` during `yarn install`**: the `/app/node_modules`
  volume was created before the image pre-created it with the right owner.
  Fix the existing volume once:
  ```
  docker compose exec -u root app sh -c "chown 1000:1000 /app/node_modules"
  ```
  (In `cmd.exe` use double quotes; `-c` is required.) Or rebuild so fresh
  volumes are created with the right owner: `docker compose build`, then
  `docker compose down -v && docker compose up -d` to replace the old volume.
- **Docker Desktop not running**: Start Docker Desktop before running commands.
- **Permission errors on Windows**: Docker isolates the environment; no admin rights needed inside containers.
