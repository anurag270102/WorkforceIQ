import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('skills')
export class Skill {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('varchar', { length: 120 })
  name!: string;

  @Column('timestamptz', { default: () => 'now()' })
  created_at!: Date;
}
