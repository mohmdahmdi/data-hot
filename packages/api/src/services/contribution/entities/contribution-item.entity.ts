import { Dataset } from 'src/services/datasets/entities/dataset.entity';
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('dataset_versions')
export class DatasetVersionEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Dataset)
  dataset: Dataset;

  @Column()
  versionNumber: number;

  @Column()
  recordCount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
