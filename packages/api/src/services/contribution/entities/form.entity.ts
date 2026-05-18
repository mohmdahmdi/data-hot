import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Field } from './field.entity';
import { User } from 'src/services/users/entities/user.entity';
import { Dataset } from 'src/services/datasets/entities/dataset.entity';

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

  @OneToMany(() => Field, (field) => field.forms)
  fields: Field[];

  @ManyToOne(() => Dataset, (dataset) => dataset.forms)
  dataset: Dataset;
}
