# Role Management Dashboard

[![Live Demo](https://img.shields.io/badge/Live-Demo-black?logo=vercel)](https://role-management-dashboard.vercel.app/)
[![Vite](https://img.shields.io/badge/Vite-Frontend-purple?logo=vite)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)](https://www.typescriptlang.org/)

Frontend technical case solution for a **healthcare-focused role management panel**.

🔗 Live Demo: https://role-management-dashboard.vercel.app/

This project was developed with a scalable, maintainable and domain-oriented frontend architecture in mind, aligned with the case requirements.

---

## Quick Start

Recommended package manager: **pnpm**

### Install dependencies

```bash
pnpm install
```

### Start development server

```bash
pnpm dev
```

### Production build

```bash
pnpm build
pnpm preview
```

### Run tests

```bash
pnpm test
```

### Run lint

```bash
pnpm lint
```

---

## Docker

Build image:

```bash
docker build -t role-management-dashboard .
```

Run container:

```bash
docker run -p 5173:80 role-management-dashboard
```

## Project Overview

This application simulates a healthcare institution’s internal admin dashboard.

Supported roles:

- **Admin**
- **Doctor**
- **Patient**

Main features:

- list users
- add new user
- update user role
- delete user
- search by name
- role-based filtering
- pagination
- validation & meaningful errors
- protected routes
- mock authentication flow

The architecture is intentionally designed for future module expansion.

---

## Tech Stack

- React 18
- TypeScript
- Vite
- Redux Toolkit
- React Router DOM
- Tailwind CSS
- Headless UI
- React Hook Form
- Zod
- Vitest
- React Testing Library
- Husky
- GitHub Actions CI

---

## Architecture Approach

This project follows a **DDD-inspired feature-first architecture**.

The case explicitly expects the solution to be scalable and extensible. :contentReference[oaicite:1]{index=1}

For this reason, the codebase is organized by **business domains** rather than only technical layers.

### Folder Structure

```text
src/
├── app/
├── components/
├── features/
├── hooks/
├── pages/
├── routes/
├── lib/
├── styles/
└── tests/
```

### Feature Modules

```text
features/
├── users/
└── session/
```

Each domain owns its own:

- components
- state
- selectors
- services
- types
- schemas
- utils

This makes future expansion easier.

Example future modules:

- appointments
- permissions
- activity logs
- doctors

---

## State Management Decision

The case requires centralized global state management. :contentReference[oaicite:2]{index=2}

For this reason, **Redux Toolkit** was selected.

Reasons:

- predictable state updates
- scalable async flow
- clear selectors
- enterprise maintainability
- easy feature isolation

Current slices:

- `users`
- `session`

---

## Naming & Code Standards

This section is explicitly requested by the case. :contentReference[oaicite:3]{index=3}

### File Naming

- components → `kebab-case`
- hooks → `use-*`
- types → `*.types.ts`
- schemas → `*.schema.ts`
- slices → `*.slice.ts`
- selectors → `*.selectors.ts`

### Import Strategy

Absolute alias imports are preferred:

```ts
import { Button } from '@/components/ui/button'
```

This was chosen over deep relative imports for better readability.

### Commit Convention

Conventional commit style was used.

Examples:

```text
feat(auth): add login and register flow
test(users): add search and validation coverage
fix(ui): improve mobile responsive layout
```

---

## UI / Reusable Components

Reusable UI primitives are under:

```text
src/components/ui
```

Examples:

- Button
- Input
- Select
- Checkbox
- Dialog
- Alert
- Card
- Form

This prevents duplicated styles and keeps UI consistent.

---

## Validation & Forms

Forms are implemented using:

- React Hook Form
- Zod
- generic reusable form abstractions

This provides:

- type-safe validation
- scalable field configs
- accessibility support
- reusable form architecture

---

## Accessibility (A11y)

The case explicitly requires accessibility support. :contentReference[oaicite:4]{index=4}

Implemented:

- semantic labels
- aria attributes
- focus states
- dialog focus trap
- keyboard navigation
- accessible validation feedback
- empty state messages

---

## Testing

Bonus requirement implemented with:

- Vitest
- React Testing Library :contentReference[oaicite:5]{index=5}

Covered scenarios:

- form validation
- duplicate user validation
- search and filter behavior
- empty result state

---

## Mock API

A Promise-based fake API layer simulates backend behavior.

Includes:

- latency simulation
- pagination
- filtering
- mock authentication-ready flow

This was preferred instead of a real backend as requested by the case. :contentReference[oaicite:6]{index=6}

---

## Authentication Flow

A lightweight mock authentication system is included.

Features:

- login
- register
- protected routes
- logout

Session state is intentionally **not persisted**.

Refreshing the page resets auth state and redirects to login.

---

## Future Improvements

Planned improvements:

- real backend integration
- persistent auth
- advanced filters
- dashboard analytics widgets
- Docker support
- production deployment
