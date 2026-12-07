# WorkforceIQ Technical Guide

## Purpose

This guide documents the runtime, frameworks, and development conventions for the WorkforceIQ frontend and backend. The React/Vite frontend foundation, backend starter, and Docker-based PostgreSQL development setup are implemented.

## Recommended stack

| Area | Recommendation | Purpose |
| --- | --- | --- |
| Shared runtime | Node.js **24.x LTS** | Use the same Node major version for frontend tooling and the backend. |
| Frontend | React + TypeScript + Vite | Build the browser application and its development/build workflow. |
| Frontend styling | Tailwind CSS | Recreate the reference design with project-managed styles rather than the prototype's CDN script. |
| Backend | Node.js + TypeScript + Express 5 | Provide the HTTP API and run application use cases. |
| Database | PostgreSQL | Relational storage for organizations, employees, departments, skills, projects, and requests. See the [database design](../databaseDesign/databaseDesign.md). |

The backend package manifest and lockfile pin its dependencies for reproducible installs. Node.js 24 is listed as LTS by the [official Node.js release page](https://nodejs.org/en/about/previous-releases). Docker Compose currently uses PostgreSQL 17; keep the version consistent across development, testing, and production.

## Runtime and package conventions

- Use Node.js **24.x LTS** for both frontend tooling and the backend runtime.
- The backend package `engines` field requires Node.js 24.
- Use npm and commit the generated lockfile. Do not mix package managers or lockfiles.
- Keep frontend and backend dependency manifests separate unless a workspace setup is approved during implementation.
- Keep secrets and machine-specific values out of source control. Copy `docker/.env.example` to `docker/.env` for Compose or `backend/.env.example` to `backend/.env` for local backend development.

## Frontend technical responsibilities

- **React** renders the user interface using the Atomic Design structure described in the [architecture guide](../folderArchitecture/folderArchitecture.md).
- **TypeScript** provides types for components, feature state, and API responses.
- **Vite** runs the local frontend development server and produces the production bundle.
- **Tailwind CSS** supplies styling through the frontend build pipeline. Avoid loading Tailwind from a CDN in the implemented application.
- Frontend services call backend HTTP endpoints; components should not directly access persistence or backend internals.
- Match the reference UI and flows in the [portal reference](./workforceiq.html) as features are implemented.

## Backend technical responsibilities

- **Node.js 24.x LTS** runs the backend service.
- **TypeScript** provides types across use cases, HTTP interfaces, and infrastructure contracts.
- Backend imports use the `@/` alias for paths under `backend/src`; the build rewrites aliases for Node.js.
- **Express 5** hosts the HTTP API. Routes/controllers and validation belong in `interface/`; application behavior belongs in `usecase/`.
- **PostgreSQL** is the recommended database for the portal's related organizational and staffing records. Infrastructure repositories implement the contracts consumed by use cases and isolate SQL/database details from business logic.
- The initial PostgreSQL schema is in [`init.sql`](../../backend/db/init.sql), and [`docker-compose.yml`](../../backend/docker/docker-compose.yml) runs PostgreSQL with the API for local development.
- **Authentication** is WorkforceIQ-managed: registration/login uses email and password; hash passwords with bcrypt and never store plaintext passwords. Issue a short-lived signed access token and a refresh token. Send the access token as `Authorization: Bearer <token>`; rotate and revoke refresh tokens, store only their hashes, and preferably deliver them in a `Secure`, `HttpOnly`, `SameSite` cookie.
- Keep configuration in environment variables; validate required configuration when the service starts.

## Linting, formatting, and Git hooks

- Use ESLint with its recommended JavaScript and TypeScript rules. Treat unused variables, explicit `any`, loose equality, and missing control-flow braces as errors.
- In the frontend, enable the recommended React Hooks rules and React Refresh checks. Allow `console.warn` and `console.error`; avoid `console.log` in committed code.
- Use Prettier for formatting, with single quotes, semicolons, 2-space indentation, trailing commas, a 100-character print width, and LF line endings. Keep formatting rules out of ESLint.
- Use the root-level Husky pre-commit hook with `lint-staged`. Run ESLint autofix and Prettier on staged frontend files so unrelated files are not changed; the hook also builds the backend.
- Before pushing, run the frontend lint, format check, and production build, plus the backend type-check and production build.
