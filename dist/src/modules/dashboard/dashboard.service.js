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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const enums_1 = require("../../common/enums");
let DashboardService = class DashboardService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getOverview() {
        const [activeSetups, pendingOrders, openTrades, feedEvents, brokerConnection,] = await Promise.all([
            this.prisma.setupCandidate.count({
                where: { NOT: { lifecycleState: { in: [enums_1.TradeLifecycleState.CLOSED, enums_1.TradeLifecycleState.INVALIDATED, enums_1.TradeLifecycleState.REVIEWED] } } },
            }),
            this.prisma.order.count({ where: { status: 'PENDING' } }),
            this.prisma.trade.count({ where: { state: 'OPEN' } }),
            this.prisma.feedEvent.findMany({ take: 20, orderBy: { timestamp: 'desc' } }),
            this.prisma.brokerConnection.findFirst({ orderBy: { lastSyncAt: 'desc' } }),
        ]);
        return {
            activeSetups,
            pendingOrders,
            openTrades,
            brokerStatus: brokerConnection?.status || 'UNKNOWN',
            accountSnapshot: { balance: 0, equity: 0 },
            executionReadinessBadge: brokerConnection?.status === 'CONNECTED' ? 'READY' : 'BLOCKED',
            activeFeedEvents: feedEvents,
            timestamp: new Date(),
        };
    }
    async getSignals() {
        return this.prisma.technicalSignal.findMany({
            take: 50,
            orderBy: { timestamp: 'desc' },
            include: { symbol: true },
        });
    }
    async getApprovals() {
        return this.prisma.approval.findMany({
            where: { status: 'PENDING' },
            include: { setupCandidate: { include: { symbol: true } } },
        });
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map