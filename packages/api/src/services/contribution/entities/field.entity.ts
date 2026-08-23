import { InputType } from 'src/shared/enums/contribution/contribution.enum';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Form } from './form.entity';
import { ColumnEntity } from 'src/services/datasets/entities/column.entity';

@Entity('field')
export class Field {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'enum', enum: InputType, default: InputType.TEXT })
  input_type: InputType;

  @Column('boolean', { default: false })
  nullable?: boolean;

  @Column({ type: 'text', array: true, nullable: true })
  options?: string[];

  @Column({ nullable: true })
  helpText?: string;

  // relations
  @ManyToOne(() => ColumnEntity, (column) => column.fields)
  column: ColumnEntity;

  @ManyToOne(() => Form, (form) => form.fields)
  @JoinColumn({ name: 'form_id' })
  forms: Form;
}
