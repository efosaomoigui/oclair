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
var TradeLifecycleService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradeLifecycleService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const ws_gateway_1 = require("../../ws/ws.gateway");
const enums_1 = require("../../common/enums");
let TradeLifecycleService = TradeLifecycleService_1 = class TradeLifecycleService {
    prisma;
    ws;
    logger = new common_1.Logger(TradeLifecycleService_1.name);
    transitions = {
        [enums_1.TradeLifecycleState.WATCHING]: [enums_1.TradeLifecycleState.SETUP_IDENTIFIED, enums_1.TradeLifecycleState.INVALIDATED],
        [enums_1.TradeLifecycleState.SETUP_IDENTIFIED]: [enums_1.TradeLifecycleState.ZONE_MARKED, enums_1.TradeLifecycleState.INVALIDATED],
        [enums_1.TradeLifecycleState.ZONE_MARKED]: [enums_1.TradeLifecycleState.WAITING_FOR_RETRACEMENT, enums_1.TradeLifecycleState.INVALIDATED],
        [enums_1.TradeLifecycleState.WAITING_FOR_RETRACEMENT]: [enums_1.TradeLifecycleState.REVALIDATION_PENDING, enums_1.TradeLifecycleState.INVALIDATED],
        [enums_1.TradeLifecycleState.REVALIDATION_PENDING]: [enums_1.TradeLifecycleState.READY_TO_EXECUTE, enums_1.TradeLifecycleState.INVALIDATED],
        [enums_1.TradeLifecycleState.READY_TO_EXECUTE]: [enums_1.TradeLifecycleState.EXECUTED, enums_1.TradeLifecycleState.INVALIDATED],
        [enums_1.TradeLifecycleState.EXECUTED]: [enums_1.TradeLifecycleState.MANAGING, enums_1.TradeLifecycleState.INVALIDATED],
        [enums_1.TradeLifecycleState.MANAGING]: [enums_1.TradeLifecycleState.CLOSED, enums_1.TradeLifecycleState.INVALIDATED],
        [enums_1.TradeLifecycleState.CLOSED]: [enums_1.TradeLifecycleState.REVIEWED],
        [enums_1.TradeLifecycleState.INVALIDATED]: [enums_1.TradeLifecycleState.REVIEWED],
        [enums_1.TradeLifecycleState.REVIEWED]: [],
    };
    constructor(prisma, ws) {
        this.prisma = prisma;
        this.ws = ws;
    }
    async transitionTo(setupCandidateId, newState, reason) {
        const candidate = await this.prisma.setupCandidate.findUnique({
            where: { id: setupCandidateId },
        });
        if (!candidate) {
            throw new common_1.BadRequestException(`SetupCandidate ${setupCandidateId} not found`);
        }
        const fromState = candidate.lifecycleState;
        if (!this.canTransition(fromState, newState)) {
            throw new common_1.BadRequestException(`Invalid state transition from ${fromState} to ${newState}. Valid next states: ${this.getValidNextStates(fromState).join(', ')}`);
        }
        const updatedCandidate = await this.prisma.setupCandidate.update({
            where: { id: setupCandidateId },
            data: { lifecycleState: newState },
        });
        await this.prisma.journalEntry.create({
            data: {
                setupCandidateId,
                type: 'STATE_TRANSITION',
                fromState,
                toState: newState,
                content: `Transitioned from ${fromState} to ${newState}`,
                reason,
            },
        });
        await this.prisma.feedEvent.create({
            data: {
                type: 'setup.updated',
                payload: {
                    setupCandidateId,
                    fromState,
                    toState: newState,
                    reason,
                },
            },
        });
        this.ws.broadcastSetupUpdated({
            setupCandidateId,
            fromState,
            toState: newState,
            reason,
            timestamp: new Date(),
        });
        this.logger.log(`SetupCandidate ${setupCandidateId} transitioned: ${fromState} -> ${newState}`);
        return updatedCandidate;
    }
    getCurrentState(candidate) {
        return candidate.lifecycleState;
    }
    getValidNextStates(state) {
        return this.transitions[state] || [];
    }
    isTerminalState(state) {
        return this.getValidNextStates(state).length === 0;
    }
    canTransition(from, to) {
        return this.transitions[from]?.includes(to) || false;
    }
};
exports.TradeLifecycleService = TradeLifecycleService;
exports.TradeLifecycleService = TradeLifecycleService = TradeLifecycleService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        ws_gateway_1.WsGateway])
], TradeLifecycleService);
//# sourceMappingURL=trade-lifecycle.service.js.map