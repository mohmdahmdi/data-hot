import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { Appointment } from '../appointments/entities/appointment.entity';
import { ReviewService } from './reviews.service';
import { ReviewController } from './reviews.controller';
import { ReviewResolver } from './reviews.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Review, Appointment])],
  controllers: [ReviewController],
  providers: [ReviewService, ReviewResolver],
  exports: [ReviewService],
})
export class ReviewsModule {}
