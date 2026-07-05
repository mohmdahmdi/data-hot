import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UsersKpisService } from './users-kpis.services';
import { DatasetsModule } from '../datasets/datasets.module';

@Module({
  imports: [TypeOrmModule.forFeature([User]), DatasetsModule],
  controllers: [UsersController],
  providers: [UsersService, UsersKpisService],
  exports: [UsersService],
})
export class UsersModule {}
