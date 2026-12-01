# WorkforceIQ Technical Guide

## Purpose

This guide recommends the runtime, frameworks, and development conventions for the WorkforceIQ frontend and backend. These are recommendations for review, not installed dependencies or implemented project configuration.

## Recommended stack

| Area | Recommendation | Purpose |
| --- | --- | --- |
| Shared runtime | Node.js **24.x LTS** (latest available 24.x patch) | Use the same Node major version for frontend tooling and the backend. |
| Frontend | React + TypeScript + Vite | Build the browser application and its development/build workflow. |
| Frontend styling | Tailwind CSS | Recreate the reference design with project-managed styles rather than the prototype's CDN script. |
| Backend | Node.js + TypeScript + Express 5 | Provide the HTTP API and run application use cases. |
| Database | PostgreSQL | Relational storage for organizations, employees, departments, skills, projects, and requests. See the [database design](./database-design/database-design.md). |

Use the latest compatible stable package releases when implementation begins, and commit the package lockfile so installs are reproducible. Node.js 24 is listed as LTS by the [official Node.js release page](https://nodejs.org/en/about/previous-releases). Use a currently supported stable PostgreSQL release and keep its version consistent across development, testing, and production.

## Runtime and package conventions

- Use Node.js **24.x LTS** for both frontend tooling and the backend runtime.
- Record the Node.js major version in a root `.nvmrc`; use package `engines` constraints to document supported versions.
- Use npm and commit the generated lockfile. Do not mix package managers or lockfiles.
- Keep frontend and backend dependency manifests separate unless a workspace setup is approved during implementation.
- Keep secrets and machine-specific values out of source control; provide environment variable names and safe example values in a future `.env.example`.

## Frontend technical responsibilities

- **React** renders the user interface using the Atomic Design structure described in the [architecture guide](./architecture-proposal.md).
- **TypeScript** provides types for components, feature state, and API responses.
- **Vite** runs the local frontend development server and produces the production bundle.
- **Tailwind CSS** supplies styling through the frontend build pipeline. Avoid loading Tailwind from a CDN in the implemented application.
- Frontend services call backend HTTP endpoints; components should not directly access persistence or backend internals.
- Match the reference UI and flows in `workforceiq_staffing_skills_portal.html` as features are implemented.

## Backend technical responsibilities

- **Node.js 24.x LTS** runs the backend service.
- **TypeScript** provides types across use cases, HTTP interfaces, and infrastructure contracts.
- **Express 5** hosts the HTTP API. Routes/controllers and validation belong in `interface/`; application behavior belongs in `usecase/`.
- **PostgreSQL** is the recommended database for the portal's related organizational and staffing records. Infrastructure repositories implement the contracts consumed by use cases and isolate SQL/database details from business logic.
- **Authentication** is WorkforceIQ-managed: registration/login uses email and password; store only a password-specific hash (Argon2id recommended). Issue a short-lived signed access token and a refresh token. Send the access token as `Authorization: Bearer <token>`; rotate and revoke refresh tokens, store only their hashes, and preferably deliver them in a `Secure`, `HttpOnly`, `SameSite` cookie.
- Keep configuration in environment variables; validate required configuration when the service starts.
