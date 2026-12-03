import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

const RATE_LIMIT_KEY = 'rate-limit';
export const RateLimit = (limit: number, windowMs: number) =>
  SetMetadata(RATE_LIMIT_KEY, { limit, windowMs });

interface RateWindow {
  count: number;
  resetAt: number;
}

interface RequestWithIp {
  ip?: string;
  user?: { id: number };
  method: string;
  route?: { path?: string };
}

@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly windows = new Map<string, RateWindow>();
  private requestCount = 0;

  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const config = this.reflector.get<{ limit: number; windowMs: number }>(
      RATE_LIMIT_KEY,
      context.getHandler(),
    );
    if (!config) return true;

    const request = context.switchToHttp().getRequest<RequestWithIp>();
    const identity = request.user
      ? `user-${request.user.id}`
      : request.ip || 'unknown';
    const key = `${identity}:${request.method}:${request.route?.path || context.getHandler().name}`;
    const now = Date.now();
    let window = this.windows.get(key);
    if (!window || window.resetAt <= now) {
      window = { count: 0, resetAt: now + config.windowMs };
      this.windows.set(key, window);
    }
    window.count += 1;

    if (++this.requestCount % 1000 === 0) {
      for (const [windowKey, value] of this.windows) {
        if (value.resetAt <= now) this.windows.delete(windowKey);
      }
    }
    if (window.count > config.limit) {
      throw new HttpException(
        'So‘rovlar soni cheklovdan oshdi. Birozdan keyin qayta urinib ko‘ring.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    return true;
  }
}
