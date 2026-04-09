import { BrokerSyncService } from '../broker/broker-sync.service';
import { TradeLifecycleService } from '../decision/trade-lifecycle.service';
import { TradeManagementService } from '../decision/trade-management.service';
import { SessionModeService } from '../sessions/session-mode.service';
import { EconomicCalendarService } from '../fundamentals/economic-calendar.service';
import { DashboardService } from '../dashboard/dashboard.service';
import { PrismaService } from '../../database/prisma.service';
export declare class SchedulerService {
    private brokerSync;
    private lifecycle;
    private tradeManagement;
    private sessionMode;
    private fundamentals;
    private dashboard;
    private prisma;
    private readonly logger;
    private tickCount;
    constructor(brokerSync: BrokerSyncService, lifecycle: TradeLifecycleService, tradeManagement: TradeManagementService, sessionMode: SessionModeService, fundamentals: EconomicCalendarService, dashboard: DashboardService, prisma: PrismaService);
    handleTick(): Promise<void>;
    private safeRun;
    private reevaluateCandidates;
    private cleanupExpiredSignals;
}
