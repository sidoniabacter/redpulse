# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

## Parts

TODO: one line per part: what it is responsible for.

- **Pages**: One HTML shell (index.html) holding only <div id="app"> and the
  main.js script tag; every screen is a Vue route (hash history, so no server
  rewrite rules are needed on GitHub Pages)
- **Styles**: css/ holds page styles (index.css for the public landing page,
  home.css for the signed-in home, login.css, admin-login.css,
  admin-home.css, and signup-recovery.css for the four sign-up/recovery
  screens); src/style.css defines the design tokens (@theme block) that css/
  references; src/main.js imports Tailwind and icons, and each view imports
  its own css/ file (imported styles are global, so navigating accumulates
  the stylesheets of visited views)
- **Vue app**: src/main.js is the single entry point; it mounts src/App.vue
  (a shell that renders <RouterView/>) with src/router.js, which maps hash
  routes to the page components in src/views/ — IndexView (the landing at
  #/), LoginView (#/login), HomeView (#/home), AdminView (#/admin-login),
  AdminHomeView (#/admin-home), SignupView (#/signup),
  SignupSuccessView (#/signup-success), RecoveryView (#/recovery) and
  RecoverySentView (#/recovery-sent) — each holding its page-specific copy.
  The layout follows the task-list reference project (main.js + router.js +
  App.vue shell, views/ for pages, components/ for reusable pieces)
- **Shared components**: src/components/ – PageLayout (the two-panel page
  shell) wraps WelcomePanel and BrandHeader; AuthForm and DemoAccount render
  the shared form and demo-note markup (they keep the element IDs that the
  js/ scripts query; the js/ scripts own the behavior)
- **Role dashboards**: DonorDashboardView, PatientDashboardView,
  RelativeDashboardView and the admin requests panel use shared
  `RequestCard`, `RequestForm`, `RequestTable`, `StatusBadge`, and
  `DashboardShell` components. Demo requests live in
  `src/lib/request-store.js` as reactive in-memory data.
- **Shared logic**: src/lib/app-config.js – role labels and the
  localStorage helpers every page uses; src/lib/demo-flow.js – the
  sessionStorage handoff from the sign-up/recovery forms to their success
  pages (display only; nothing is stored or sent); src/lib/language.js – the
  shared Romanian/English messages and saved language preference
- **Scripts**: js/ contains page behavior (login validation, admin login);
  js/login.js and js/admin.js are intentionally separate copies. Each exports
  an init function that the matching view calls in onMounted (the router can
  remount a view without a page reload, so binding must be repeatable)
- **Tests**: tests/ directory – Playwright browser tests
- **Build tooling**: Vite serves and builds the single-page app (one HTML
  input; vue-router runs as a project dependency)
- **Documentation**: docs/ directory – Project knowledge and specifications
- **Agent Skills**: .agents/skills/ directory – AI agent workspace skills

## How they connect

TODO: who calls whom, and through what (HTTP, a function call, a queue, a file).

- Vite serves index.html at the site root. The router shows IndexView there;
  its Donor, Patient, and Relative links open #/login with that role selected
  (as a hash query, read through the router) and the Admin link opens
  #/admin-login. Successful public demo login opens #/home.
- The login route links to #/signup ("Nu ai cont? Creează un cont") and,
  through the shared AuthForm, to #/recovery ("Ai uitat parola?"); each form
  navigates to its success route (#/signup-success, #/recovery-sent), which
  links back to #/login
- Each view imports its own stylesheet (css/<page>.css) and the router loads
  it with the view; the two login views additionally call the init functions
  from js/login.js / js/admin.js after mounting
- The landing page's language selector stores the choice in localStorage;
  every page uses the shared translations and sets its document language
- Vite processes Tailwind CSS and Bootstrap Icons for development and builds
- js/login.js handles client-side validation and navigation
- Playwright tests the pages served by Vite

## Data

TODO: where data lives and who is allowed to change it.

- All data is client-side only (demo credentials in login.js)
- No server, database, or persistent storage

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
