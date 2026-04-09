import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getPerformance(startDate?: Date, endDate?: Date) {
    const where: any = {};
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = startDate;
      if (endDate) where.createdAt.lte = endDate;
    }

    const trades = await this.prisma.trade.findMany({ where });
    
    const totalTrades = trades.length;
    const wins = trades.filter(t => (t.netProfit || 0) > 0).length;
    const winRate = totalTrades > 0 ? (wins / totalTrades) * 100 : 0;
    
    const totalPnL = trades.reduce((sum, t) => sum + (t.netProfit || 0), 0);
    
    return {
      totalPnL,
      totalTrades,
      winRate,
      expectancy: totalPnL / (totalTrades || 1),
      maxDrawdown: 0, // Logic for drawdown calculation...
      currentStreak: 0,
    };
  }

  async getBreakdowns() {
    const setupTypeBreakdown = await this.prisma.setupCandidate.groupBy({
      by: ['setupType'],
      _count: { id: true },
    });

    return {
      bySetupType: setupTypeBreakdown,
      bySymbol: [], // Logic for symbol breakdown...
      bySession: [],
    };
  }
}
