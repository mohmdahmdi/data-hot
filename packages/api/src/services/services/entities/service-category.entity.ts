import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { Service } from './service.entity';
import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Entity('servicecategories')
export class ServiceCategory {
  @Field(() => ID)
  @PrimaryColumn('varchar', { length: 100 })
  id: string;

  @Field({ nullable: true })
  @Column({ length: 50, nullable: true })
  name: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  icon: string;

  @Field(() => [Service])
  @OneToMany(() => Service, (service) => service.category)
  services: Service[];
}
