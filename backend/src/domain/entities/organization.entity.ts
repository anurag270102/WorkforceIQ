import { Check, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('organizations')
@Check(
  'chk_organizations_soft_delete_pair',
  'is_delete = (deleted_at IS NOT NULL)',
)
export class Organization {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('varchar', { length: 200 })
  name!: string;

  @Column('varchar', { length: 120, nullable: true })
  industry!: string | null;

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
