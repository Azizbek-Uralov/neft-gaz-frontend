import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CertificatesModule } from './certificates/certificates.module';
import { CoursesModule } from './courses/courses.module';
import { DatabaseModule } from './database/database.module';
import { InquiriesModule } from './inquiries/inquiries.module';
import { LessonsModule } from './lessons/lessons.module';
import { RateLimitGuard } from './common/rate-limit.guard';

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    CoursesModule,
    LessonsModule,
    CertificatesModule,
    InquiriesModule,
  ],
  controllers: [AppController],
  providers: [AppService, RateLimitGuard],
})
export class AppModule {}
