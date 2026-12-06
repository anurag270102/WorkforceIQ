-- WorkforceIQ initial PostgreSQL schema. This file runs when the Docker volume
-- is first created; later schema changes should be applied as migrations.

CREATE TYPE role_scope AS ENUM ('organization', 'platform');
CREATE TYPE skill_level AS ENUM ('beginner', 'intermediate', 'advanced', 'expert');
CREATE TYPE project_status AS ENUM ('planned', 'active', 'completed');

CREATE TABLE organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(200) NOT NULL,
  industry varchar(120),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  is_delete boolean NOT NULL DEFAULT false,
  deleted_at timestamptz,
  CONSTRAINT chk_organizations_soft_delete_pair CHECK (is_delete = (deleted_at IS NOT NULL))
);

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id),
  email varchar(320) NOT NULL,
  display_name varchar(200) NOT NULL,
  password_hash varchar(255) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  is_delete boolean NOT NULL DEFAULT false,
  deleted_at timestamptz,
  CONSTRAINT uq_users_organization_id UNIQUE (organization_id, id),
  CONSTRAINT chk_users_soft_delete_pair CHECK (is_delete = (deleted_at IS NOT NULL))
);
CREATE UNIQUE INDEX uq_users_email_lower ON users (lower(email));

CREATE TABLE refresh_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid,
  user_id uuid NOT NULL REFERENCES users(id),
  token_hash varchar(255) NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  last_used_at timestamptz,
  revoked_at timestamptz,
  CONSTRAINT fk_refresh_tokens_organization_user
    FOREIGN KEY (organization_id, user_id) REFERENCES users (organization_id, id)
);

CREATE TABLE roles (
  role_id uuid NOT NULL,
  version integer NOT NULL,
  code varchar(50) NOT NULL,
  name varchar(100) NOT NULL,
  scope role_scope NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  description text,
  changed_by_user_id uuid REFERENCES users(id),
  changed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (role_id, version),
  CONSTRAINT chk_roles_version_positive CHECK (version > 0)
);
CREATE UNIQUE INDEX uq_roles_code_role_id ON roles (code, role_id);

CREATE TABLE user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  role_id uuid NOT NULL,
  role_version integer NOT NULL,
  organization_id uuid REFERENCES organizations(id),
  granted_by_user_id uuid REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  is_delete boolean NOT NULL DEFAULT false,
  deleted_at timestamptz,
  CONSTRAINT fk_user_roles_role_version
    FOREIGN KEY (role_id, role_version) REFERENCES roles (role_id, version),
  CONSTRAINT fk_user_roles_organization_user
    FOREIGN KEY (organization_id, user_id) REFERENCES users (organization_id, id),
  CONSTRAINT chk_user_roles_soft_delete_pair CHECK (is_delete = (deleted_at IS NOT NULL)),
  CONSTRAINT chk_user_roles_role_version_positive CHECK (role_version > 0)
);
CREATE UNIQUE INDEX uq_user_roles_organization_user_role
  ON user_roles (organization_id, user_id, role_id);
CREATE UNIQUE INDEX uq_user_roles_platform_user_role
  ON user_roles (user_id, role_id) WHERE organization_id IS NULL;

CREATE TABLE departments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id),
  previous_department_id uuid,
  version integer NOT NULL DEFAULT 1,
  is_current boolean NOT NULL DEFAULT true,
  name varchar(160) NOT NULL,
  lead_employee_id uuid,
  is_active boolean NOT NULL DEFAULT true,
  changed_by_user_id uuid,
  reason text,
  changed_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  is_delete boolean NOT NULL DEFAULT false,
  deleted_at timestamptz,
  CONSTRAINT uq_departments_organization_id UNIQUE (organization_id, id),
  CONSTRAINT fk_departments_previous_version
    FOREIGN KEY (organization_id, previous_department_id) REFERENCES departments (organization_id, id),
  CONSTRAINT chk_departments_soft_delete_pair CHECK (is_delete = (deleted_at IS NOT NULL)),
  CONSTRAINT chk_departments_version_positive CHECK (version > 0)
);
CREATE UNIQUE INDEX uq_departments_current_name
  ON departments (organization_id, lower(name)) WHERE is_current;

CREATE TABLE employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id),
  user_id uuid,
  department_id uuid,
  name varchar(200) NOT NULL,
  work_email varchar(320) NOT NULL,
  job_title varchar(200) NOT NULL,
  allocation_percent numeric(5,2) NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  is_delete boolean NOT NULL DEFAULT false,
  deleted_at timestamptz,
  CONSTRAINT uq_employees_organization_id UNIQUE (organization_id, id),
  CONSTRAINT uq_employees_organization_user UNIQUE (organization_id, user_id),
  CONSTRAINT fk_employees_organization_user
    FOREIGN KEY (organization_id, user_id) REFERENCES users (organization_id, id),
  CONSTRAINT fk_employees_organization_department
    FOREIGN KEY (organization_id, department_id) REFERENCES departments (organization_id, id),
  CONSTRAINT chk_employees_allocation_percent CHECK (allocation_percent >= 0 AND allocation_percent <= 100),
  CONSTRAINT chk_employees_soft_delete_pair CHECK (is_delete = (deleted_at IS NOT NULL))
);
CREATE UNIQUE INDEX uq_employees_organization_work_email
  ON employees (organization_id, lower(work_email));

ALTER TABLE departments
  ADD CONSTRAINT fk_departments_organization_lead_employee
    FOREIGN KEY (organization_id, lead_employee_id) REFERENCES employees (organization_id, id),
  ADD CONSTRAINT fk_departments_organization_changed_by_user
    FOREIGN KEY (organization_id, changed_by_user_id) REFERENCES users (organization_id, id);

CREATE TABLE skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(120) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX uq_skills_name_lower ON skills (lower(name));

CREATE TABLE employee_skills (
  organization_id uuid NOT NULL REFERENCES organizations(id),
  employee_id uuid NOT NULL,
  skill_id uuid NOT NULL REFERENCES skills(id),
  level skill_level NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (employee_id, skill_id),
  CONSTRAINT fk_employee_skills_organization_employee
    FOREIGN KEY (organization_id, employee_id) REFERENCES employees (organization_id, id)
);

CREATE TABLE projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id),
  code varchar(40) NOT NULL,
  name varchar(200) NOT NULL,
  description text,
  status project_status NOT NULL DEFAULT 'planned',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  is_delete boolean NOT NULL DEFAULT false,
  deleted_at timestamptz,
  CONSTRAINT uq_projects_organization_id UNIQUE (organization_id, id),
  CONSTRAINT uq_projects_organization_code UNIQUE (organization_id, code),
  CONSTRAINT chk_projects_soft_delete_pair CHECK (is_delete = (deleted_at IS NOT NULL))
);

CREATE TABLE project_required_skills (
  organization_id uuid NOT NULL REFERENCES organizations(id),
  project_id uuid NOT NULL,
  skill_id uuid NOT NULL REFERENCES skills(id),
  minimum_level skill_level,
  PRIMARY KEY (project_id, skill_id),
  CONSTRAINT fk_project_required_skills_organization_project
    FOREIGN KEY (organization_id, project_id) REFERENCES projects (organization_id, id)
);

CREATE TABLE project_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id),
  project_id uuid NOT NULL,
  employee_id uuid NOT NULL,
  allocation_percent numeric(5,2) NOT NULL,
  start_date date,
  end_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  is_delete boolean NOT NULL DEFAULT false,
  deleted_at timestamptz,
  CONSTRAINT fk_project_assignments_organization_project
    FOREIGN KEY (organization_id, project_id) REFERENCES projects (organization_id, id),
  CONSTRAINT fk_project_assignments_organization_employee
    FOREIGN KEY (organization_id, employee_id) REFERENCES employees (organization_id, id),
  CONSTRAINT chk_project_assignments_allocation_percent
    CHECK (allocation_percent >= 0 AND allocation_percent <= 100),
  CONSTRAINT chk_project_assignments_date_range
    CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date),
  CONSTRAINT chk_project_assignments_soft_delete_pair CHECK (is_delete = (deleted_at IS NOT NULL))
);
