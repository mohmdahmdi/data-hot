import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UsersKpisService } from './users-kpis.service';
import { DatasetsModule } from '../datasets/datasets.module';
import { ContributionModule } from '../contribution/contribution.module';
import { ReputationService } from './reputation.service';
import { ActivityModule } from '../activities/activity.module';

@Module({
  imports: [TypeOrmModule.forFeature([User]), DatasetsModule, ContributionModule, ActivityModule],
  controllers: [UsersController],
  providers: [UsersService, UsersKpisService, ReputationService],
  exports: [UsersService],
})
export class UsersModule {}
