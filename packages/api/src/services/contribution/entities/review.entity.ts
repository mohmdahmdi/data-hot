// entities/review.entity.ts
import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from 'src/services/users/entities/user.entity';
import { ContributionEntity } from './contribution.entity';
import { ReviewDecision, ReviewSeverity } from 'src/shared/enums/contribution/review.enum';

@Entity('review')
@Index(['contributionId', 'reviewerId'], { unique: true })
export class ReviewEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ContributionEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contribution_id' })
  contribution: ContributionEntity;

  @Column({ name: 'contribution_id' })
  contributionId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'reviewer_id' })
  reviewer: User;

  @Column({ name: 'reviewer_id' })
  reviewerId: string;

  @Column({
    type: 'enum',
    enum: ReviewDecision,
    default: ReviewDecision.APPROVED,
  })
  decision: ReviewDecision;

  @Column({ type: 'text', nullable: true })
  comment: string;

  @Column({ type: 'int', default: 0 })
  qualityScore: number;

  @Column({
    type: 'enum',
    enum: ReviewSeverity,
    nullable: true,
  })
  severity: ReviewSeverity;

  @Column({ type: 'jsonb', nullable: true })
  feedback: {
    dataQuality?: string;
    completeness?: string;
    accuracy?: string;
    relevance?: string;
    suggestions?: string[];
  };

  @Column({ type: 'jsonb', nullable: true })
  metrics: {
    completenessScore?: number;
    accuracyScore?: number;
    consistencyScore?: number;
    timelinessScore?: number;
  };

  @Column({ default: false })
  isFinal: boolean;

  @Column({ default: false })
  requiresAttention: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
