import { PrismaService } from '../../database/prisma.service';
export declare class JournalService {
    private prisma;
    constructor(prisma: PrismaService);
    getAllEntries(page?: number, limit?: number): Promise<{
        entries: ({
            setupCandidate: ({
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
            }) | null;
            trade: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                setupCandidateId: string;
                state: string;
                netProfit: number | null;
                entryPrice: number | null;
                exitPrice: number | null;
                size: number | null;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            type: string;
            fromState: string | null;
            toState: string | null;
            content: string;
            reason: string | null;
            setupCandidateId: string | null;
            tradeId: string | null;
        })[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    getEntry(id: string): Promise<({
        setupCandidate: ({
            symbol: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                ticker: string;
                exchange: string | null;
                source: string | null;
            };
            technicalSignal: {
                id: string;
                symbolId: string;
                technicalScore: number | null;
                timestamp: Date;
                timeframe: string;
                signalType: string;
                htfBias: string | null;
                technicalData: import("@prisma/client/runtime/client").JsonValue;
            } | null;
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
        }) | null;
        trade: ({
            orders: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                type: import("@prisma/client").$Enums.ExecutionType;
                tradeId: string;
                status: string;
                brokerOrderId: string | null;
                price: number | null;
                quantity: number | null;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            setupCandidateId: string;
            state: string;
            netProfit: number | null;
            entryPrice: number | null;
            exitPrice: number | null;
            size: number | null;
        }) | null;
    } & {
        id: string;
        createdAt: Date;
        type: string;
        fromState: string | null;
        toState: string | null;
        content: string;
        reason: string | null;
        setupCandidateId: string | null;
        tradeId: string | null;
    }) | null>;
}
