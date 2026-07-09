// entities/contribution-record.entity.ts
import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ContributionEntity } from './contribution.entity';
import { User } from 'src/services/users/entities/user.entity';

@Entity('contribution_record')
export class ContributionRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ContributionEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contribution_id' })
  contribution: ContributionEntity;

  @Column({ name: 'contribution_id' })
  contributionId: string;

  @ManyToOne(() => User, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'reviewer_id' })
  reviewer: User;

  @Column({ name: 'reviewer_id', nullable: true })
  reviewerId: string;

  @Column({ type: 'jsonb' })
  recordData: any;

  @Column({ type: 'varchar', length: 64 })
  recordHash: string;

  @Column({
    type: 'enum',
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  })
  status: 'pending' | 'approved' | 'rejected';

  @Column({ type: 'text', array: true, default: '{}' })
  validationErrors: string[];

  @Column({ nullable: true })
  reviewedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
