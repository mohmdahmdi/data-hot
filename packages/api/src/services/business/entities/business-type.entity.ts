import { Entity, Column, OneToMany, PrimaryColumn } from 'typeorm';
import { Business } from './business.entity';
import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Entity('business_types')
export class BusinessType {
  @Field(() => ID)
  @PrimaryColumn({ type: 'varchar', length: 100 })
  id: string;

  @Field()
  @Column({ length: 50 })
  name: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  description: string;

  @OneToMany(() => Business, (business) => business.businessType)
  businesses: Business[];
}
