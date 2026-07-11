import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from 'src/services/users/entities/user.entity';
import { Dataset } from 'src/services/datasets/entities/dataset.entity';
import { ActivityType } from 'src/shared/enums/activities/activity.enum';
import { ActivityTextPart } from 'src/shared/types/activity';

@Entity('activities')
@Index(['createdAt'])
export class Activity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: ActivityType })
  type: ActivityType;

  @Column({ type: 'jsonb' })
  title: ActivityTextPart[];

  @Column({ nullable: true })
  datasetId: string;

  @Column({ nullable: true })
  userId: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Dataset, { nullable: true })
  @JoinColumn({ name: 'datasetId' })
  dataset: Dataset;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: User;
}
