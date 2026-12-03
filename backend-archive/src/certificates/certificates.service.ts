import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { AuthUser } from '../auth/auth.types';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class CertificatesService {
  constructor(private readonly database: DatabaseService) {}

  async findMyCertificates(user: AuthUser) {
    const rows = await this.database.certificate.findMany({
      where: { userId: user.id },
      orderBy: { id: 'desc' },
    });

    return rows.map((c) => ({
      id: c.id,
      certificateCode: c.certificateCode,
      holderName: c.holderName,
      courseId: c.courseId,
      courseTitle: c.courseTitle,
      issuedAt: c.issuedAt.toISOString(),
    }));
  }

  async updateHolderName(
    certificateId: number,
    holderName: string,
    user: AuthUser,
  ) {
    const trimmed = (holderName || '').trim();
    if (trimmed.length < 2) {
      throw new BadRequestException("Sertifikat egasining ismini kiriting");
    }

    const existing = await this.database.certificate.findFirst({
      where: { id: certificateId, userId: user.id },
    });
    if (!existing) {
      throw new NotFoundException('Sertifikat topilmadi');
    }

    const updated = await this.database.certificate.update({
      where: { id: existing.id },
      data: { holderName: trimmed },
    });

    return {
      id: updated.id,
      certificateCode: updated.certificateCode,
      holderName: updated.holderName,
      courseId: updated.courseId,
      courseTitle: updated.courseTitle,
      issuedAt: updated.issuedAt.toISOString(),
    };
  }

  async verifyByCode(code: string) {
    const trimmed = (code || '').trim();
    if (!trimmed) {
      throw new BadRequestException('Sertifikat kodini kiriting');
    }

    const cert = await this.database.certificate.findFirst({
      where: {
        certificateCode: { equals: trimmed, mode: 'insensitive' },
      },
      include: {
        user: {
          select: { specialty: true },
        },
      },
    });

    if (!cert) {
      throw new NotFoundException('Bunday kodli sertifikat topilmadi');
    }

    return {
      verified: true,
      certificateCode: cert.certificateCode,
      holderName: cert.holderName,
      specialty: cert.user.specialty,
      courseTitle: cert.courseTitle,
      issuedAt: cert.issuedAt.toISOString(),
    };
  }
}
