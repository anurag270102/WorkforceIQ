import { Check, Column, Entity, PrimaryGeneratedColumn, Unique } from 'typeorm';

@Entity('departments')
@Unique('uq_departments_organization_id', ['organization_id', 'id'])
@Check(
  'chk_departments_soft_delete_pair',
  'is_delete = (deleted_at IS NOT NULL)',
)
@Check('chk_departments_version_positive', 'version > 0')
export class Department {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid')
  organization_id!: string;

  @Column('uuid', { nullable: true })
  previous_department_id!: string | null;

  @Column('integer', { default: 1 })
  version!: number;

  @Column('boolean', { default: true })
  is_current!: boolean;

  @Column('varchar', { length: 160 })
  name!: string;

  @Column('uuid', { nullable: true })
  lead_employee_id!: string | null;

  @Column('boolean', { default: true })
  is_active!: boolean;

  @Column('uuid', { nullable: true })
  changed_by_user_id!: string | null;

  @Column('text', { nullable: true })
  reason!: string | null;

  @Column('timestamptz', { default: () => 'now()' })
  changed_at!: Date;

  @Column('timestamptz', { default: () => 'now()' })
  created_at!: Date;

  @Column('timestamptz', { default: () => 'now()' })
  updated_at!: Date;

  @Column('boolean', { default: false })
  is_delete!: boolean;

  @Column('timestamptz', { nullable: true })
  deleted_at!: Date | null;
}
