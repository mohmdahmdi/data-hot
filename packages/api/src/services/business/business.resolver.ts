import { Resolver, Query, Args, ID, Mutation } from '@nestjs/graphql';
import { BusinessService } from './business.service';
import { CreateBusinessInput } from './dto/create-business.dto';
import { UpdateBusinessInput } from './dto/update-business.dto';
import { Business } from './entities/business.entity';

@Resolver(() => Business)
export class BusinessResolver {
  constructor(private businessService: BusinessService) {}

  @Query(() => [Business])
  businesses() {
    return this.businessService.findAll();
  }

  @Query(() => Business)
  business(@Args('id', { type: () => ID }) id: string) {
    return this.businessService.findOne(id);
  }

  @Query(() => [Business])
  async businessByAppointment(
    @Args('days', { type: () => Number, defaultValue: 30 }) days: number,
    @Args('limit', { type: () => Number, defaultValue: 10 }) limit: number,
  ) {
    return this.businessService.getTopBusinessesByAppointments(days, limit);
  }

  //-------Mutations-------//
  @Mutation(() => Business)
  createBusiness(@Args('input') input: CreateBusinessInput) {
    return this.businessService.create(input);
  }

  @Mutation(() => Business)
  updateBusiness(@Args('input') input: UpdateBusinessInput) {
    return this.businessService.update(input.id, input);
  }

  @Mutation(() => Business)
  removeBusiness(@Args('id', { type: () => ID }) id: string) {
    return this.businessService.remove(id);
  }
}
