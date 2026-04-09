import { PrismaService } from '../../database/prisma.service';
export declare class AnalyticsService {
    private prisma;
    constructor(prisma: PrismaService);
    getPerformance(startDate?: Date, endDate?: Date): Promise<{
        totalPnL: number;
        totalTrades: number;
        winRate: number;
        expectancy: number;
        maxDrawdown: number;
        currentStreak: number;
    }>;
    getBreakdowns(): Promise<{
        bySetupType: (import("@prisma/client").Prisma.PickEnumerable<import("@prisma/client").Prisma.SetupCandidateGroupByOutputType, "setupType"[]> & {
            _count: {
                id: number;
            };
        })[];
        bySymbol: never[];
        bySession: never[];
    }>;
}
