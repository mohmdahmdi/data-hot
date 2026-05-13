import { Resolver, Query, Args, ID } from '@nestjs/graphql';
import { Service } from './entities/service.entity';
import { ServicesService } from './services.service';

@Resolver(() => Service)
export class ServicesResolver {
  constructor(private serviceService: ServicesService) {}

  @Query(() => [Service])
  services() {
    return this.serviceService.findAll();
  }

  @Query(() => Service)
  service(@Args('id', { type: () => ID }) id: string) {
    return this.serviceService.findOne(id);
  }
}
