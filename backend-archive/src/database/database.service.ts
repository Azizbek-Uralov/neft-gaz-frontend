import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { randomInt } from 'node:crypto';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { hashPassword } from '../auth/crypto.util';
import { SEED_COURSES, SEED_LESSONS } from './seed-data';

@Injectable()
export class DatabaseService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(DatabaseService.name);
  private readonly pool: Pool;

  constructor() {
    const connectionString = process.env.DATABASE_URL;
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    super({ adapter });
    this.pool = pool;
  }

  async onModuleInit() {
    try {
      await this.$connect();
      await this.seedInitialData();
      this.logger.log(
        'PostgreSQL (Prisma 7) bilan aloqa muvaffaqiyatli ornatildi.',
      );
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      this.logger.error(
        `PostgreSQL bazasiga ulanishda xatolik: ${msg}. DATABASE_URL va deployed database migration holatini tekshiring.`,
      );
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
    await this.pool.end();
  }

  private async seedInitialData() {
    const adminEmail = (
      process.env.ADMIN_EMAIL || 'admin@neftgaz-edu.uz'
    ).trim();
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword)
      throw new Error('ADMIN_PASSWORD environment variable is required');

    const existingAdmin = await this.user.findUnique({
      where: { contact: adminEmail },
    });
    if (existingAdmin && existingAdmin.role !== 'admin') {
      throw new Error(
        'ADMIN_EMAIL is already used by a non-admin account. Choose a dedicated admin contact.',
      );
    }
    if (!existingAdmin) {
      await this.user.create({
        data: {
          fullName: 'Platforma Administratori',
          contact: adminEmail,
          specialty: 'Bosh Administrator',
          passwordHash: hashPassword(adminPassword),
          role: 'admin',
        },
      });
    }

    const courseCount = await this.course.count();
    if (courseCount === 0) {
      await this.seedCourses();
    }
    await this.syncPrimaryCourseCatalog();
    await this.seedQuizQuestionBank();

    const lessonCount = await this.lesson.count();
    if (lessonCount === 0 && SEED_LESSONS.length > 0) {
      await this.seedLessons();
    }
  }

  private async seedCourses() {
    for (const c of SEED_COURSES) {
      await this.course.create({
        data: {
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
          quizQuestion: c.quiz.question,
          quizOptions: c.quiz.options,
          quizCorrect: c.quiz.correct,
          modules: {
            create: c.modules.map((m, idx) => ({
              moduleIndex: idx,
              title: m.title,
              duration: m.duration,
              videoTopic: m.videoTopic,
              youtubeUrl: m.youtubeUrl ?? null,
            })),
          },
        },
      });
    }
  }

  private async syncPrimaryCourseCatalog() {
    const course = SEED_COURSES[0];
    const existing = await this.course.findUnique({
      where: { id: course.id },
      select: {
        title: true,
        modules: {
          select: { moduleIndex: true, title: true, youtubeUrl: true },
          orderBy: { moduleIndex: 'asc' },
        },
      },
    });

    const catalogIsCurrent = existing?.title === course.title
      && existing.modules.length >= course.modules.length
      && course.modules.every((seedModule, moduleIndex) => {
        const savedModule = existing.modules.find((module) => module.moduleIndex === moduleIndex);
        return savedModule?.title === seedModule.title
          && (!seedModule.youtubeUrl || Boolean(savedModule.youtubeUrl));
      });
    // Initialize or upgrade the catalog once, while leaving later admin-edited links intact.
    if (catalogIsCurrent) return;

    await this.$transaction(async (tx) => {
      await tx.course.upsert({
        where: { id: course.id },
        create: {
          id: course.id,
          title: course.title,
          category: course.category,
          duration: course.duration,
          level: course.level,
          instructor: course.instructor,
          rating: course.rating,
          students: course.students,
          image: course.image,
          description: course.description,
          quizQuestion: course.quiz.question,
          quizOptions: course.quiz.options,
          quizCorrect: course.quiz.correct,
        },
        update: {
          title: course.title,
          category: course.category,
          duration: course.duration,
          level: course.level,
          instructor: course.instructor,
          rating: course.rating,
          students: course.students,
          image: course.image,
          description: course.description,
          quizQuestion: course.quiz.question,
          quizOptions: course.quiz.options,
          quizCorrect: course.quiz.correct,
        },
      });

      await tx.courseModule.deleteMany({ where: { courseId: course.id } });
      await tx.courseModule.createMany({
        data: course.modules.map((module, moduleIndex) => ({
          courseId: course.id,
          moduleIndex,
          title: module.title,
          duration: module.duration,
          videoTopic: module.videoTopic,
          youtubeUrl: module.youtubeUrl ?? null,
        })),
      });
      await tx.quizQuestion.deleteMany({ where: { courseId: course.id } });
    });
  }

  private async seedQuizQuestionBank() {
    for (const course of SEED_COURSES) {
      const exists = await this.course.findUnique({
        where: { id: course.id },
        select: { id: true },
      });
      if (!exists) continue;
      const questions = [
        {
          question: course.quiz.question,
          options: course.quiz.options,
          correct: course.quiz.correct,
        },
        ...(course.additionalQuizQuestions || []),
      ];
      await this.quizQuestion.createMany({
        data: questions.map((question, questionIndex) => {
          const options = [...question.options];
          let correctIndex = question.correct;
          for (let index = options.length - 1; index > 0; index -= 1) {
            const swapIndex = randomInt(index + 1);
            [options[index], options[swapIndex]] = [
              options[swapIndex],
              options[index],
            ];
            if (correctIndex === index) correctIndex = swapIndex;
            else if (correctIndex === swapIndex) correctIndex = index;
          }
          return {
            courseId: course.id,
            questionIndex,
            question: question.question,
            options,
            correctIndex,
          };
        }),
        skipDuplicates: true,
      });
    }
  }

  private async seedLessons() {
    await this.lesson.createMany({
      data: SEED_LESSONS.map((l) => ({
        id: l.id,
        title: l.title,
        category: l.category,
        instructor: l.instructor,
        duration: l.duration,
        youtubeUrl: l.youtubeUrl,
        description: l.description,
        createdAt: new Date(l.createdAt),
      })),
      skipDuplicates: true,
    });
  }

  async resetCoursesAndLessonsToDefault() {
    await this.$transaction(async (tx) => {
      await tx.courseModule.deleteMany({
        where: { courseId: { in: SEED_COURSES.map((course) => course.id) } },
      });
      await tx.lesson.deleteMany();

      for (const c of SEED_COURSES) {
        await tx.courseModule.createMany({
          data: c.modules.map((m, idx) => ({
            courseId: c.id,
            moduleIndex: idx,
            title: m.title,
            duration: m.duration,
            videoTopic: m.videoTopic,
            youtubeUrl: m.youtubeUrl ?? null,
          })),
        });
      }

      if (SEED_LESSONS.length > 0) {
        await tx.lesson.createMany({
          data: SEED_LESSONS.map((l) => ({
            id: l.id,
            title: l.title,
            category: l.category,
            instructor: l.instructor,
            duration: l.duration,
            youtubeUrl: l.youtubeUrl,
            description: l.description,
            createdAt: new Date(l.createdAt),
          })),
        });
      }
    });
  }
}
