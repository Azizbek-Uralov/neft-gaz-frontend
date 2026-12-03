import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser, Roles } from '../auth/auth.decorators';
import { JwtAuthGuard } from '../auth/auth.guard';
import type { AuthUser } from '../auth/auth.types';
import { RolesGuard } from '../auth/roles.guard';
import { CoursesService } from './courses.service';
import { RateLimit, RateLimitGuard } from '../common/rate-limit.guard';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  findAll() {
    return this.coursesService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/enroll')
  enroll(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: AuthUser) {
    return this.coursesService.enroll(id, user);
  }

  @UseGuards(JwtAuthGuard, RateLimitGuard)
  @RateLimit(20, 60_000)
  @Post(':id/quiz')
  submitQuiz(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    body: { answers: Array<{ questionId: number; selectedIndex: number }> },
    @CurrentUser() user: AuthUser,
  ) {
    return this.coursesService.submitQuiz(id, body?.answers, user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Put(':courseId/modules/:moduleIndex')
  updateModuleYoutube(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Param('moduleIndex', ParseIntPipe) moduleIndex: number,
    @Body() body: { youtubeUrl?: string },
  ) {
    return this.coursesService.updateModuleYoutubeUrl(
      courseId,
      moduleIndex,
      body?.youtubeUrl || '',
    );
  }
}
