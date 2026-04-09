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
var TradeManagementService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradeManagementService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const ws_gateway_1 = require("../../ws/ws.gateway");
let TradeManagementService = TradeManagementService_1 = class TradeManagementService {
    prisma;
    ws;
    logger = new common_1.Logger(TradeManagementService_1.name);
    constructor(prisma, ws) {
        this.prisma = prisma;
        this.ws = ws;
    }
    async updatePnLSnapshots() {
        this.logger.debug('Updating PnL snapshots for open trades...');
        const openTrades = await this.prisma.trade.findMany({
            where: { state: 'OPEN' },
        });
        for (const trade of openTrades) {
            await this.prisma.trade.update({
                where: { id: trade.id },
                data: { updatedAt: new Date() },
            });
            this.ws.broadcastTradeUpdated({ tradeId: trade.id, pnl: trade.netProfit });
        }
    }
    async checkManagementTriggers() {
    }
};
exports.TradeManagementService = TradeManagementService;
exports.TradeManagementService = TradeManagementService = TradeManagementService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        ws_gateway_1.WsGateway])
], TradeManagementService);
//# sourceMappingURL=trade-management.service.js.map