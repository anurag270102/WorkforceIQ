import { Check, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('user_roles')
@Check(
  'chk_user_roles_soft_delete_pair',
  'is_delete = (deleted_at IS NOT NULL)',
)
@Check('chk_user_roles_role_version_positive', 'role_version > 0')
export class UserRole {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid')
  user_id!: string;

  @Column('uuid')
  role_id!: string;

  @Column('integer')
  role_version!: number;

  @Column('uuid', { nullable: true })
  organization_id!: string | null;

  @Column('uuid', { nullable: true })
  granted_by_user_id!: string | null;

  @Column('timestamptz', { default: () => 'now()' })
  created_at!: Date;

  @Column('boolean', { default: false })
  is_delete!: boolean;

  @Column('timestamptz', { nullable: true })
  deleted_at!: Date | null;
}
