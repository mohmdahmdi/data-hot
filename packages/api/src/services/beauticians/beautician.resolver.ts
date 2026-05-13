import { Args, ID, Query, Resolver } from '@nestjs/graphql';
import { Beautician } from './entities/beautician.entity';
import { BeauticiansService } from './beauticians.service';

@Resolver(() => Beautician)
export class BeauticianResolver {
  constructor(private beauticianService: BeauticiansService) {}

  @Query(() => [Beautician])
  beauticians() {
    return this.beauticianService.findAll();
  }

  @Query(() => Beautician)
  beautician(@Args('id', { type: () => ID }) id: string) {
    return this.beauticianService.findOne(id);
  }
}
