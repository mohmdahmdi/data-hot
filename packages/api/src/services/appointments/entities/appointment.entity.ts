import { Service } from './../../services/entities/service.entity';
import { Beautician } from './../../beauticians/entities/beautician.entity';
import { User } from 'src/services/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { Review } from 'src/services/reviews/entities/review.entity';
import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Entity('appointments')
export class Appointment {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => ID)
  @Column({ nullable: true })
  customer_id: string;

  @Field(() => User)
  @ManyToOne(() => User, (user) => user.appointmentsAsCustomer)
  @JoinColumn({ name: 'customer_id' })
  customer: User;

  @Field()
  @Column({ nullable: true })
  beautician_id: string;

  @Field(() => Beautician)
  @ManyToOne(() => Beautician, (beautician) => beautician.appointments)
  @JoinColumn({ name: 'beautician_id' })
  beautician: Beautician;

  @Field(() => ID)
  @Column({ nullable: true })
  service_id: string;

  @Field(() => Service)
  @ManyToOne(() => Service, (service) => service.appointments)
  @JoinColumn({ name: 'service_id' })
  service: Service;

  @Field(() => Date)
  @Column({ type: 'timestamp' })
  scheduled_at: Date;

  @Field(() => Date)
  @Column({ type: 'timestamp', nullable: true })
  completed_at: Date;

  @Field()
  @Column({ length: 20, default: 'pending' })
  status: string;

  @Field()
  @Column({ name: 'payment_status', length: 20, default: 'unpaid' })
  paymentStatus: string;

  @Field()
  @Column({ nullable: true })
  notes: string;

  @Field(() => Date)
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Field(() => Review)
  @OneToOne(() => Review, (review) => review.appointment)
  review: Review;
}
