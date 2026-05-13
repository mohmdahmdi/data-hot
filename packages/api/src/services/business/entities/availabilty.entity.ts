import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Business } from './business.entity';
import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Entity('availabilities')
export class Availability {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 20 })
  saturday: string;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 20 })
  sunday: string;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 20 })
  monday: string;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 20 })
  tuesday: string;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 20 })
  wednesday: string;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 20 })
  thursday: string;

  @Field({ nullable: true })
  @Column({ type: 'varchar', length: 20 })
  friday: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  description: string;

  @OneToMany(() => Business, (business) => business.availability)
  businesses: Business[];
}
