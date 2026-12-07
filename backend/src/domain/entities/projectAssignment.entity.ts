import { Check, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('project_assignments')
@Check(
  'chk_project_assignments_allocation_percent',
  'allocation_percent >= 0 AND allocation_percent <= 100',
)
@Check(
  'chk_project_assignments_date_range',
  'end_date IS NULL OR start_date IS NULL OR end_date >= start_date',
)
@Check(
  'chk_project_assignments_soft_delete_pair',
  'is_delete = (deleted_at IS NOT NULL)',
)
export class ProjectAssignment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid')
  organization_id!: string;

  @Column('uuid')
  project_id!: string;

  @Column('uuid')
  employee_id!: string;

  @Column('numeric', { precision: 5, scale: 2 })
  allocation_percent!: number;

  @Column('date', { nullable: true })
  start_date!: string | null;

  @Column('date', { nullable: true })
  end_date!: string | null;

  @Column('timestamptz', { default: () => 'now()' })
  created_at!: Date;

  @Column('timestamptz', { default: () => 'now()' })
  updated_at!: Date;

  @Column('boolean', { default: false })
  is_delete!: boolean;

  @Column('timestamptz', { nullable: true })
  deleted_at!: Date | null;
}
