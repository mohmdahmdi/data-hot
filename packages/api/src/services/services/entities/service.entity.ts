import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Appointment } from './../../appointments/entities/appointment.entity';
import { Business } from './../../business/entities/business.entity';
import { ServiceCategory } from './service-category.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';

@ObjectType()
@Entity('services')
export class Service {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => ID)
  @Column({ nullable: true })
  business_id: string;

  @Field(() => Business)
  @ManyToOne(() => Business, (business) => business.services)
  @JoinColumn({ name: 'business_id' })
  business: Business;

  @Field(() => ID)
  @Column({ nullable: true })
  category_id: string;

  @Field()
  @ManyToOne(() => ServiceCategory, (category) => category.services)
  @JoinColumn({ name: 'category_id' })
  category: ServiceCategory;

  @Field()
  @Column({ length: 100 })
  title: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  description: string;

  @Field()
  @Column({ type: 'numeric', precision: 12, scale: 2 })
  price: number;

  @Field()
  @Column({ type: 'int' })
  duration_minutes: number;

  @Field({ nullable: true })
  @Column({ nullable: true })
  image: string;

  @Field()
  @Column({ length: 10, nullable: true })
  gender_target: string;

  @Field(() => Boolean)
  @Column({ default: true })
  is_active: boolean;

  @Field()
  @Column({ type: 'numeric', precision: 2, scale: 1, default: 0.0 })
  rating: number;

  @Field(() => [Appointment])
  @OneToMany(() => Appointment, (appointment) => appointment.service)
  appointments: Appointment[];
}
