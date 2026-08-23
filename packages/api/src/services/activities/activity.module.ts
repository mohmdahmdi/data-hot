import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activity } from './entities/activity.entity';
import { ActivityService } from './activity.service';
import { ActivityController } from './activity.controller';
import { User } from 'src/services/users/entities/user.entity';
import { Dataset } from 'src/services/datasets/entities/dataset.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Activity, User, Dataset])],
  controllers: [ActivityController],
  providers: [ActivityService],
  exports: [ActivityService],
})
export class ActivityModule {}
