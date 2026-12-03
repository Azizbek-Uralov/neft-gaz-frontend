import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { CurrentUser, Roles } from './auth.decorators';
import { JwtAuthGuard } from './auth.guard';
import { RolesGuard } from './roles.guard';
import { RateLimit, RateLimitGuard } from '../common/rate-limit.guard';
import {
  type AdminLoginDto,
  AuthService,
  type LoginDto,
  type RegisterDto,
} from './auth.service';
import type { AuthUser } from './auth.types';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  private setSession(response: Response, token: string) {
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    response.setHeader(
      'Set-Cookie',
      `ng_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/api; Max-Age=604800${secure}`,
    );
  }

  private withoutToken(
    result: { accessToken: string; user: AuthUser },
    response: Response,
  ) {
    this.setSession(response, result.accessToken);
    return { user: result.user };
  }

  @UseGuards(RateLimitGuard)
  @RateLimit(5, 60_000)
  @Post('register')
  async register(
    @Body() dto: RegisterDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.withoutToken(await this.authService.register(dto), response);
  }

  @UseGuards(RateLimitGuard)
  @RateLimit(10, 60_000)
  @Post('login')
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.withoutToken(await this.authService.login(dto), response);
  }

  @UseGuards(RateLimitGuard)
  @RateLimit(5, 60_000)
  @Post('admin-login')
  async adminLogin(
    @Body() dto: AdminLoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.withoutToken(await this.authService.adminLogin(dto), response);
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) response: Response) {
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    response.setHeader(
      'Set-Cookie',
      `ng_session=; HttpOnly; SameSite=Lax; Path=/api; Max-Age=0${secure}`,
    );
    return { loggedOut: true };
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@CurrentUser() user: AuthUser) {
    return this.authService.getProfile(user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch('admin-password')
  changeAdminPassword(
    @CurrentUser() user: AuthUser,
    @Body() body: { currentPassword: string; newPassword: string },
  ) {
    return this.authService.changeAdminPassword(
      user,
      body?.currentPassword,
      body?.newPassword,
    );
  }
}
