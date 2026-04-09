import { DashboardService } from './dashboard.service';
import { PrismaService } from '../../database/prisma.service';
export declare class DashboardController {
    private readonly dashboardService;
    private readonly prisma;
    constructor(dashboardService: DashboardService, prisma: PrismaService);
    getOverview(): Promise<{
        activeSetups: number;
        pendingOrders: number;
        openTrades: number;
        brokerStatus: string;
        accountSnapshot: {
            balance: number;
            equity: number;
        };
        executionReadinessBadge: string;
        activeFeedEvents: {
            id: string;
            type: string;
            payload: import("@prisma/client/runtime/client").JsonValue;
            timestamp: Date;
        }[];
        timestamp: Date;
    }>;
    getSignals(): Promise<{
        id: string;
        symbol: string;
        timeframe: string;
        setupType: string;
        side: any;
        entry: any;
        sl: any;
        tp: any;
        riskReward: any;
        confidence: number;
        session: any;
        status: any;
        reasons: any;
        createdAt: Date;
    }[]>;
    approveSignal(id: string): Promise<{
        success: boolean;
        message: string;
        signalId?: undefined;
        status?: undefined;
    } | {
        success: boolean;
        signalId: string;
        status: string;
        message?: undefined;
    }>;
    rejectSignal(id: string): Promise<{
        success: boolean;
        message: string;
        signalId?: undefined;
        status?: undefined;
    } | {
        success: boolean;
        signalId: string;
        status: string;
        message?: undefined;
    }>;
    getTrades(): Promise<{
        id: string;
        date: string;
        symbol: string;
        side: string;
        setup: string;
        entry: string;
        exit: string;
        sl: string;
        pnl: string;
        rr: string;
        state: string;
    }[]>;
    getAnalytics(): Promise<{
        totalTrades: number;
        winRate: number;
        totalPnL: number;
        avgRR: number;
        profitFactor: number;
        maxDrawdown: number;
    }>;
    getJournal(): Promise<{
        id: string;
        title: string;
        sub: string;
        date: string;
        body: string;
        tags: never[];
        createdAt: Date;
    }[]>;
    createJournal(body: {
        title: string;
        content: string;
        tradeId?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        type: string;
        fromState: string | null;
        toState: string | null;
        content: string;
        reason: string | null;
        setupCandidateId: string | null;
        tradeId: string | null;
    }>;
    getBrokerStatus(): Promise<{
        connected: boolean;
        brokerName: string;
        status: import("@prisma/client").$Enums.BrokerConnectionStatus;
        balance: number;
        positions: never[];
        lastSync: Date | null | undefined;
    }>;
}
