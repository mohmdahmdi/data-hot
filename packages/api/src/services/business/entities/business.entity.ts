import { Beautician } from './../../beauticians/entities/beautician.entity';
import { Service } from './../../services/entities/service.entity';
import { User } from 'src/services/users/entities/user.entity';
import { BusinessType } from './business-type.entity';
import { Location } from 'src/services/geographics/entities/location.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Availability } from './availabilty.entity';
import { Field, Float, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Entity('businesses')
export class Business {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => ID)
  @Column({ nullable: false })
  owner_id: string;

  @Field(() => User, { nullable: true })
  @ManyToOne(() => User, (user) => user.ownedBusinesses)
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  @Field({ nullable: true })
  @Column({ length: 100, nullable: true })
  name: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  description: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  logo: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  cover_image: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  phone: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  email: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  website: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  instagram: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  whatsapp: string;

  @Field(() => Float)
  @Column({ type: 'numeric', precision: 2, scale: 1, default: 0.0 })
  rating: number;

  @Field(() => Boolean, { nullable: true })
  @Column({ default: false })
  is_verified: boolean;

  @Field(() => Boolean, { nullable: true })
  @Column({ default: true })
  is_active: boolean;

  @Field({ nullable: true })
  @Column({ nullable: true })
  available_from: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  available_to: string;

  @Field(() => Date)
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Field(() => ID)
  @Column({ nullable: true })
  location_id: string;

  @Field(() => Location, { nullable: true })
  @ManyToOne(() => Location, (location) => location.businesses)
  @JoinColumn({ name: 'location_id' })
  location: Location;

  @Field(() => BusinessType, { nullable: true })
  @ManyToOne(() => BusinessType, (type) => type.businesses)
  @JoinColumn({ name: 'business_type_id' })
  businessType: BusinessType;

  @Field(() => Availability, { nullable: true })
  @ManyToOne(() => Availability, (availability) => availability.businesses)
  @JoinColumn({ name: 'availability_id' })
  availability: Availability;

  @Field(() => Service)
  @OneToMany(() => Service, (service) => service.business)
  services: Service[];

  @Field(() => [Beautician])
  @OneToMany(() => Beautician, (beautician) => beautician.business)
  beauticians: Beautician[];
}
