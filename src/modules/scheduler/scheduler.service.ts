import { Injectable, Logger } from '@nestjs/common';
import { Interval } from '@nestjs/schedule';
import { BrokerSyncService } from '../broker/broker-sync.service';
import { TradeLifecycleService } from '../decision/trade-lifecycle.service';
import { TradeManagementService } from '../decision/trade-management.service';
import { SessionModeService } from '../sessions/session-mode.service';
import { EconomicCalendarService } from '../fundamentals/economic-calendar.service';
import { DashboardService } from '../dashboard/dashboard.service';
import { SessionMode, TradeLifecycleState } from '../../common/enums';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class SchedulerService {
  private readonly logger = new Logger(SchedulerService.name);
  private tickCount = 0;

  constructor(
    private brokerSync: BrokerSyncService,
    private lifecycle: TradeLifecycleService,
    private tradeManagement: TradeManagementService,
    private sessionMode: SessionModeService,
    private fundamentals: EconomicCalendarService,
    private dashboard: DashboardService,
    private prisma: PrismaService,
  ) {}

  @Interval(5000) // Master Tick every 5 seconds
  async handleTick() {
    this.tickCount++;
    const mode = this.sessionMode.getCurrentMode();
    const isActive = mode === SessionMode.ACTIVE_SESSION || mode === SessionMode.HIGH_ALERT;
    
    // 1. High Frequency (5-10s) - Broker & Positions
    if (isActive || this.tickCount % 6 === 0) {
      await this.safeRun('BrokerSync', () => this.brokerSync.syncAllAccounts());
    }

    // 2. Trade Management (5-10s) - PnL & Triggers
    if (isActive) {
      await this.safeRun('TradeManagement', async () => {
        await this.tradeManagement.updatePnLSnapshots();
        await this.tradeManagement.checkManagementTriggers();
      });
    }

    // 3. Evaluation (15-30s) - Setup Candidates
    if (this.tickCount % 3 === 0) { // Every 15s
       await this.safeRun('SetupEvaluation', () => this.reevaluateCandidates());
    }

    // 4. Dashboard Refresh (30s)
    if (this.tickCount % 6 === 0) {
      this.logger.debug('Refreshing dashboard metrics cache...');
      // Logic for dashboard cache refresh
    }

    // 5. Signal Aging & Health (1-5m)
    if (this.tickCount % 12 === 0) { // Every 60s
      await this.safeRun('SignalAging', () => this.cleanupExpiredSignals());
    }

    // 6. Intelligence Refresh (5-15m)
    if (this.tickCount % 60 === 0) { // Every 5m
      await this.safeRun('Fundamentals', () => this.fundamentals.refreshEvents());
    }

    if (this.tickCount >= 720) this.tickCount = 0; // Reset every hour
  }

  private async safeRun(jobName: string, jobFn: () => Promise<any>) {
    try {
      await jobFn();
    } catch (error) {
      this.logger.error(`Error in scheduled job [${jobName}]: ${error.message}`);
    }
  }

  private async reevaluateCandidates() {
    this.logger.log('Reevaluating active setup candidates...');
    const activeCandidates = await this.prisma.setupCandidate.findMany({
      where: { NOT: { lifecycleState: { in: [TradeLifecycleState.CLOSED, TradeLifecycleState.INVALIDATED, TradeLifecycleState.REVIEWED] } } },
    });
    
    // Check if still valid... (Logic placeholder)
  }

  private async cleanupExpiredSignals() {
    this.logger.log('Cleaning up expired technical signals...');
    const expiryTime = new Date(Date.now() - 4 * 60 * 60 * 1000); // 4 hours ago
    await this.prisma.technicalSignal.deleteMany({
      where: { timestamp: { lt: expiryTime } },
    });
  }
}
