import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Appointment } from 'src/services/appointments/entities/appointment.entity';
import { User } from 'src/services/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@ObjectType()
@Entity('reviews')
export class Review {
  @Field(() => ID)
  @PrimaryGeneratedColumn('increment')
  id: string;

  @Field(() => Int)
  @Column({ type: 'int' })
  rating: number;

  @Field()
  @Column({ type: 'text', nullable: true })
  comment: string;

  @Field(() => Appointment)
  @ManyToOne(() => Appointment, { nullable: false })
  @JoinColumn({ name: 'appointment_id' })
  appointment: Appointment;

  @Field(() => User)
  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'customer_id' })
  customer: User;

  @Field(() => Date)
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
