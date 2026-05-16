import { IsOptional } from 'class-validator';
import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Field } from './field.entity';

@Entity('form')
export class Form {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  @IsOptional()
  description: string;

  // relations
  @ManyToMany(() => Field, (field) => field.forms)
  @JoinTable()
  fields: Field[];
}
