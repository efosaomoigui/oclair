import { PrismaService } from '../../database/prisma.service';
import { WsGateway } from '../../ws/ws.gateway';
import { TradeLifecycleState } from '../../common/enums';
export declare class TradeLifecycleService {
    private prisma;
    private ws;
    private readonly logger;
    private readonly transitions;
    constructor(prisma: PrismaService, ws: WsGateway);
    transitionTo(setupCandidateId: string, newState: TradeLifecycleState, reason?: string): Promise<{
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
    }>;
    getCurrentState(candidate: any): TradeLifecycleState;
    getValidNextStates(state: TradeLifecycleState): TradeLifecycleState[];
    isTerminalState(state: TradeLifecycleState): boolean;
    canTransition(from: TradeLifecycleState, to: TradeLifecycleState): boolean;
}
