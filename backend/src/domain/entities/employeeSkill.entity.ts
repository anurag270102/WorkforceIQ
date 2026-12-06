import { Column, Entity, PrimaryColumn } from 'typeorm';
import { skillLevels, type SkillLevel } from '@/domain/type/entityTypes.js';

@Entity('employee_skills')
export class EmployeeSkill {
  @PrimaryColumn('uuid')
  employee_id!: string;

  @PrimaryColumn('uuid')
  skill_id!: string;

  @Column('uuid')
  organization_id!: string;

  @Column('enum', {
    enum: skillLevels,
    enumName: 'skill_level',
  })
  level!: SkillLevel;

  @Column('timestamptz', { default: () => 'now()' })
  created_at!: Date;

  @Column('timestamptz', { default: () => 'now()' })
  updated_at!: Date;
}
