import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  RelationId,
} from 'typeorm';
import { Dataset } from './dataset.entity';
import { DataType } from 'src/shared/enums/datasets/datasets.enum';
import { Field } from 'src/services/contribution/entities/field.entity';

@Entity('columns')
export class ColumnEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @RelationId((column: ColumnEntity) => column.dataset)
  datasetId: string;

  @Column({ nullable: true })
  description: string;

  @Column('boolean', { default: false })
  nullable: boolean;

  @Column({ type: 'enum', enum: DataType, default: DataType.STRING })
  data_type: DataType;

  @OneToMany(() => Field, (field) => field.column)
  fields: Field[];

  @ManyToOne(() => Dataset, (dataset) => dataset.columns)
  @JoinColumn({ name: 'dataset_id' })
  dataset: Dataset;
}
