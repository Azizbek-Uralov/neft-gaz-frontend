import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { getJwtSecret } from './auth.guard';
import type { AuthUser } from './auth.types';
import { hashPassword, signJwt, verifyPassword } from './crypto.util';

export interface RegisterDto {
  fullName: string;
  contact: string;
  specialty?: string;
  password: string;
}

export interface LoginDto {
  contact: string;
  password: string;
}

export interface AdminLoginDto {
  password: string;
  contact?: string;
}

@Injectable()
export class AuthService {
  constructor(private readonly database: DatabaseService) {}

  private buildToken(user: AuthUser, tokenVersion = 0): string {
    return signJwt(
      {
        sub: user.id,
        role: user.role,
        contact: user.contact,
        ver: tokenVersion,
      },
      getJwtSecret(),
    );
  }

  async register(dto: RegisterDto) {
    const fullName = (dto?.fullName || '').trim();
    const contact = (dto?.contact || '').trim();
    const specialty = (dto?.specialty || '').trim() || 'Neft-gaz mutaxassisi';
    const password = dto?.password || '';

    if (fullName.length < 2) {
      throw new BadRequestException(
        "Ism-familiya kamida 2 ta belgidan iborat bo'lishi kerak",
      );
    }
    if (contact.length < 4) {
      throw new BadRequestException('Telefon raqam yoki emailni kiriting');
    }
    if (password.length < 12) {
      throw new BadRequestException(
        "Parol kamida 12 ta belgidan iborat bo'lishi kerak",
      );
    }

    const existing = await this.database.user.findFirst({
      where: {
        contact: { equals: contact, mode: 'insensitive' },
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException(
        "Bu telefon raqam yoki email bilan foydalanuvchi allaqachon ro'yxatdan o'tgan",
      );
    }

    const created = await this.database.user.create({
      data: {
        fullName,
        contact,
        specialty,
        passwordHash: hashPassword(password),
        role: 'student',
      },
    });

    const user: AuthUser = {
      id: created.id,
      fullName: created.fullName,
      contact: created.contact,
      specialty: created.specialty,
      role: created.role,
      createdAt: created.createdAt.toISOString(),
    };

    return {
      accessToken: this.buildToken(user, created.tokenVersion),
      user,
    };
  }

  async changeAdminPassword(
    user: AuthUser,
    currentPassword?: string,
    newPassword?: string,
  ) {
    const current = currentPassword || '';
    const next = newPassword || '';
    if (next.length < 12) {
      throw new BadRequestException(
        "Yangi parol kamida 12 ta belgidan iborat bo'lishi kerak",
      );
    }
    if (current === next) {
      throw new BadRequestException(
        'Yangi parol amaldagi paroldan farq qilishi kerak',
      );
    }
    const row = await this.database.user.findUnique({ where: { id: user.id } });
    if (
      !row ||
      row.role !== 'admin' ||
      !verifyPassword(current, row.passwordHash)
    ) {
      throw new UnauthorizedException("Amaldagi parol noto'g'ri");
    }
    await this.database.user.update({
      where: { id: row.id },
      data: {
        passwordHash: hashPassword(next),
        tokenVersion: { increment: 1 },
      },
    });
    return { changed: true, reauthenticationRequired: true };
  }

  async login(dto: LoginDto) {
    const contact = (dto?.contact || '').trim();
    const password = dto?.password || '';

    if (!contact || !password) {
      throw new BadRequestException('Telefon/email va parolni kiriting');
    }

    const row = await this.database.user.findFirst({
      where: {
        contact: { equals: contact, mode: 'insensitive' },
      },
    });

    if (!row || !verifyPassword(password, row.passwordHash)) {
      throw new UnauthorizedException("Telefon/email yoki parol noto'g'ri");
    }

    const user: AuthUser = {
      id: row.id,
      fullName: row.fullName,
      contact: row.contact,
      specialty: row.specialty,
      role: row.role,
      createdAt: row.createdAt.toISOString(),
    };

    return {
      accessToken: this.buildToken(user, row.tokenVersion),
      user,
    };
  }

  async adminLogin(dto: AdminLoginDto) {
    const password = dto?.password || '';
    if (!password) {
      throw new BadRequestException('Admin parolini kiriting');
    }

    const contact = (dto?.contact || '').trim();
    const row = contact
      ? await this.database.user.findFirst({
          where: {
            contact: { equals: contact, mode: 'insensitive' },
            role: 'admin',
          },
        })
      : await this.database.user.findFirst({
          where: { role: 'admin' },
          orderBy: { id: 'asc' },
        });

    if (!row || !verifyPassword(password, row.passwordHash)) {
      throw new UnauthorizedException("Admin paroli noto'g'ri");
    }

    const user: AuthUser = {
      id: row.id,
      fullName: row.fullName,
      contact: row.contact,
      specialty: row.specialty,
      role: row.role,
      createdAt: row.createdAt.toISOString(),
    };

    return {
      accessToken: this.buildToken(user, row.tokenVersion),
      user,
    };
  }

  async getProfile(user: AuthUser) {
    const enrollments = await this.database.enrollment.findMany({
      where: { userId: user.id },
      orderBy: { id: 'asc' },
      select: { courseId: true, completed: true },
    });

    const certificates = await this.database.certificate.findMany({
      where: { userId: user.id },
      orderBy: { id: 'desc' },
    });

    return {
      user,
      enrolledCourseIds: enrollments.map((e) => e.courseId),
      completedCourseIds: enrollments
        .filter((e) => e.completed)
        .map((e) => e.courseId),
      certificates: certificates.map((c) => ({
        id: c.id,
        certificateCode: c.certificateCode,
        holderName: c.holderName,
        courseId: c.courseId,
        courseTitle: c.courseTitle,
        issuedAt: c.issuedAt.toISOString(),
      })),
    };
  }
}
