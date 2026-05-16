import { Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Field } from './field.entity';
import { User } from 'src/services/users/entities/user.entity';

@Entity('form')
export class Form {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description?: string;

  // relations
  @ManyToOne(() => User, (user) => user.forms)
  owner: User;

  @ManyToMany(() => Field, (field) => field.forms)
  @JoinTable()
  fields: Field[];
}
