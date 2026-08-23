import { Module } from '@nestjs/common';
import { ContributionService } from './contribution.service';
import { ContributionController } from './contribution.controller';
import { ContributionsController } from './contributions.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Field } from './entities/field.entity';
import { Form } from './entities/form.entity';
import { User } from '../users/entities/user.entity';
import { DatasetsModule } from '../datasets/datasets.module';
import { ContributionEntity } from './entities/contribution.entity';
import { ContributionRecord } from './entities/contribution-record.entity';
import { ReviewEntity } from './entities/review.entity';
import { ActivityModule } from '../activities/activity.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Field,
      Form,
      User,
      ContributionEntity,
      ContributionRecord,
      ReviewEntity,
    ]),
    DatasetsModule,
    ActivityModule,
  ],
  controllers: [ContributionController, ContributionsController],
  providers: [ContributionService],
  exports: [ContributionService],
})
export class ContributionModule {}
