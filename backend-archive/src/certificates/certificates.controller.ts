import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../auth/auth.decorators';
import { JwtAuthGuard } from '../auth/auth.guard';
import type { AuthUser } from '../auth/auth.types';
import { CertificatesService } from './certificates.service';

@Controller('certificates')
export class CertificatesController {
  constructor(private readonly certificatesService: CertificatesService) {}

  @UseGuards(JwtAuthGuard)
  @Get('my')
  findMy(@CurrentUser() user: AuthUser) {
    return this.certificatesService.findMyCertificates(user);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  updateHolderName(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { holderName: string },
    @CurrentUser() user: AuthUser,
  ) {
    return this.certificatesService.updateHolderName(id, body?.holderName, user);
  }

  @Get('verify/:code')
  verify(@Param('code') code: string) {
    return this.certificatesService.verifyByCode(code);
  }
}
