import { Column, Entity, PrimaryColumn } from 'typeorm';
import { skillLevels, type SkillLevel } from '@/domain/type/entityTypes.js';

@Entity('project_required_skills')
export class ProjectRequiredSkill {
  @PrimaryColumn('uuid')
  project_id!: string;

  @PrimaryColumn('uuid')
  skill_id!: string;

  @Column('uuid')
  organization_id!: string;

  @Column('enum', {
    enum: skillLevels,
    enumName: 'skill_level',
    nullable: true,
  })
  minimum_level!: SkillLevel | null;
}
