import { PrismaService } from '../../database/prisma.service';
export declare class DashboardService {
    private prisma;
    constructor(prisma: PrismaService);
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
    getSignals(): Promise<({
        symbol: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            ticker: string;
            exchange: string | null;
            source: string | null;
        };
    } & {
        id: string;
        symbolId: string;
        technicalScore: number | null;
        timestamp: Date;
        timeframe: string;
        signalType: string;
        htfBias: string | null;
        technicalData: import("@prisma/client/runtime/client").JsonValue;
    })[]>;
    getApprovals(): Promise<({
        setupCandidate: {
            symbol: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                ticker: string;
                exchange: string | null;
                source: string | null;
            };
        } & {
            id: string;
            symbolId: string;
            signalId: string | null;
            playbookId: string | null;
            lifecycleState: import("@prisma/client").$Enums.TradeLifecycleState;
            executionMode: import("@prisma/client").$Enums.ExecutionMode;
            technicalScore: number | null;
            technicalBias: string | null;
            setupType: string | null;
            entryZoneLow: number | null;
            entryZoneHigh: number | null;
            invalidIf: string | null;
            technicalSummary: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        reason: string | null;
        setupCandidateId: string;
        approver: string | null;
        status: string;
    })[]>;
}
