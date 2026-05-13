import { Appointment } from './../../appointments/entities/appointment.entity';
import { Business } from './../../business/entities/business.entity';
import { Beautician } from './../../beauticians/entities/beautician.entity';
import { UserRole } from './UserRole.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Entity('users')
export class User {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ length: 100 })
  full_name: string;

  @Field({ nullable: true })
  @Column({ unique: true, nullable: true })
  email: string;

  @Field({ nullable: true })
  @Column({ length: 20, nullable: true })
  phone: string;

  @Field({ nullable: true })
  @Column({ name: 'password_hash', nullable: false })
  passwordHash: string;

  @Field({ nullable: true })
  @Column({ length: 10, nullable: true })
  gender: string;

  @Field({ nullable: true })
  @Column({ type: 'date', nullable: true })
  birth_date: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  profile_picture: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  bio: string;

  @Field(() => Date)
  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @OneToMany(() => Beautician, (beautician) => beautician.user)
  beauticians: Beautician[];

  @Field(() => [Business], { nullable: 'itemsAndList' })
  @OneToMany(() => Business, (business) => business.owner)
  ownedBusinesses: Business[];

  @OneToMany(() => Appointment, (appointment) => appointment.customer)
  appointmentsAsCustomer: Appointment[];

  @Field(() => [UserRole], { nullable: 'itemsAndList' })
  @ManyToMany(() => UserRole)
  @JoinTable({
    name: 'user_roles',
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' },
  })
  roles: UserRole[];
}
