import { Resolver, Query, Args, ID } from '@nestjs/graphql';
import { Review } from './entities/review.entity';
import { ReviewService } from './reviews.service';

@Resolver(() => Review)
export class ReviewResolver {
  constructor(private reviewService: ReviewService) {}

  @Query(() => [Review])
  reviews() {
    return;
  }

  @Query(() => Review)
  review(@Args('id', { type: () => ID }) id: string) {
    return;
  }
}
