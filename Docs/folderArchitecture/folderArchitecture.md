# WorkforceIQ Architecture Guide

## Purpose

This guide explains the responsibility of each frontend and backend folder. It is an architecture reference only; it does not create or implement the applications. See the [technical guide](../guides/technicalGuide.md) for the recommended stack and runtime versions. Use the [portal reference](../guides/workforceiq.html) as the frontend visual and functional reference.

## Repository layout guide

```text
WorkforceIQ/
├── frontend/
│   └── src/
│       ├── app/                 # App entry point, routing, and global providers
│       ├── assets/              # Images, icons, and fonts
│       ├── components/
│       │   ├── atoms/           # Buttons, inputs, labels, badges
│       │   ├── molecules/       # Search fields, form fields, compact controls
│       │   ├── organisms/       # Sidebar, headers, tables, dashboard sections
│       │   └── templates/       # Reusable page layouts
│       ├── features/            # Feature-specific UI and state
│       │   ├── dashboard/
│       │   ├── departments/
│       │   ├── employees/
│       │   ├── projects/
│       │   ├── requests/
│       │   ├── authentication/
│       │   └── platform-admin/  # Future: cross-organization administration
│       ├── pages/               # Route-level screens composed from features
│       ├── services/            # API client and backend communication
│       ├── hooks/               # Shared React hooks
│       ├── types/               # Shared frontend TypeScript types
│       └── styles/              # Global styles and design tokens
├── backend/
│   └── src/
│       ├── domain/
│       │   ├── entities/
│       │   ├── types/
│       │   ├── schemas/
│       │   └── errors/
│       ├── usecase/             # Business logic and application workflows
│       │   ├── [feature]/
│       │   └── platform-admin/  # Future: organization management
│       ├── interface/
│       │   ├── validation/
│       │   └── routes/
│       │       └── controllers/
│       ├── infrastructure/
│       │   ├── repository/
│       │   ├── config/
│       │   ├── middleware/
│       │   └── utils/
│       └── shared/              # Cross-cutting backend utilities
└── Docs/
    ├── README.md
    ├── guides/
    │   ├── technicalGuide.md
    │   ├── dependenciesGuide.md
    │   └── workforceiq.html
    ├── folderArchitecture/
    │   └── folderArchitecture.md
    └── databaseDesign/
        ├── databaseDesign.md
        └── workforceiq.dbml
```

The root contains separate `frontend/` and `backend/` applications plus `Docs/` for project guides. `frontend/` owns browser UI; `backend/` owns the HTTP API, application use cases, and persistence integrations.
See the [dependencies guide](../guides/dependenciesGuide.md) for frontend and backend packages, and the [database design](../databaseDesign/databaseDesign.md) for the proposed PostgreSQL data model.

## Frontend: Atomic Design

- **Atoms** are the smallest reusable UI elements and should not contain feature-specific business logic.
- **Molecules** combine atoms into focused controls, such as a labeled form field or search box.
- **Organisms** compose molecules and atoms into substantial UI sections, such as navigation, employee tables, and dashboard panels.
- **Templates** define reusable page layouts and content slots.
- **Pages** connect route-level content to feature behavior.
- **Features** own feature-specific components, state, and interactions. They can compose shared atomic components but should not duplicate them.
- **App** owns routing and application-wide setup; **services** contain API communication rather than UI rendering.

## Backend: Clean Architecture

- **Domain** contains the core data definitions used by the application, such as entities, domain types, schemas, and domain errors. Keep these definitions independent of frameworks, databases, and HTTP. Put application workflows and business logic in `usecase/`.
- **Usecase** contains all application business logic, organized by feature. Each use case performs an action such as listing employees, creating a department, or submitting a request. Use cases coordinate domain data and define the repository/service contracts they need; they should not depend on concrete database or web-framework implementations.
- **Interface** contains the HTTP-facing request handling. `validation/` validates incoming data, while `routes/` defines endpoints and their `controllers/`. Controllers map validated requests to use case inputs, invoke use cases, and map results to responses. They should not implement business logic.
- **Infrastructure** contains technical implementations and runtime concerns. `repository/` implements the data access contracts required by use cases; `config/` loads and exposes application configuration; `middleware/` contains framework-specific request middleware such as authentication, authorization, and error handling; `utils/` contains infrastructure-only technical helpers. Keep framework- and vendor-specific code here, and keep business logic in `usecase/`.
- **Shared** holds genuinely cross-cutting backend utilities and types that do not belong to a specific feature or layer. Keep it small to avoid turning it into a catch-all.
- Dependencies should point inward: interface and infrastructure may depend on use cases and domain; use cases may depend on domain; domain remains independent. Inject repository implementations from infrastructure into use cases through the declared contracts.

### Backend dependency flow

```text
HTTP request
  -> infrastructure middleware
  -> interface (route/controller and validation)
  -> usecase (business logic and application action)
  -> domain (entities, types, and schemas)
  -> usecase output
  -> interface (HTTP response mapping)

infrastructure repository implements contracts used by usecase
```

Keep repository contracts close to the use cases that need them, and put their database implementations in `infrastructure`. This keeps persistence details replaceable and prevents controllers from reaching directly into the database.