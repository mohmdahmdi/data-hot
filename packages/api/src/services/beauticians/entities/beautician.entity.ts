import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import { Appointment } from './../../appointments/entities/appointment.entity';
import { Business } from './../../business/entities/business.entity';
import { User } from 'src/services/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';

@ObjectType()
@Entity('beauticians')
export class Beautician {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => ID)
  @Column({ nullable: true })
  user_id: string;

  @Field(() => User)
  @ManyToOne(() => User, (user) => user.beauticians)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Field({ nullable: true })
  @Column({ nullable: true })
  business_id: string;

  @Field(() => Business, { nullable: true })
  @ManyToOne(() => Business, (business) => business.beauticians)
  @JoinColumn({ name: 'business_id' })
  business: Business;

  @Field({ nullable: true })
  @Column({ nullable: true })
  bio: string;

  @Field(() => Int, { nullable: true })
  @Column({ type: 'int', nullable: true })
  experience_years: number;

  @Field(() => [String], { nullable: 'items' })
  @Column('text', { array: true, nullable: true })
  specialties: string[];

  @Field(() => Boolean)
  @Column({ default: false })
  is_freelancer: boolean;

  @Field(() => Float)
  @Column({ type: 'numeric', precision: 2, scale: 1, default: 0.0 })
  rating: number;

  @Field(() => [Appointment])
  @OneToMany(() => Appointment, (appointment) => appointment.beautician)
  appointments: Appointment[];
}
