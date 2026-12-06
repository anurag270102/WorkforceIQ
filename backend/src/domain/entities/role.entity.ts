import { Check, Column, Entity, PrimaryColumn } from 'typeorm';
import { roleScopes, type RoleScope } from '../type/entityTypes.js';

@Entity('roles')
@Check('chk_roles_version_positive', 'version > 0')
export class Role {
  @PrimaryColumn('uuid')
  role_id!: string;

  @PrimaryColumn('integer')
  version!: number;

  @Column('varchar', { length: 50 })
  code!: string;

  @Column('varchar', { length: 100 })
  name!: string;

  @Column('enum', {
    enum: roleScopes,
    enumName: 'role_scope',
  })
  scope!: RoleScope;

  @Column('boolean', { default: true })
  is_active!: boolean;

  @Column('text', { nullable: true })
  description!: string | null;

  @Column('uuid', { nullable: true })
  changed_by_user_id!: string | null;

  @Column('timestamptz', { default: () => 'now()' })
  changed_at!: Date;
}
