import { Check, Column, Entity, PrimaryGeneratedColumn, Unique } from 'typeorm';
import {
  defaultProjectStatus,
  projectStatuses,
  type ProjectStatus,
} from '../type/entityTypes.js';

@Entity('projects')
@Unique('uq_projects_organization_id', ['organization_id', 'id'])
@Unique('uq_projects_organization_code', ['organization_id', 'code'])
@Check('chk_projects_soft_delete_pair', 'is_delete = (deleted_at IS NOT NULL)')
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid')
  organization_id!: string;

  @Column('varchar', { length: 40 })
  code!: string;

  @Column('varchar', { length: 200 })
  name!: string;

  @Column('text', { nullable: true })
  description!: string | null;

  @Column('enum', {
    enum: projectStatuses,
    enumName: 'project_status',
    default: defaultProjectStatus,
  })
  status!: ProjectStatus;

  @Column('timestamptz', { default: () => 'now()' })
  created_at!: Date;

  @Column('timestamptz', { default: () => 'now()' })
  updated_at!: Date;

  @Column('boolean', { default: false })
  is_delete!: boolean;

  @Column('timestamptz', { nullable: true })
  deleted_at!: Date | null;
}
