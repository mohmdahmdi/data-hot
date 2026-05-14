// src/entities/user/user.entity.ts
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { IsEmail } from 'class-validator';
import { Dataset } from 'src/services/datasets/entities/dataset.entity';
// import { UserProfile } from './user-profile.entity';
// import { UserSession } from './user-session.entity';
// import { Dataset } from '../dataset/dataset.entity';
// import { SubmittedRecord } from '../contribution/submitted-record.entity';
// import { Wallet } from '../commerce/wallet.entity';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

export enum UserStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  BANNED = 'banned',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @Index()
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

  @DeleteDateColumn()
  deletedAt: Date;

  // Relationships
  @OneToMany(() => Dataset, (dataset) => dataset.creator)
  datasets: Dataset[];

  // @OneToMany(() => SubmittedRecord, (record) => record.contributor)
  // contributions: SubmittedRecord[];

  // @OneToOne(() => Wallet, (wallet) => wallet.user)
  // wallet: Wallet;
}
