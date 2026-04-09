import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { TradeLifecycleState } from '../../common/enums';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getOverview() {
    const [
      activeSetups,
      pendingOrders,
      openTrades,
      feedEvents,
      brokerConnection,
    ] = await Promise.all([
      this.prisma.setupCandidate.count({
        where: { NOT: { lifecycleState: { in: [TradeLifecycleState.CLOSED, TradeLifecycleState.INVALIDATED, TradeLifecycleState.REVIEWED] } } },
      }),
      this.prisma.order.count({ where: { status: 'PENDING' } }),
      this.prisma.trade.count({ where: { state: 'OPEN' } }),
      this.prisma.feedEvent.findMany({ take: 20, orderBy: { timestamp: 'desc' } }),
      this.prisma.brokerConnection.findFirst({ orderBy: { lastSyncAt: 'desc' } }),
    ]);

    return {
      activeSetups,
      pendingOrders,
      openTrades,
      brokerStatus: brokerConnection?.status || 'UNKNOWN',
      accountSnapshot: { balance: 0, equity: 0 }, // Placeholder for real sync data
      executionReadinessBadge: brokerConnection?.status === 'CONNECTED' ? 'READY' : 'BLOCKED',
      activeFeedEvents: feedEvents,
      timestamp: new Date(),
    };
  }

  async getSignals() {
    return this.prisma.technicalSignal.findMany({
      take: 50,
      orderBy: { timestamp: 'desc' },
      include: { symbol: true },
    });
  }

  async getApprovals() {
    return this.prisma.approval.findMany({
      where: { status: 'PENDING' },
      include: { setupCandidate: { include: { symbol: true } } },
    });
  }
}
