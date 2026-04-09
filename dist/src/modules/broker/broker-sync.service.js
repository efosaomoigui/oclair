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
var BrokerSyncService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrokerSyncService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const prisma_service_1 = require("../../database/prisma.service");
const mock_broker_adapter_service_1 = require("./mock-broker-adapter.service");
const broker_token_service_1 = require("./broker-token.service");
const ws_gateway_1 = require("../../ws/ws.gateway");
let BrokerSyncService = BrokerSyncService_1 = class BrokerSyncService {
    prisma;
    adapter;
    tokenService;
    ws;
    logger = new common_1.Logger(BrokerSyncService_1.name);
    constructor(prisma, adapter, tokenService, ws) {
        this.prisma = prisma;
        this.adapter = adapter;
        this.tokenService = tokenService;
        this.ws = ws;
    }
    async syncAllAccounts() {
        this.logger.log('Starting global broker synchronization...');
        const connections = await this.prisma.brokerConnection.findMany({
            include: { broker: { include: { accounts: true } } },
        });
        for (const connection of connections) {
            try {
                const credentials = await this.prisma.brokerCredentials.findUnique({
                    where: { brokerId: connection.brokerId },
                });
                if (!credentials)
                    continue;
                const decryptedCreds = {
                    key: this.tokenService.decrypt(credentials.encryptedKey),
                    secret: this.tokenService.decrypt(credentials.encryptedSecret),
                };
                const accountInfo = await this.adapter.getAccountInfo(decryptedCreds);
                await this.prisma.brokerAccount.updateMany({
                    where: { brokerId: connection.brokerId, accountId: accountInfo.accountId },
                    data: { balance: accountInfo.balance, updatedAt: new Date() },
                });
                const positions = await this.adapter.getPositions(decryptedCreds);
                await this.prisma.brokerConnection.update({
                    where: { id: connection.id },
                    data: { lastSyncAt: new Date() },
                });
                this.ws.broadcastBrokerStatus({ connectionId: connection.id, status: connection.status });
            }
            catch (err) {
                this.logger.error(`Failed to sync broker ${connection.brokerId}: ${err.message}`);
            }
        }
    }
};
exports.BrokerSyncService = BrokerSyncService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BrokerSyncService.prototype, "syncAllAccounts", null);
exports.BrokerSyncService = BrokerSyncService = BrokerSyncService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        mock_broker_adapter_service_1.MockBrokerAdapter,
        broker_token_service_1.BrokerTokenService,
        ws_gateway_1.WsGateway])
], BrokerSyncService);
//# sourceMappingURL=broker-sync.service.js.map