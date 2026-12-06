import { Check, Column, Entity, PrimaryGeneratedColumn, Unique } from 'typeorm';

@Entity('employees')
@Unique('uq_employees_organization_id', ['organization_id', 'id'])
@Unique('uq_employees_organization_user', ['organization_id', 'user_id'])
@Check(
  'chk_employees_allocation_percent',
  'allocation_percent >= 0 AND allocation_percent <= 100',
)
@Check('chk_employees_soft_delete_pair', 'is_delete = (deleted_at IS NOT NULL)')
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid')
  organization_id!: string;

  @Column('uuid', { nullable: true })
  user_id!: string | null;

  @Column('uuid', { nullable: true })
  department_id!: string | null;

  @Column('varchar', { length: 200 })
  name!: string;

  @Column('varchar', { length: 320 })
  work_email!: string;

  @Column('varchar', { length: 200 })
  job_title!: string;

  @Column('numeric', { precision: 5, scale: 2, default: 0 })
  allocation_percent!: number;

  @Column('boolean', { default: true })
  is_active!: boolean;

  @Column('timestamptz', { default: () => 'now()' })
  created_at!: Date;

  @Column('timestamptz', { default: () => 'now()' })
  updated_at!: Date;

  @Column('boolean', { default: false })
  is_delete!: boolean;

  @Column('timestamptz', { nullable: true })
  deleted_at!: Date | null;
}
