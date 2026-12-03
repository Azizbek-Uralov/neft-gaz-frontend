import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Roles } from '../auth/auth.decorators';
import { JwtAuthGuard } from '../auth/auth.guard';
import { DatabaseService } from '../database/database.service';
import { RolesGuard } from '../auth/roles.guard';
import { RateLimit, RateLimitGuard } from '../common/rate-limit.guard';

@Controller()
export class InquiriesController {
  constructor(private readonly database: DatabaseService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get('admin/inquiries')
  async listForAdmin(
    @Query('page') pageValue = '1',
    @Query('pageSize') pageSizeValue = '20',
  ) {
    const page = Math.max(
      1,
      Math.min(1000, Number.parseInt(pageValue, 10) || 1),
    );
    const pageSize = Math.max(
      1,
      Math.min(100, Number.parseInt(pageSizeValue, 10) || 20),
    );
    const take = page * pageSize;
    const [consultations, messages] = await Promise.all([
      this.database.consultation.findMany({
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take,
      }),
      this.database.contactMessage.findMany({
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take,
      }),
    ]);
    const [consultationCount, messageCount] = await Promise.all([
      this.database.consultation.count(),
      this.database.contactMessage.count(),
    ]);
    const all = [
      ...consultations.map((item) => ({
        id: `consultation-${item.id}`,
        type: 'consultation' as const,
        name: item.fullName,
        phone: item.phone,
        subject: item.topic,
        message: null,
        status: item.status,
        createdAt: item.createdAt.toISOString(),
      })),
      ...messages.map((item) => ({
        id: `contact-${item.id}`,
        type: 'contact' as const,
        name: item.name,
        phone: item.phone,
        subject: 'Saytdan xabar',
        message: item.message,
        status: item.status,
        createdAt: item.createdAt.toISOString(),
      })),
    ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const start = (page - 1) * pageSize;
    return {
      items: all.slice(start, start + pageSize),
      page,
      pageSize,
      total: consultationCount + messageCount,
    };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch('admin/inquiries/:type/:id')
  async setStatus(
    @Param('type') type: string,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { status: string },
  ) {
    if (!body || (body.status !== 'new' && body.status !== 'handled')) {
      throw new BadRequestException(
        "Murojaat holati 'new' yoki 'handled' bo'lishi kerak",
      );
    }
    let result: { count: number };
    if (type === 'consultation') {
      result = await this.database.consultation.updateMany({
        where: { id },
        data: { status: body.status },
      });
    } else if (type === 'contact') {
      result = await this.database.contactMessage.updateMany({
        where: { id },
        data: { status: body.status },
      });
    } else {
      throw new BadRequestException("Murojaat turi noto'g'ri");
    }
    if (!result.count) throw new BadRequestException('Murojaat topilmadi');
    return { updated: true, id, type, status: body.status };
  }

  @UseGuards(RateLimitGuard)
  @RateLimit(4, 60_000)
  @Post('consultations')
  async createConsultation(
    @Body() body: { fullName: string; phone: string; topic: string },
  ) {
    const fullName =
      typeof body?.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const topic = typeof body?.topic === 'string' ? body.topic.trim() : '';

    if (!fullName || !phone) {
      throw new BadRequestException('Ism va telefon raqamni kiriting');
    }
    if (fullName.length > 120 || phone.length > 40 || topic.length > 250) {
      throw new BadRequestException(
        'Murojaat maydonlari ruxsat etilgan uzunlikdan oshdi',
      );
    }

    const created = await this.database.consultation.create({
      data: {
        fullName,
        phone,
        topic: topic || 'Umumiy maslahat',
      },
    });

    return { saved: true, id: created.id };
  }

  @UseGuards(RateLimitGuard)
  @RateLimit(4, 60_000)
  @Post('contact')
  async createContact(
    @Body() body: { name: string; phone: string; message: string },
  ) {
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const message =
      typeof body?.message === 'string' ? body.message.trim() : '';

    if (!name || !phone || !message) {
      throw new BadRequestException("Barcha maydonlarni to'ldiring");
    }
    if (name.length > 120 || phone.length > 40 || message.length > 5000) {
      throw new BadRequestException(
        'Murojaat maydonlari ruxsat etilgan uzunlikdan oshdi',
      );
    }

    const created = await this.database.contactMessage.create({
      data: { name, phone, message },
    });

    return { saved: true, id: created.id };
  }
}
