import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { AuthUser } from '../auth/auth.types';
import {
  isValidYouTubeUrl,
  normalizeYouTubeUrl,
} from '../common/youtube.util';
import { DatabaseService } from '../database/database.service';

export interface LessonInputDto {
  title: string;
  category: string;
  instructor?: string;
  duration?: string;
  youtubeUrl: string;
  description?: string;
}

@Injectable()
export class LessonsService {
  constructor(private readonly database: DatabaseService) {}

  async findAll() {
    const rows = await this.database.lesson.findMany({
      where: { id: { notIn: ['lesson-1', 'lesson-2', 'lesson-3', 'lesson-4'] } },
      orderBy: { createdAt: 'desc' },
    });

    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      category: row.category,
      instructor: row.instructor,
      duration: row.duration,
      youtubeUrl: row.youtubeUrl,
      description: row.description,
      createdAt: row.createdAt.toISOString().slice(0, 10),
    }));
  }

  async create(dto: LessonInputDto, user: AuthUser) {
    const title = (dto.title || '').trim();
    const category = (dto.category || '').trim() || 'Qazib olish';
    const instructor =
      (dto.instructor || '').trim() || "Platforma o'qituvchisi";
    const duration = (dto.duration || '').trim() || '20 daqiqa';
    const youtubeUrl = (dto.youtubeUrl || '').trim();
    const description =
      (dto.description || '').trim() ||
      "YouTube orqali taqdim etilgan neft-gaz o'quv video darsligi.";

    if (!title) {
      throw new BadRequestException('Darslik sarlavhasini kiriting');
    }
    if (!isValidYouTubeUrl(youtubeUrl)) {
      throw new BadRequestException("To'g'ri YouTube silka kiriting");
    }

    const id = `lesson-${Date.now()}`;
    const created = await this.database.lesson.create({
      data: {
        id,
        title,
        category,
        instructor,
        duration,
        youtubeUrl: normalizeYouTubeUrl(youtubeUrl),
        description,
        createdById: user.id,
      },
    });

    return {
      id: created.id,
      title: created.title,
      category: created.category,
      instructor: created.instructor,
      duration: created.duration,
      youtubeUrl: created.youtubeUrl,
      description: created.description,
      createdAt: created.createdAt.toISOString().slice(0, 10),
    };
  }

  async update(id: string, dto: LessonInputDto) {
    const existing = await this.database.lesson.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Darslik topilmadi');
    }

    const title = (dto.title || '').trim();
    const youtubeUrl = (dto.youtubeUrl || '').trim();
    if (!title) {
      throw new BadRequestException('Darslik sarlavhasini kiriting');
    }
    if (!isValidYouTubeUrl(youtubeUrl)) {
      throw new BadRequestException("To'g'ri YouTube silka kiriting");
    }

    const updated = await this.database.lesson.update({
      where: { id },
      data: {
        title,
        category: (dto.category || '').trim() || existing.category,
        instructor: (dto.instructor || '').trim() || existing.instructor,
        duration: (dto.duration || '').trim() || existing.duration,
        youtubeUrl: normalizeYouTubeUrl(youtubeUrl),
        description: (dto.description || '').trim() || existing.description,
      },
    });

    return {
      id: updated.id,
      title: updated.title,
      category: updated.category,
      instructor: updated.instructor,
      duration: updated.duration,
      youtubeUrl: updated.youtubeUrl,
      description: updated.description,
      createdAt: updated.createdAt.toISOString().slice(0, 10),
    };
  }

  async remove(id: string) {
    const existing = await this.database.lesson.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Darslik topilmadi');
    }

    await this.database.lesson.delete({ where: { id } });
    return { deleted: true, id };
  }

  async resetDefaults() {
    await this.database.resetCoursesAndLessonsToDefault();
    return { reset: true };
  }
}
