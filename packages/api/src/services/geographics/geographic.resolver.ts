import { Args, Query, Resolver } from '@nestjs/graphql';
import { GeographicsService } from './geographics.service';
import { Location } from './entities/location.entity';

@Resolver()
export class GeographicResolver {
  constructor(private readonly service: GeographicsService) {}

  @Query(() => Location)
  async location(@Args('id') id: string): Promise<Location> {
    const location = await this.service.findOne(id);
    return { ...location };
  }

  @Query(() => [Location])
  async locations(): Promise<Location[]> {
    return this.service.findAll();
  }
}
