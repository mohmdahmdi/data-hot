import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  RelationId,
} from 'typeorm';
import { Dataset } from './dataset.entity';
import { User } from 'src/services/users/entities/user.entity';

@Entity('dataset_versions')
export class Version {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @RelationId((version: Version) => version.dataset)
  datasetId: string;

  @Column()
  versionNumber: string;

  @Column({ type: 'text', nullable: true })
  changelog: string;

  @Column({ nullable: true })
  fileUrl: string;

  @Column({ type: 'bigint', nullable: true })
  fileSize: number;

  @Column({ default: 0 })
  totalRecords: number;

  @Column({ type: 'jsonb', nullable: true })
  schema: { name: string; type: string }[];

  @Column({ default: false })
  isCurrent: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Dataset)
  @JoinColumn({ name: 'dataset_id' })
  dataset: Dataset;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'created_by' })
  creator: User;
}
