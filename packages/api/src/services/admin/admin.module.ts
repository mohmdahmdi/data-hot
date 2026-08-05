import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { UsersModule } from '../users/users.module';
import { DatasetsModule } from '../datasets/datasets.module';
import { ContributionModule } from '../contribution/contribution.module';
import { ActivityModule } from '../activities/activity.module';

@Module({
  imports: [UsersModule, DatasetsModule, ContributionModule, ActivityModule],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
