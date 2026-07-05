// src/entities/user/user.entity.ts
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
  ManyToMany,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { IsEmail } from 'class-validator';
import { Dataset } from 'src/services/datasets/entities/dataset.entity';
import { UserRole, UserStatus } from 'src/shared/enums/users/users.enum';
import { Form } from 'src/services/contribution/entities/form.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @IsEmail()
  email: string;

  @Column({ unique: true })
  username: string;

  @Column()
  @Exclude()
  hashedPassword: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
  role: UserRole;

  @Column({ type: 'enum', enum: UserStatus, default: UserStatus.ACTIVE })
  status: UserStatus;

  @Column({ default: false })
  emailVerified: boolean;

  @Column({ default: false })
  twoFactorEnabled: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: true })
  lastLoginAt: Date;

  @Column({ nullable: true, default: 1, type: 'int' })
  dailyLoginStreak: number;

  @DeleteDateColumn()
  deletedAt: Date;

  // Relationships
  @OneToMany(() => Dataset, (dataset) => dataset.creator)
  datasets: Dataset[];

  @ManyToMany(() => Dataset, (dataset) => dataset.accessibleUsers, { nullable: true })
  accessibleDatasets: Dataset[] | null;

  @OneToMany(() => Form, (form) => form.owner)
  forms: Form[];

  // @OneToMany(() => SubmittedRecord, (record) => record.contributor)
  // contributions: SubmittedRecord[];

  // @OneToOne(() => Wallet, (wallet) => wallet.user)
  // wallet: Wallet;
}
