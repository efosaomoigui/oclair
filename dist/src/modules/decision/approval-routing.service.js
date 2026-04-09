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
var ApprovalRoutingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApprovalRoutingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const ws_gateway_1 = require("../../ws/ws.gateway");
let ApprovalRoutingService = ApprovalRoutingService_1 = class ApprovalRoutingService {
    prisma;
    ws;
    logger = new common_1.Logger(ApprovalRoutingService_1.name);
    constructor(prisma, ws) {
        this.prisma = prisma;
        this.ws = ws;
    }
    async createApprovalRequest(setupCandidateId, decisionData) {
        const approval = await this.prisma.approval.create({
            data: {
                setupCandidateId,
                approver: 'USER',
                status: 'PENDING',
                reason: decisionData.reasons.join('; '),
            },
        });
        this.ws.broadcastApprovalCreated({
            id: approval.id,
            setupCandidateId,
            decision: decisionData.decision,
            confidence: decisionData.confidence,
        });
        this.logger.log(`Created PENDING approval for setup ${setupCandidateId}`);
        return approval;
    }
    async resolveApproval(approvalId, status, reason) {
        const approval = await this.prisma.approval.update({
            where: { id: approvalId },
            data: { status, reason },
        });
        this.ws.broadcastApprovalUpdated({
            id: approvalId,
            status,
            reason,
        });
        return approval;
    }
};
exports.ApprovalRoutingService = ApprovalRoutingService;
exports.ApprovalRoutingService = ApprovalRoutingService = ApprovalRoutingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        ws_gateway_1.WsGateway])
], ApprovalRoutingService);
//# sourceMappingURL=approval-routing.service.js.map