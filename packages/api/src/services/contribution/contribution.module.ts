import { Module } from '@nestjs/common';
import { ContributionService } from './contribution.service';
import { ContributionController } from './contribution.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Field } from './entities/field.entity';
import { Form } from './entities/form.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Field, Form])],
  controllers: [ContributionController],
  providers: [ContributionService],
})
export class ContributionModule {}
