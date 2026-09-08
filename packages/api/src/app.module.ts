import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './services/auth/auth.module';
import { DatabaseModule } from './core/database/database.module';
import { LoggerMiddleware } from './core/middlewares/logger.middleware';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmConfigModule } from './core/database/typeorm.module';
import { UsersModule } from './services/users/users.module';
import { DatasetsModule } from './services/datasets/datasets.module';
import { ContributionModule } from './services/contribution/contribution.module';
import { StorageModule } from './services/storage/storage.module';
import { ActivityModule } from './services/activities/activity.module';
import { AdminModule } from './services/admin/admin.module';
import { BlogsModule } from './services/blogs/blogs.module';

@Module({
  imports: [
    TypeOrmConfigModule,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    TypeOrmModule.forFeature([]),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
    }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    DatasetsModule,
    ContributionModule,
    StorageModule,
    ActivityModule,
    AdminModule,
    BlogsModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
