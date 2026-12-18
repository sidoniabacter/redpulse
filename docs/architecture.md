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
  AdminHomeView (#/admin-home), AdminRequestsView (#/admin-requests),
  AdminUsersView (#/admin-users),
  AdminCompatibilityView (#/admin-compatibility),
  NotificationsView (#/admin/notifications, plus role /notifications),
  SignupView (#/signup),
  SignupSuccessView (#/signup-success), RecoveryView (#/recovery),
  RecoverySentView (#/recovery-sent), DonorHomeView (#/donor),
  DonorDashboardView (#/donor/requests),
  DonorRequestDetailsView (#/donor/requests/:id),
  DonorCentersView (#/donor/centers),
  PatientRelativeHomeView (#/patient and #/relative),
  PatientDashboardView (#/patient/requests),
  PatientRequestCreateView (#/patient/requests/new and
  #/relative/requests/new), NotificationsView, BloodGroupView, and
  ProfileView at the matching /notifications, /blood-group, and /profile
  routes for each role. Patient and relative routes
  share the same home overview and request-panel design.
  The layout follows the task-list reference project (main.js + router.js +
  App.vue shell, views/ for pages, components/ for reusable pieces)
- **Shared components**: src/components/ – PageLayout (the two-panel page
  shell) wraps WelcomePanel and BrandHeader; AuthForm and DemoAccount render
  the authentication UI; AppDashboardShell renders responsive mockup
  navigation; RequestCard, RequestForm, RequestTable and StatusBadge render
  reusable request UI
- **Role dashboards**: DonorDashboardView, PatientDashboardView,
  RelativeDashboardView, AdminHomeView, and AdminRequestsView use the
  responsive `AppDashboardShell`; AdminRequestsView also uses `RequestTable`
  and `StatusBadge`. Demo requests live in
  `src/lib/request-store.js` as reactive in-memory data.
- **Shared logic**: src/lib/app-config.js – role labels and local/session
  storage helpers; src/lib/blood-compatibility.js – shared ABO/Rh matrix and
  `0`/`O` normalization; src/lib/request-store.js – reactive demo requests
  persisted in localStorage; src/lib/notification-store.js – role-scoped
  notifications persisted in localStorage; src/lib/donor-eligibility.js –
  advisory INTS/WHO eligibility self-check and cooldown calculation;
  src/lib/centers-data.js – structured donation center directory;
  src/lib/demo-account.js – per-role demo profiles saved in localStorage;
  src/lib/demo-flow.js – the sessionStorage handoff from the sign-up/recovery
  forms to their success pages; src/lib/language.js – the shared
  Romanian/English messages and saved language preference
- **Scripts**: the routed Vue login views own login validation and role
  navigation; `js/` retains the earlier standalone demo scripts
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
  #/admin-login. Successful public demo login opens the matching role route
  (#/donor, #/patient, or #/relative); successful admin demo login opens
  #/admin-home.
- The login route links to #/signup ("Nu ai cont? Creează un cont") and,
  through the shared AuthForm, to #/recovery ("Ai uitat parola?"); each form
  navigates to its success route (#/signup-success, #/recovery-sent), which
  links back to #/login
- Donor sign-in opens the donor overview at #/donor; its Requests navigation
  opens the mockup-matched request screen at #/donor/requests
- Patient and relative sign-in open role-specific overviews at #/patient and
  #/relative. Their shared request panel is at the corresponding /requests
  route.
- Admin sign-in opens the mockup-based Home dashboard at #/admin-home;
  Requests opens the demo moderation panel at #/admin-requests (closing a
  request asks for confirmation), Users opens #/admin-users (demo account
  list with an actions panel), and Blood Groups opens #/admin-compatibility
  (donor/recipient matrix). The admin dashboard language selector uses the
  shared saved preference.
- Each view imports its stylesheet; dashboard views share the responsive
  mockup shell and CSS
- The landing page's language selector stores the choice in localStorage;
  every page uses the shared translations and sets its document language
- Vite processes Tailwind CSS and Bootstrap Icons for development and builds
- Playwright tests the pages served by Vite

## Data

TODO: where data lives and who is allowed to change it.

- All data is client-side only (demo credentials and reactive request data)
- No server, database, or persistent storage
- Dashboard route checks use sessionStorage for prototype gating only; they
  are not production authentication

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
