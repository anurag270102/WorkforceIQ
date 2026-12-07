import { Check, Column, Entity, PrimaryGeneratedColumn, Unique } from 'typeorm';

@Entity('users')
@Unique('uq_users_organization_id', ['organization_id', 'id'])
@Check('chk_users_soft_delete_pair', 'is_delete = (deleted_at IS NOT NULL)')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid', { nullable: true })
  organization_id!: string | null;

  @Column('varchar', { length: 320 })
  email!: string;

  @Column('varchar', { length: 200 })
  display_name!: string;

  @Column('varchar', { length: 255 })
  password_hash!: string;

  @Column('timestamptz', { default: () => 'now()' })
  created_at!: Date;

  @Column('timestamptz', { default: () => 'now()' })
  updated_at!: Date;

  @Column('boolean', { default: false })
  is_delete!: boolean;

  @Column('timestamptz', { nullable: true })
  deleted_at!: Date | null;
}
