import { Module } from '@nestjs/common';
import { ContributionService } from './contribution.service';
import { ContributionController } from './contribution.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Field } from './entities/field.entity';
import { Form } from './entities/form.entity';
import { User } from '../users/entities/user.entity';
import { DatasetsModule } from '../datasets/datasets.module';

@Module({
  imports: [TypeOrmModule.forFeature([Field, Form, User]), DatasetsModule],
  controllers: [ContributionController],
  providers: [ContributionService],
})
export class ContributionModule {}
