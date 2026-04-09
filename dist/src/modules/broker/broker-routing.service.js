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
var BrokerRoutingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrokerRoutingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const enums_1 = require("../../common/enums");
let BrokerRoutingService = BrokerRoutingService_1 = class BrokerRoutingService {
    prisma;
    logger = new common_1.Logger(BrokerRoutingService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async validateExecutionGate(connectionId, executionMode) {
        const connection = await this.prisma.brokerConnection.findUnique({
            where: { id: connectionId },
            include: { broker: true },
        });
        if (!connection)
            throw new common_1.BadRequestException('Broker connection not found');
        const results = {
            isActive: connection.status === enums_1.BrokerConnectionStatus.CONNECTED,
            isValidToken: !!connection.lastSyncAt,
            isSynced: connection.lastSyncAt && (Date.now() - connection.lastSyncAt.getTime() < 30000),
            hasPermission: connection.broker.isEnabled,
            accountMatch: this.checkAccountType(connection, executionMode),
            modeAllowed: true,
        };
        const failedChecks = Object.entries(results).filter(([_, passed]) => !passed);
        if (failedChecks.length > 0) {
            const reasons = failedChecks.map(([check]) => check).join(', ');
            this.logger.error(`Execution blocked on connection ${connectionId}: ${reasons}`);
            await this.prisma.feedEvent.create({
                data: {
                    type: 'broker.gate_failed',
                    payload: { connectionId, reasons: failedChecks.map(([c]) => c) },
                },
            });
            return { allowed: false, reasons: failedChecks.map(([c]) => c) };
        }
        return { allowed: true };
    }
    checkAccountType(connection, mode) {
        return true;
    }
};
exports.BrokerRoutingService = BrokerRoutingService;
exports.BrokerRoutingService = BrokerRoutingService = BrokerRoutingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BrokerRoutingService);
//# sourceMappingURL=broker-routing.service.js.map