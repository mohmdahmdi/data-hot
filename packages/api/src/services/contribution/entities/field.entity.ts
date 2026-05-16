import { InputType } from 'src/shared/enums/contribution/contribution.enum';
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Form } from './form.entity';

@Entity('field')
export class Field {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'enum', enum: InputType, default: InputType.TEXT })
  input_type: InputType;

  @Column('boolean', { default: true })
  nullable?: boolean;

  // relations
  @ManyToMany(() => Form, (form) => form.fields)
  forms: Form[];
}
