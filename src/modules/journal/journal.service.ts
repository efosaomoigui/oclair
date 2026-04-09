import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class JournalService {
  constructor(private prisma: PrismaService) {}

  async getAllEntries(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [entries, total] = await Promise.all([
      this.prisma.journalEntry.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { setupCandidate: { include: { symbol: true } }, trade: true },
      }),
      this.prisma.journalEntry.count(),
    ]);

    return {
      entries,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getEntry(id: string) {
    return this.prisma.journalEntry.findUnique({
      where: { id },
      include: {
        setupCandidate: {
          include: { symbol: true, technicalSignal: true },
        },
        trade: {
          include: { orders: true },
        },
      },
    });
  }
}
