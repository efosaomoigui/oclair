import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { ConfidenceEngineService } from './confidence-engine.service';
import { AiReasoningService } from './ai-reasoning.service';
import { ApprovalRoutingService } from './approval-routing.service';
import { SessionModeService } from '../sessions/session-mode.service';
import { EventRiskService } from '../fundamentals/event-risk.service';
import { ExecutionType, ExecutionMode, BrokerConnectionStatus } from '../../common/enums';

@Injectable()
export class ExecutionDecisionService {
  private readonly logger = new Logger(ExecutionDecisionService.name);

  constructor(
    private prisma: PrismaService,
    private confidenceEngine: ConfidenceEngineService,
    private reasoningService: AiReasoningService,
    private approvalRouting: ApprovalRoutingService,
    private sessionModeService: SessionModeService,
    private eventRiskService: EventRiskService,
  ) {}

  async makeDecision(setupCandidateId: string) {
    const candidate = await this.prisma.setupCandidate.findUnique({
      where: { id: setupCandidateId },
      include: { symbol: true },
    });

    if (!candidate) return;

    // 1. Check Broker Connection (Rule: Blocked if not CONNECTED)
    const activeConnection = await this.prisma.brokerConnection.findFirst({
      where: { status: BrokerConnectionStatus.CONNECTED },
    });

    if (!activeConnection) {
      this.logger.warn(`Execution blocked: No active broker connection for ${setupCandidateId}`);
      return { decision: ExecutionType.WAIT, reasons: ['No active broker connection'] };
    }

    // 2. Gather context
    const sessionMode = this.sessionModeService.getCurrentMode();
    const eventRisk = this.eventRiskService.computeEventRisk(candidate.symbol.ticker);
    
    const technicalScore = candidate.technicalScore || 0;
    const fundamentalScore = 75; // Placeholder for now

    // 3. Compute Confidence
    const confidence = this.confidenceEngine.computeConfidence(
      technicalScore,
      fundamentalScore,
      sessionMode,
      true, // Assuming playbook alignment for now
    );

    // 4. Decision Logic
    let decision = ExecutionType.WAIT;
    const reasons: string[] = [];

    if (confidence > 80) {
      if (candidate.setupType?.includes('Liquidity Sweep')) {
        decision = ExecutionType.MARKET_BUY; // Requires live confirmation
        reasons.push('High confidence liquidity sweep requires live confirmation');
      } else {
        decision = ExecutionType.BUY_LIMIT; // Clean zone
        reasons.push('Clear HTF bias and clean entry zone identified');
      }
    } else if (confidence < 40) {
      decision = ExecutionType.INVALIDATE;
      reasons.push('Low confidence signal context has collapsed');
    }

    // 5. Generate Reasoning
    const reasoning = this.reasoningService.generateReasoning({
      technicalBias: candidate.technicalBias,
      setupType: candidate.setupType,
      fundamentalScore,
      eventRisk,
      sessionMode,
      confidence,
    });

    const result = {
      decision,
      confidence,
      approvalRequired: candidate.executionMode === ExecutionMode.ASSISTED,
      reasons,
      reasoning,
    };

    // 6. Handle Approval Routing
    if (result.approvalRequired && decision !== ExecutionType.WAIT) {
      await this.approvalRouting.createApprovalRequest(candidate.id, result);
    }

    return result;
  }
}
