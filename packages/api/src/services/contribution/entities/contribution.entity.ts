import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Dataset } from 'src/services/datasets/entities/dataset.entity';
import { User } from 'src/services/users/entities/user.entity';
import { ContributionStatus } from 'src/shared/enums/contribution/contribution.enum';
import { ContributionRecord } from './contribution-record.entity';
import { Version } from 'src/services/datasets/entities/version.entity';
import { Form } from './form.entity';

@Entity('contributions')
export class ContributionEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // ============ Relationships ============

  @ManyToOne(() => Dataset, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'dataset_id' })
  dataset: Dataset;

  @Column({ name: 'dataset_id' })
  datasetId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contributor_id' })
  contributor: User;

  @Column({ name: 'contributor_id' })
  contributorId: string;

  @ManyToOne(() => User, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'reviewer_id' })
  reviewer: User;

  @Column({ name: 'reviewer_id', nullable: true })
  reviewerId: string;

  @ManyToOne(() => Version, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'version_id' })
  version: Version;

  @Column({ name: 'version_id', nullable: true })
  versionId: string;

  @ManyToOne(() => Form, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'form_id' })
  form: Form;

  @Column({ name: 'form_id', nullable: true })
  formId: string;

  @Column({ name: 'source_channel', nullable: true })
  sourceChannel: string;

  @Column({ type: 'int', default: 0 })
  totalRecords: number;

  @Column({
    type: 'enum',
    enum: ContributionStatus,
    default: ContributionStatus.PENDING,
  })
  status: ContributionStatus;

  @Column({ type: 'text', nullable: true })
  reviewComment: string;

  @Column({ type: 'int', default: 0 })
  points: number;

  @Column({
    type: 'varchar',
    length: 20,
    default: 'form',
  })
  submittedVia: 'form' | 'csv' | 'api';

  @Column({ type: 'inet', nullable: true })
  ipAddress: string;

  @Column({ type: 'text', nullable: true })
  userAgent: string;

  @CreateDateColumn({ name: 'submitted_at' })
  submittedAt: Date;

  @Column({ name: 'reviewed_at', nullable: true })
  reviewedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => ContributionRecord, (record) => record.contribution, { cascade: true })
  records: ContributionRecord[];
}
