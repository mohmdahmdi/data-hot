import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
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

  @Column('boolean', { default: false })
  isPublic: boolean;

  @Column({ type: 'int', default: 0 })
  submissionCount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // relations
  @ManyToOne(() => User, (user) => user.forms)
  owner: User;

  @OneToMany(() => Field, (field) => field.forms, { cascade: true })
  fields: Field[];

  @ManyToOne(() => Dataset, (dataset) => dataset.forms)
  dataset: Dataset;
}
