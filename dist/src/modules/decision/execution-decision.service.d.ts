import { PrismaService } from '../../database/prisma.service';
import { ConfidenceEngineService } from './confidence-engine.service';
import { AiReasoningService } from './ai-reasoning.service';
import { ApprovalRoutingService } from './approval-routing.service';
import { SessionModeService } from '../sessions/session-mode.service';
import { EventRiskService } from '../fundamentals/event-risk.service';
import { ExecutionType } from '../../common/enums';
export declare class ExecutionDecisionService {
    private prisma;
    private confidenceEngine;
    private reasoningService;
    private approvalRouting;
    private sessionModeService;
    private eventRiskService;
    private readonly logger;
    constructor(prisma: PrismaService, confidenceEngine: ConfidenceEngineService, reasoningService: AiReasoningService, approvalRouting: ApprovalRoutingService, sessionModeService: SessionModeService, eventRiskService: EventRiskService);
    makeDecision(setupCandidateId: string): Promise<{
        decision: ExecutionType.MARKET_BUY | ExecutionType.BUY_LIMIT | ExecutionType.WAIT | ExecutionType.INVALIDATE;
        confidence: number;
        approvalRequired: boolean;
        reasons: string[];
        reasoning: string;
    } | {
        decision: ExecutionType;
        reasons: string[];
    } | undefined>;
}
