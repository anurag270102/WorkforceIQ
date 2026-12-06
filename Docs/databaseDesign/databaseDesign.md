# WorkforceIQ Database Design

## Purpose and status

This document describes the logical PostgreSQL model for the WorkforceIQ features represented in the [portal reference](../guides/workforceiq.html). The initial schema is implemented in [`init.sql`](../../backend/db/init.sql) and loaded by Docker Compose when a new PostgreSQL data volume is initialized. This initialization script is not a migration system; apply later schema changes as migrations.

The design normalizes organization, department, employee, skill, project, project-assignment, and status-history data. User-facing Requests and open-position requisition workflows are out of scope for this database model for now. Dashboard KPIs and project matches are derived from normalized records rather than stored as display strings.

The table definitions below come first, followed by the ER diagram. The separate [workforceiq.dbml](./workforceiq.dbml) file contains the logical model in DBML format for importing into dbdiagram.io; DBML is diagram input, not executable migration SQL.

## Design principles

- Every organization-owned record is scoped to an organization.
- Use UUID primary keys for persisted entities; keep human-readable project codes (such as `PRJ-12`) as separate unique identifiers.
- Store timestamps as `timestamptz` in UTC.
- Store percentages as numeric values from 0 through 100, not strings such as `"80%"`.
- Use foreign keys and database constraints for relationships and valid ranges.
- Represent active/inactive lifecycle state with `is_active` booleans; retain enums for multi-state workflows.
- Keep account permissions separate from an employee's job title.
- Store status changes as history rows when the UI needs an audit trail.
- Soft-delete operational records with `is_delete` and `deleted_at`; keep them synchronized with a database check. Do not soft-delete append-only audit history.
- Enforce tenant scope in backend use cases/repositories on every read and write. Consider PostgreSQL row-level security as an additional safeguard, not a replacement for authorization checks.
- Add `organization_id` to every tenant-owned table. It is required for organization-scoped rows and may be null only for explicitly platform-scoped records; this is the tenant key used by row-level security (RLS). Global tables such as `roles` and `skills` need separate policies.

## Proposed entities and tables

### Organizations

`organizations`

- `id` UUID primary key
- `name` required
- `industry` optional
- `is_active` boolean, default `true`
- `created_at`, `updated_at`
- `is_delete`, `deleted_at`

Organizations are the tenant boundary. Deactivated organizations should be denied normal organization access; the future platform-admin workflow can reactivate them. Avoid storing dashboard headcount or utilization as authoritative values; calculate them from employee and assignment records. If a separate target or estimate is needed, model it explicitly as a target rather than mixing it with actual headcount.

### Users and organization access

`users`

- `id` UUID primary key
- `organization_id` nullable foreign key to `organizations`; null is reserved for platform-only accounts
- `email` required and unique case-insensitively
- `display_name` required
- `password_hash` required; store a secure password hash, never the plaintext password
- `created_at`, `updated_at`
- `is_delete`, `deleted_at`

The backend verifies email/password credentials during login. Hash passwords with bcrypt; do not encrypt or store plaintext passwords.

An organization-scoped user belongs to one organization through `users.organization_id`. A null organization is reserved for platform-only accounts, such as a future super admin. This design does not support one user account belonging to multiple organizations; use a membership table instead if that requirement changes.

`refresh_tokens`

- `id` UUID primary key
- `organization_id` nullable foreign key matching the user's organization; null for platform-only users
- `user_id` foreign key to `users`
- `token_hash` unique hash of the issued refresh token; never store the raw token
- `created_at`, `expires_at`
- `last_used_at` optional
- `revoked_at` optional; set when the token is rotated, logged out, or invalidated

The refresh-token organization must match its user's organization. This lets RLS scope tenant user sessions directly.

The backend signs short-lived access tokens and returns them at registration/login. Clients send access tokens in the `Authorization: Bearer <token>` header. Persist refresh-token hashes so sessions can be rotated and revoked; deliver refresh tokens only to the refresh endpoint, preferably in a `Secure`, `HttpOnly`, `SameSite` cookie. Access tokens are not stored in this table.

`roles`

- `role_id` stable UUID identifying the logical role
- `version` positive integer, starting at 1 and incrementing for every role change
- `code`, such as `org_admin`, `dept_manager`, `employee`, or `platform_admin`
- `name` display name
- `scope` constrained to `organization` or `platform`
- `is_active` boolean, default `true`
- `description` optional
- `changed_by_user_id` optional foreign key to `users`
- `changed_at`
- Composite primary key on `(role_id, version)`

Each role edit inserts a new snapshot row with the same `role_id` and the next `version`; do not overwrite the previous row. The current role is the row with the highest version for that `role_id`. This keeps activation history in `roles` itself without a separate history table. Roles with `is_active = false` cannot be newly assigned, and existing assignments must not grant effective access while the latest role version is inactive. Keep `code` stable across versions and ensure it is unique across logical roles.

`user_roles`

- `id` UUID primary key
- `user_id` foreign key
- `role_id` foreign key to `roles`
- `role_version` version of the role captured when it was assigned
- `organization_id` nullable foreign key: required for organization-scoped roles and null for platform-scoped roles
- `granted_by_user_id` optional foreign key to `users`
- `created_at`
- `is_delete`, `deleted_at`

`user_roles` assigns a role version to a user, optionally within an organization. An organization-scoped role assignment must use the same `organization_id` as its user; a platform-scoped role assignment has a null `organization_id`. Composite foreign keys tie organization-scoped assignments to the user's organization and to the assigned role snapshot. Validate the role's scope against `organization_id` in a use case or database trigger. The backend owns credential verification and token issuance; never store plaintext passwords or refresh tokens.

The DBML includes a unique organization-scoped assignment index. In PostgreSQL migrations, also add a partial unique index on `(user_id, role_id)` where `organization_id IS NULL` so a platform role cannot be assigned twice; DBML is used for diagramming and does not express this partial-index condition.

### Departments

`departments`

- `id` UUID primary key
- `organization_id` foreign key
- `previous_department_id` nullable self-reference to the department record this version replaces
- `version` positive integer within the department version chain
- `is_current` boolean marking the current record in that chain
- `name` required
- `lead_employee_id` nullable foreign key to `employees`
- `is_active` boolean, default `true`
- `changed_by_user_id` nullable foreign key to `users`
- `reason` optional
- `changed_at`
- `created_at`, `updated_at`
- `is_delete`, `deleted_at`
- Case-insensitive department name uniqueness among current versions per organization

Store department revisions and activation history in `departments`; do not use a separate status-history table. Every department change, including changing `is_active`, appends a full new row linked through `previous_department_id`. Increment `version`, mark the previous row `is_current = false`, and mark the new row `is_current = true`. Record the actor, reason, and time on the new row. Lock the current department row or otherwise serialize changes so duplicate versions cannot be created. Enforce case-insensitive name uniqueness for current versions with a partial unique index in PostgreSQL migrations. Employees reference a specific department version through `department_id`; assignment migration behavior between versions is deferred to a later workflow decision.

### Employees and skills

`employees`

- `id` UUID primary key
- `organization_id` foreign key
- `user_id` nullable foreign key to `users` (employees do not need a login)
- `department_id` nullable foreign key to `departments`
- `name`, `work_email`, `job_title`
- `allocation_percent` numeric constrained to 0–100
- `is_active` boolean, default `true`
- `created_at`, `updated_at`
- `is_delete`, `deleted_at`
- Unique work email per organization (case-insensitive)

`skills`

- `id` UUID primary key
- `name` required and unique case-insensitively
- `created_at`

`employee_skills`

- `organization_id` foreign key
- `employee_id` foreign key
- `skill_id` foreign key
- `level` constrained to `beginner`, `intermediate`, `advanced`, or `expert`
- `created_at`, `updated_at`
- Composite primary key on `(employee_id, skill_id)`

Keep the employee's job title (for example, "Staff Frontend Engineer") distinct from the account permission role. Use `employee_skills` to represent the prototype's per-employee skill list.

### Projects and staffing

`projects`

- `id` UUID primary key
- `organization_id` foreign key
- `code` required and unique per organization
- `name` required
- `description` optional
- `status` constrained to `planned`, `active`, or `completed`
- `created_at`, `updated_at`
- `is_delete`, `deleted_at`

`project_required_skills`

- `organization_id` foreign key
- `project_id` foreign key
- `skill_id` foreign key
- Optional `minimum_level`
- Composite primary key on `(project_id, skill_id)`

`project_assignments`

- `id` UUID primary key
- `organization_id` foreign key
- `project_id` foreign key
- `employee_id` foreign key
- `allocation_percent` numeric constrained to 0–100
- `start_date`, `end_date` optional
- `created_at`, `updated_at`
- `is_delete`, `deleted_at`

Required skills and assignments are relational records, not comma-separated text. Calculate skill matches and available allocation from employee skills and assignments when needed; do not persist display text such as `"Ananya Verma (20% open)"` as the source of truth.

## ER diagram

```mermaid
erDiagram
    ORGANIZATIONS o|--o{ USERS : owns
    USERS ||--o{ USER_ROLES : receives
    USERS ||--o{ REFRESH_TOKENS : has
    ROLES ||--o{ USER_ROLES : assigned_as
    USERS o|--o{ ROLES : changes
    ORGANIZATIONS o|--o{ USER_ROLES : scopes
    USERS o|--o{ USER_ROLES : scopes
    ORGANIZATIONS ||--o{ DEPARTMENTS : contains
    DEPARTMENTS o|--o{ EMPLOYEES : groups
    EMPLOYEES o|--o{ DEPARTMENTS : leads
    ORGANIZATIONS ||--o{ EMPLOYEES : employs
    USERS o|--o{ EMPLOYEES : optionally_links
    USERS o|--o| EMPLOYEES : grants_access
    EMPLOYEES ||--o{ EMPLOYEE_SKILLS : has
    SKILLS ||--o{ EMPLOYEE_SKILLS : describes
    ORGANIZATIONS ||--o{ PROJECTS : owns
    PROJECTS ||--o{ PROJECT_REQUIRED_SKILLS : requires
    SKILLS ||--o{ PROJECT_REQUIRED_SKILLS : requested_for
    PROJECTS ||--o{ PROJECT_ASSIGNMENTS : staffed_by
    EMPLOYEES ||--o{ PROJECT_ASSIGNMENTS : assigned_to
    USERS o|--o{ DEPARTMENTS : changes
```

For the dbdiagram.io version, import or paste the contents of [workforceiq.dbml](./workforceiq.dbml).

Every tenant-owned table in the diagram should carry `organization_id`, including join/history tables where required for direct tenant filtering and constraint enforcement. Use composite foreign keys or equivalent validation to prevent linking records from different organizations.

## RLS and future platform administration

- `organization_id` is the tenant-scope column for RLS on organization-owned tables. It must be present and non-null on tenant-owned rows, including users, refresh tokens, role assignments, join tables, and version tables. Platform-only users, their refresh tokens, and platform role assignments may have a null organization.
- Set the active organization context in the database transaction only after the backend has verified that the signed-in user's `organization_id` matches the requested organization and that the user has the required role. Policies should compare each row's `organization_id` with that trusted context; do not trust a client-supplied organization ID by itself.
- Normal RLS reads should also exclude rows where `is_delete = true`; restore and platform-admin access should use explicit policies.
- `organizations` is the tenant root and uses its `id` rather than an `organization_id` column. `roles` and the shared `skills` catalog are global tables; define their access policies separately. Apply organization-scoped policies to `users`; allow null-organization users only through explicit platform-admin policies.
- RLS complements backend authorization. Use a database role that does not own protected tables or have `BYPASSRLS`, and add policies for read/write operations before enabling RLS in deployment.
- **Future requirement, not part of the initial implementation:** provide a platform-admin screen to list organizations and manage their lifecycle, including activating and deactivating them. Assign the global `platform_admin` role through `user_roles`; do not store it as a boolean on `users` or as an organization-scoped role. Grant it only through a controlled administrative process and log organization status changes.

## Soft-delete behavior

The operational tables identified above use both `is_delete` and `deleted_at`, as requested. Keep the pair consistent: active rows have `is_delete = false` and `deleted_at = NULL`; soft-deleted rows have `is_delete = true` and a deletion timestamp. Enforce this with a check constraint and update both columns in the same transaction. Normal reads should exclude soft-deleted rows by default; privileged restore/admin workflows may include them.

Superseded department rows and prior role-version rows are append-only audit data and should not be soft-deleted. Relationship/join rows may be physically removed when a relationship is removed unless a separate audit requirement is introduced.

## Dashboard values and derived data

- Employee count: count employees in the organization, optionally excluding inactive employees.
- Department headcount: count employees by department rather than maintaining a second mutable count.
- Average utilization: calculate from active employees' allocation values using an agreed business definition.
- Skill coverage: define the metric before implementation; derive it from required skills and employee skill records.
- Project match: compute from required skills, proficiency, and available assignment capacity.

The reference prototype contains static KPI values and pre-rendered project match strings. These are sample UI data, not database source-of-truth fields.

## Constraints and implementation notes

- Use organization-scoped uniqueness for department names, project codes, and employee work emails.
- Ensure that each department, employee, project, and note belongs to the same organization as its linked records.
- Use transactions when appending a department version, importing employees, or creating records with related skills.
- Decide the precise meaning of allocation (current total allocation versus per-project allocation) before implementing utilization calculations.
- Optional performance indexes are intentionally omitted until the required tables and queries are identified.
- Select migration tooling and the exact supported PostgreSQL major version during implementation; keep the version consistent across environments.
