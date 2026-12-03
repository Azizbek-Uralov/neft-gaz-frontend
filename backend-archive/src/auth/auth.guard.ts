import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import type { RequestWithUser } from './auth.types';
import { verifyJwt } from './crypto.util';

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET environment variable is required');
  return secret;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly database: DatabaseService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const authHeader = request.headers.authorization;
    const bearerToken = authHeader?.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : null;
    const cookieToken = this.readSessionCookie(request.headers.cookie);
    const token = bearerToken || cookieToken;
    if (!token) {
      throw new UnauthorizedException('Avtorizatsiya tokeni talab qilinadi');
    }

    if (!bearerToken && !this.isSafeMethod(request.method || 'GET')) {
      const configuredOrigins = (process.env.FRONTEND_URL || '')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
      const allowedOrigins = configuredOrigins.length
        ? configuredOrigins
        : process.env.NODE_ENV === 'production'
          ? []
          : ['http://localhost:5173'];
      if (
        !request.headers.origin ||
        !allowedOrigins.includes(request.headers.origin)
      ) {
        throw new ForbiddenException(
          "Cookie orqali yuborilgan so'rovning manbasi tasdiqlanmadi",
        );
      }
    }
    const payload = verifyJwt(token, getJwtSecret());
    if (!payload) {
      throw new UnauthorizedException('Token yaroqsiz yoki muddati tugagan');
    }

    const user = await this.database.user.findUnique({
      where: { id: payload.sub },
      select: {
        id: true,
        fullName: true,
        contact: true,
        specialty: true,
        role: true,
        createdAt: true,
        tokenVersion: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }
    if ((payload.ver ?? 0) !== user.tokenVersion) {
      throw new UnauthorizedException(
        'Sessiya bekor qilingan, qayta tizimga kiring',
      );
    }

    request.user = {
      id: user.id,
      fullName: user.fullName,
      contact: user.contact,
      specialty: user.specialty,
      role: user.role,
      createdAt: user.createdAt.toISOString(),
    };

    return true;
  }

  private readSessionCookie(cookieHeader?: string): string | null {
    const sessionCookie = cookieHeader
      ?.split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith('ng_session='));
    return sessionCookie
      ? decodeURIComponent(sessionCookie.slice('ng_session='.length))
      : null;
  }

  private isSafeMethod(method: string): boolean {
    return ['GET', 'HEAD', 'OPTIONS'].includes(method.toUpperCase());
  }
}
