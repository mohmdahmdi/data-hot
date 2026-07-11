import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activity } from './entities/activity.entity';
import { ActivityService } from './activity.service';
import { ActivityController } from './activity.controller';
import { UsersModule } from 'src/services/users/users.module';
import { DatasetsModule } from 'src/services/datasets/datasets.module';

@Module({
  imports: [TypeOrmModule.forFeature([Activity]), UsersModule, DatasetsModule],
  controllers: [ActivityController],
  providers: [ActivityService],
  exports: [ActivityService],
})
export class ActivityModule {}
