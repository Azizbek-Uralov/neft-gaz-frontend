import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import type { AuthUser } from '../auth/auth.types';
import { isValidYouTubeUrl, normalizeYouTubeUrl } from '../common/youtube.util';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class CoursesService {
  constructor(private readonly database: DatabaseService) {}

  async findAll() {
    const courses = await this.database.course.findMany({
      orderBy: { id: 'asc' },
      include: {
        modules: {
          orderBy: { moduleIndex: 'asc' },
        },
        quizQuestions: { orderBy: { questionIndex: 'asc' } },
      },
    });

    return courses.map((c) => ({
      id: c.id,
      title: c.title,
      category: c.category,
      duration: c.duration,
      level: c.level,
      instructor: c.instructor,
      rating: c.rating,
      students: c.students,
      image: c.image,
      description: c.description,
      modules: c.modules.map((m) => ({
        title: m.title,
        duration: m.duration,
        videoTopic: m.videoTopic,
        youtubeUrl: m.youtubeUrl ?? undefined,
      })),
      quiz: {
        questions: c.quizQuestions.map((question) => ({
          id: question.id,
          question: question.question,
          options: question.options,
        })),
      },
    }));
  }

  async enroll(courseId: number, user: AuthUser) {
    const course = await this.database.course.findUnique({
      where: { id: courseId },
      select: { id: true },
    });
    if (!course) {
      throw new NotFoundException('Kurs topilmadi');
    }

    await this.database.enrollment.upsert({
      where: {
        userId_courseId: {
          userId: user.id,
          courseId,
        },
      },
      update: {},
      create: {
        userId: user.id,
        courseId,
        completed: false,
      },
    });

    return { enrolled: true, courseId };
  }

  async submitQuiz(
    courseId: number,
    answers: Array<{ questionId: number; selectedIndex: number }>,
    user: AuthUser,
  ) {
    const course = await this.database.course.findUnique({
      where: { id: courseId },
      include: { quizQuestions: { orderBy: { questionIndex: 'asc' } } },
    });
    if (!course) {
      throw new NotFoundException('Kurs topilmadi');
    }

    if (
      !Array.isArray(answers) ||
      answers.length !== course.quizQuestions.length ||
      answers.length === 0
    ) {
      throw new BadRequestException('Testdagi barcha savollarga javob bering');
    }
    const answerMap = new Map<number, number>();
    for (const answer of answers) {
      if (
        !Number.isInteger(answer?.questionId) ||
        !Number.isInteger(answer?.selectedIndex) ||
        answer.selectedIndex < 0
      ) {
        throw new BadRequestException('Test javobi yaroqsiz');
      }
      answerMap.set(answer.questionId, answer.selectedIndex);
    }
    if (
      answerMap.size !== course.quizQuestions.length ||
      course.quizQuestions.some((question) => {
        const index = answerMap.get(question.id);
        return index === undefined || index >= question.options.length;
      })
    ) {
      throw new BadRequestException(
        'Test javoblari savollar bilan mos kelmadi',
      );
    }
    const score = course.quizQuestions.reduce(
      (total, question) =>
        total + Number(answerMap.get(question.id) === question.correctIndex),
      0,
    );
    const passed = score === course.quizQuestions.length;

    const now = new Date();
    const windowStart = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const maxAttempts = 3;
    const attemptState = await this.database.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT pg_advisory_xact_lock(${user.id}, ${courseId})`;
      const attemptsUsed = await tx.quizAttempt.count({
        where: { userId: user.id, courseId, createdAt: { gte: windowStart } },
      });
      if (attemptsUsed >= maxAttempts) {
        throw new HttpException(
          'Test topshirish limiti tugadi. 24 soatdan keyin qayta urinib ko‘ring.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
      await tx.quizAttempt.create({
        data: {
          userId: user.id,
          courseId,
          passed,
          score,
        },
      });
      return { attemptsRemaining: maxAttempts - attemptsUsed - 1 };
    });

    if (!passed) {
      return {
        passed: false,
        attemptsRemaining: attemptState.attemptsRemaining,
        score,
        totalQuestions: course.quizQuestions.length,
        message: `Natija: ${score}/${course.quizQuestions.length}. Sertifikat uchun barcha savollarga to'g'ri javob kerak. Qolgan urinishlar: ${attemptState.attemptsRemaining}.`,
      };
    }

    await this.database.enrollment.upsert({
      where: {
        userId_courseId: {
          userId: user.id,
          courseId,
        },
      },
      update: {
        completed: true,
        completedAt: now,
      },
      create: {
        userId: user.id,
        courseId,
        completed: true,
        completedAt: now,
      },
    });

    const certificate = await this.database.certificate.upsert({
      where: { userId_courseId: { userId: user.id, courseId } },
      update: {},
      create: {
        certificateCode: `NG-${randomBytes(12).toString('hex').toUpperCase()}`,
        userId: user.id,
        holderName: user.fullName,
        courseId: course.id,
        courseTitle: course.title,
      },
    });

    return {
      passed: true,
      attemptsRemaining: attemptState.attemptsRemaining,
      score,
      totalQuestions: course.quizQuestions.length,
      message: "Tabriklaymiz! Javob to'g'ri. Sertifikatingiz bazada saqlandi!",
      certificate: {
        id: certificate.id,
        certificateCode: certificate.certificateCode,
        holderName: certificate.holderName,
        courseId: certificate.courseId,
        courseTitle: certificate.courseTitle,
        issuedAt: certificate.issuedAt.toISOString(),
      },
    };
  }

  async updateModuleYoutubeUrl(
    courseId: number,
    moduleIndex: number,
    youtubeUrl: string,
  ) {
    const existing = await this.database.courseModule.findUnique({
      where: {
        courseId_moduleIndex: {
          courseId,
          moduleIndex,
        },
      },
    });
    if (!existing) {
      throw new NotFoundException('Kurs moduli topilmadi');
    }

    const trimmed = (youtubeUrl || '').trim();
    if (trimmed && !isValidYouTubeUrl(trimmed)) {
      throw new BadRequestException("To'g'ri YouTube silka kiriting");
    }

    const normalized = trimmed ? normalizeYouTubeUrl(trimmed) : null;
    const updated = await this.database.courseModule.update({
      where: { id: existing.id },
      data: { youtubeUrl: normalized },
    });

    return {
      courseId: updated.courseId,
      moduleIndex: updated.moduleIndex,
      youtubeUrl: updated.youtubeUrl ?? undefined,
    };
  }
}
