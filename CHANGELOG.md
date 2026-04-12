# Changelog

## v0.12.0 - Vercel production & docs (2026-04-12)

- Added `vercel.json` with a catch-all rewrite so client-side routes (e.g. `/users`) resolve correctly on static hosting
- Documented the **live** deployment at [role-management-dashboard.vercel.app](https://role-management-dashboard.vercel.app) in the README with demo badges and an explicit demo link
- README front matter adds shield badges (live demo, Vite, TypeScript) plus a direct **Live Demo** link under the title for one-click access to production

## v0.11.0 - Dockerization & deployment readiness (2026-04-12)

- Added multi-stage Dockerfile for production-ready containerized builds
- Added `.dockerignore` to optimize image build context
- Prepared project for container-based local preview and deployment workflows
- Improved deployment readiness for final release and environment consistency

## v0.10.0 - Tests, CI & quality gates (2026-04-12)

- Vitest with jsdom, React Testing Library, jest-dom matchers, and user-event for realistic interaction tests
- Shared test setup with DOM cleanup after each run and a `matchMedia` stub for responsive hooks in jsdom
- User add-modal tests: empty submit shows validation, duplicate email surfaces the business error, valid submit calls the handler
- Users management view tests: name search narrows rows, role facet filters the list, empty search shows the no-results state
- `pnpm` scripts for `test`, `test:watch`, `test:ui`, and `typecheck` (`tsc -b --noEmit`)
- GitHub Actions CI runs lint, format check, typecheck, tests, then production build; failing tests block the pipeline
- Husky pre-commit keeps lint-staged; pre-push runs automated tests (and related checks) before the remote receives the push

## v0.9.0 - Role-based dashboard & user list access (2026-04-12)

- Summary screen depends on who is signed in: full directory stats for admins, a personal profile view for patients, and a lean view for doctors with patient totals and their own account details
- Patients no longer reach the user directory from the menu or by typing the URL; only admins and doctors can open that area
- Doctors can browse and search the list and open a person's details, but cannot add users, change roles, delete, use row selection, or run bulk removal
- User side panel shows the full picture for admins; for doctors it hides internal identifiers and the permission breakdown
- Permissions screen stays admin-only, aligned with navigation rules

## v0.8.0 - Toasts, badges, toolbar & auth polish (2026-04-12)

- Notifications use clearer colors and readable text, aligned with the rest of the app
- Badges use simple, reusable status names; colored badges keep correct borders instead of turning gray
- Filter chips and role or status badges are easier to tell apart at a glance
- Role names stay consistent in Turkish across the sidebar, lists, filters, and forms
- The main users toolbar row sits in its own card; detailed filters stay in a separate panel below
- Login and sign-up trim spaces from email and name before sending data

## v0.7.0 - List polish (2026-04-12)

- List table framed with a clear outer edge, row dividers on every line, and slightly roomier cells for a cleaner read
- Horizontal rules drawn at the cell level so separators stay visible with wide horizontal scrolling
- Selection checkboxes stay fixed on the left while the rest of the list scrolls sideways
- Choice menus open as floating layers so they no longer stretch the list or modal height
- Pagination page text stays on a single line on small screens
- Role labels in Turkish everywhere the list, filters, summaries, and editors show a role
- Age filters wait briefly after typing before refetching; allowed range is 0–120
- Text field corners slightly tightened to match the rest of the form controls

## v0.6.0 - Users list improvements (2026-04-12)

- Multi-select on the users list with bulk delete and clearer feedback for selected rows
- Per-view page size and loading limited to the list area so filters and search stay usable while data refreshes
- Role updates on small screens via the row menu when wide-layout controls are not shown
- Single shared Turkish gender labels across forms and read-only views
- Reference-only table code omitted from the app TypeScript build so releases stay green

## v0.5.0 - Routing, auth & forms (2026-04-11)

- Added shared route constants and navigation config for type-safe paths
- Updated auth layout to a brand gradient panel
- Simplified mock login and registration flows
- Added config-driven forms with Zod and React Hook Form
- Added reusable hooks for dashboard summary and user list fetching
- Replaced scattered role and field string literals with shared constants

## v0.4.0 - UI system & dashboard foundation (2026-04-11)

- Added reusable UI component system
- Implemented reusable data table, toolbar and pagination components
- Added application shell with sidebar navigation and route layout
- Added React Router structure with protected route skeleton
- Implemented users dashboard base screen and shared layout components
- Added accessibility improvements for form controls and table interactions
- Added responsive sidebar groundwork for future mobile support
- Improved form component API with label, error and hint support
- Established consistent dashboard design system and spacing rules

## v0.3.0 - Users domain foundation (2026-04-11)

- Added users domain types and mock data
- Implemented fake API service layer
- Added Redux Toolkit slice and selectors
- Added Zod-based validation schema
- Improved feature-first store structure

## v0.2.0 - App shell & layout (2026-04-11)

- App shell, Redux provider, placeholder store
- `pages` vs `features/users` split
- Dropped Vite demo UI; globals under `src/styles`
- Light theme, brand colors, Roboto
- Tailwind semantic colors, basic folder scaffold

## v0.1.0 - Project foundation (2026-04-11)

- Initialized project with Vite and TypeScript
- Configured Tailwind CSS
- Added ESLint and Prettier setup
- Added Husky hooks and lint-staged
- Added GitHub Actions CI workflow
- Created initial project folder structure
