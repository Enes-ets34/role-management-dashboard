# Changelog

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
