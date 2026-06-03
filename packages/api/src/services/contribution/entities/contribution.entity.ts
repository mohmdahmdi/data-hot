import { Dataset } from 'src/services/datasets/entities/dataset.entity';
import { User } from 'src/services/users/entities/user.entity';
import { ContributionStatus } from 'src/shared/enums/contribution/contribution.enum';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('contributions')
export class ContributionEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Dataset)
  dataset: Dataset;

  @ManyToOne(() => User)
  contributor: User;

  @Column({
    type: 'enum',
    enum: ContributionStatus,
    default: ContributionStatus.PENDING,
  })
  status: ContributionStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
