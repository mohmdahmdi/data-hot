import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { User } from 'src/services/users/entities/user.entity';
import { Category } from './category.entity';
import { Version } from './version.entity';
import { ColumnEntity } from './column.entity';
import { Form } from 'src/services/contribution/entities/form.entity';
import { DatasetLicense } from 'src/shared/enums/datasets/licenses/licences.enum';

export enum DatasetStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
  UNDER_REVIEW = 'under_review',
}

export enum Visibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
  PROTECTED = 'protected',
  UNLISTED = 'unlisted',
}

@Entity('datasets')
export class Dataset {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'creator_id' })
  creatorId: string;

  @Column({ length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: DatasetLicense,
    default: DatasetLicense.CC_BY_4_0,
  })
  license: DatasetLicense;

  @Column({ type: 'enum', enum: DatasetStatus, default: DatasetStatus.DRAFT })
  status: DatasetStatus;

  @Column({ type: 'enum', enum: Visibility, default: Visibility.PUBLIC })
  visibility: Visibility;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0, nullable: true })
  averageRating: number;

  @Column({ type: 'int', default: 0 })
  totalRecords: number;

  @Column({ type: 'int', default: 0 })
  totalContributors: number;

  @Column({ type: 'int', default: 0 })
  totalDownloads: number;

  @Column({ type: 'int', default: 0 })
  totalViews: number;

  @Column({ type: 'simple-array', nullable: true })
  tags: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: true })
  publishedAt: Date;

  @Column({ nullable: true })
  archivedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  // Relationships
  @OneToMany(() => ColumnEntity, (column) => column.dataset)
  columns: ColumnEntity[];

  @ManyToOne(() => User)
  @JoinColumn({ name: 'creator_id' })
  creator: User;

  @Column({ type: 'simple-array', nullable: true })
  accessibleUserIds: string[];

  @ManyToMany(() => User, (user) => user.accessibleDatasets)
  @JoinTable({
    name: 'dataset_accessible_users',
    joinColumn: { name: 'dataset_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'user_id', referencedColumnName: 'id' },
  })
  accessibleUsers: User[];

  @ManyToOne(() => Category)
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @OneToMany(() => Version, (version) => version.dataset)
  versions: Version[];

  @OneToMany(() => Form, (form) => form.dataset)
  forms: Form[];
}
