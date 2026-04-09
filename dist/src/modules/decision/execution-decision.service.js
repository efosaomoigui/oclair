"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ExecutionDecisionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExecutionDecisionService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const confidence_engine_service_1 = require("./confidence-engine.service");
const ai_reasoning_service_1 = require("./ai-reasoning.service");
const approval_routing_service_1 = require("./approval-routing.service");
const session_mode_service_1 = require("../sessions/session-mode.service");
const event_risk_service_1 = require("../fundamentals/event-risk.service");
const enums_1 = require("../../common/enums");
let ExecutionDecisionService = ExecutionDecisionService_1 = class ExecutionDecisionService {
    prisma;
    confidenceEngine;
    reasoningService;
    approvalRouting;
    sessionModeService;
    eventRiskService;
    logger = new common_1.Logger(ExecutionDecisionService_1.name);
    constructor(prisma, confidenceEngine, reasoningService, approvalRouting, sessionModeService, eventRiskService) {
        this.prisma = prisma;
        this.confidenceEngine = confidenceEngine;
        this.reasoningService = reasoningService;
        this.approvalRouting = approvalRouting;
        this.sessionModeService = sessionModeService;
        this.eventRiskService = eventRiskService;
    }
    async makeDecision(setupCandidateId) {
        const candidate = await this.prisma.setupCandidate.findUnique({
            where: { id: setupCandidateId },
            include: { symbol: true },
        });
        if (!candidate)
            return;
        const activeConnection = await this.prisma.brokerConnection.findFirst({
            where: { status: enums_1.BrokerConnectionStatus.CONNECTED },
        });
        if (!activeConnection) {
            this.logger.warn(`Execution blocked: No active broker connection for ${setupCandidateId}`);
            return { decision: enums_1.ExecutionType.WAIT, reasons: ['No active broker connection'] };
        }
        const sessionMode = this.sessionModeService.getCurrentMode();
        const eventRisk = this.eventRiskService.computeEventRisk(candidate.symbol.ticker);
        const technicalScore = candidate.technicalScore || 0;
        const fundamentalScore = 75;
        const confidence = this.confidenceEngine.computeConfidence(technicalScore, fundamentalScore, sessionMode, true);
        let decision = enums_1.ExecutionType.WAIT;
        const reasons = [];
        if (confidence > 80) {
            if (candidate.setupType?.includes('Liquidity Sweep')) {
                decision = enums_1.ExecutionType.MARKET_BUY;
                reasons.push('High confidence liquidity sweep requires live confirmation');
            }
            else {
                decision = enums_1.ExecutionType.BUY_LIMIT;
                reasons.push('Clear HTF bias and clean entry zone identified');
            }
        }
        else if (confidence < 40) {
            decision = enums_1.ExecutionType.INVALIDATE;
            reasons.push('Low confidence signal context has collapsed');
        }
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
            approvalRequired: candidate.executionMode === enums_1.ExecutionMode.ASSISTED,
            reasons,
            reasoning,
        };
        if (result.approvalRequired && decision !== enums_1.ExecutionType.WAIT) {
            await this.approvalRouting.createApprovalRequest(candidate.id, result);
        }
        return result;
    }
};
exports.ExecutionDecisionService = ExecutionDecisionService;
exports.ExecutionDecisionService = ExecutionDecisionService = ExecutionDecisionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        confidence_engine_service_1.ConfidenceEngineService,
        ai_reasoning_service_1.AiReasoningService,
        approval_routing_service_1.ApprovalRoutingService,
        session_mode_service_1.SessionModeService,
        event_risk_service_1.EventRiskService])
], ExecutionDecisionService);
//# sourceMappingURL=execution-decision.service.js.map