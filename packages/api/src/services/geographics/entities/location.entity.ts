import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Business } from './../../business/entities/business.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@ObjectType()
@Entity('locations')
export class Location {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ length: 50 })
  country: string;

  @Field()
  @Column({ length: 50 })
  city: string;

  @Field({ nullable: true })
  @Column({ length: 50, nullable: true })
  district: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  address: string;

  @Field({ nullable: true })
  @Column({ type: 'numeric', precision: 9, scale: 6, nullable: true })
  latitude: number;

  @Field({ nullable: true })
  @Column({ type: 'numeric', precision: 9, scale: 6, nullable: true })
  longitude: number;

  @Column({
    type: 'geography',
    nullable: true,
    spatialFeatureType: 'Point',
    srid: 4326,
  })
  geom: string;

  @Field(() => [Business], { nullable: true })
  @OneToMany(() => Business, (business) => business.location)
  businesses: Business[];
}
