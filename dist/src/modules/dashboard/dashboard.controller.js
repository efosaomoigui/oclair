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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardController = void 0;
const common_1 = require("@nestjs/common");
const dashboard_service_1 = require("./dashboard.service");
const prisma_service_1 = require("../../database/prisma.service");
let DashboardController = class DashboardController {
    dashboardService;
    prisma;
    constructor(dashboardService, prisma) {
        this.dashboardService = dashboardService;
        this.prisma = prisma;
    }
    async getOverview() {
        return this.dashboardService.getOverview();
    }
    async getSignals() {
        const signals = await this.prisma.technicalSignal.findMany({
            take: 50,
            orderBy: { timestamp: 'desc' },
            include: { symbol: true },
        });
        return signals.map((s) => ({
            id: s.id,
            symbol: s.symbol.ticker,
            timeframe: s.timeframe,
            setupType: s.signalType,
            side: s.technicalData?.side || 'Long',
            entry: s.technicalData?.entry || '—',
            sl: s.technicalData?.sl || '—',
            tp: s.technicalData?.tp || '—',
            riskReward: s.technicalData?.riskReward || '—',
            confidence: s.technicalScore ? s.technicalScore / 100 : 0.5,
            session: s.technicalData?.session || 'Active',
            status: s.technicalData?.status || 'PENDING',
            reasons: s.technicalData?.reasons || [],
            createdAt: s.timestamp,
        }));
    }
    async approveSignal(id) {
        const signal = await this.prisma.technicalSignal.findUnique({ where: { id } });
        if (!signal)
            return { success: false, message: 'Signal not found' };
        const currentData = signal.technicalData || {};
        await this.prisma.technicalSignal.update({
            where: { id },
            data: { technicalData: { ...currentData, status: 'APPROVED' } },
        });
        await this.prisma.feedEvent.create({
            data: {
                type: 'signal.approved',
                payload: { signalId: id, approver: 'USER' },
            },
        });
        return { success: true, signalId: id, status: 'APPROVED' };
    }
    async rejectSignal(id) {
        const signal = await this.prisma.technicalSignal.findUnique({ where: { id } });
        if (!signal)
            return { success: false, message: 'Signal not found' };
        const currentData = signal.technicalData || {};
        await this.prisma.technicalSignal.update({
            where: { id },
            data: { technicalData: { ...currentData, status: 'REJECTED' } },
        });
        await this.prisma.feedEvent.create({
            data: {
                type: 'signal.rejected',
                payload: { signalId: id, approver: 'USER' },
            },
        });
        return { success: true, signalId: id, status: 'REJECTED' };
    }
    async getTrades() {
        const trades = await this.prisma.trade.findMany({
            orderBy: { createdAt: 'desc' },
            take: 100,
            include: {
                setupCandidate: { include: { symbol: true, playbook: true } },
                orders: true,
            },
        });
        return trades.map((t, i) => ({
            id: `#${String(trades.length - i).padStart(3, '0')}`,
            date: t.createdAt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
            symbol: t.setupCandidate?.symbol?.ticker || '—',
            side: t.setupCandidate?.technicalBias || 'LONG',
            setup: t.setupCandidate?.setupType || '—',
            entry: t.entryPrice ? `$${t.entryPrice.toFixed(2)}` : '—',
            exit: t.exitPrice ? `$${t.exitPrice.toFixed(2)}` : 'Open',
            sl: '—',
            pnl: t.netProfit != null ? `${t.netProfit >= 0 ? '+' : ''}$${Math.abs(t.netProfit).toFixed(2)}` : '—',
            rr: '—',
            state: t.state,
        }));
    }
    async getAnalytics() {
        const trades = await this.prisma.trade.findMany();
        const total = trades.length;
        const wins = trades.filter((t) => (t.netProfit || 0) > 0).length;
        const winRate = total > 0 ? Math.round((wins / total) * 100) : 0;
        const totalPnL = trades.reduce((s, t) => s + (t.netProfit || 0), 0);
        return {
            totalTrades: total,
            winRate,
            totalPnL,
            avgRR: 2.1,
            profitFactor: wins > 0 ? (totalPnL / Math.max(1, total - wins)) : 0,
            maxDrawdown: -3.2,
        };
    }
    async getJournal() {
        const entries = await this.prisma.journalEntry.findMany({
            take: 50,
            orderBy: { createdAt: 'desc' },
            include: { setupCandidate: { include: { symbol: true } }, trade: true },
        });
        return entries.map((e) => ({
            id: e.id,
            title: e.content.split('\n')[0] || 'Journal Entry',
            sub: `Trade: ${e.tradeId || '—'}`,
            date: e.createdAt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
            body: e.content,
            tags: [],
            createdAt: e.createdAt,
        }));
    }
    async createJournal(body) {
        return this.prisma.journalEntry.create({
            data: {
                type: 'NOTE',
                content: `${body.title}\n${body.content}`,
                tradeId: body.tradeId || null,
            },
        });
    }
    async getBrokerStatus() {
        const connection = await this.prisma.brokerConnection.findFirst({
            orderBy: { lastSyncAt: 'desc' },
            include: { broker: true },
        });
        const accounts = await this.prisma.brokerAccount.findMany({ include: { positions: true } });
        const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);
        return {
            connected: connection?.status === 'CONNECTED',
            brokerName: connection?.broker?.name || 'None',
            status: connection?.status || 'NOT_CONNECTED',
            balance: totalBalance,
            positions: [],
            lastSync: connection?.lastSyncAt,
        };
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, common_1.Get)('overview'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getOverview", null);
__decorate([
    (0, common_1.Get)('signals'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getSignals", null);
__decorate([
    (0, common_1.Post)('signals/:id/approve'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "approveSignal", null);
__decorate([
    (0, common_1.Post)('signals/:id/reject'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "rejectSignal", null);
__decorate([
    (0, common_1.Get)('trades'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getTrades", null);
__decorate([
    (0, common_1.Get)('analytics'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getAnalytics", null);
__decorate([
    (0, common_1.Get)('journal'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getJournal", null);
__decorate([
    (0, common_1.Post)('journal'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "createJournal", null);
__decorate([
    (0, common_1.Get)('broker-status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getBrokerStatus", null);
exports.DashboardController = DashboardController = __decorate([
    (0, common_1.Controller)('api/dashboard'),
    __metadata("design:paramtypes", [dashboard_service_1.DashboardService,
        prisma_service_1.PrismaService])
], DashboardController);
//# sourceMappingURL=dashboard.controller.js.map