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
var SchedulerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchedulerService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const broker_sync_service_1 = require("../broker/broker-sync.service");
const trade_lifecycle_service_1 = require("../decision/trade-lifecycle.service");
const trade_management_service_1 = require("../decision/trade-management.service");
const session_mode_service_1 = require("../sessions/session-mode.service");
const economic_calendar_service_1 = require("../fundamentals/economic-calendar.service");
const dashboard_service_1 = require("../dashboard/dashboard.service");
const enums_1 = require("../../common/enums");
const prisma_service_1 = require("../../database/prisma.service");
let SchedulerService = SchedulerService_1 = class SchedulerService {
    brokerSync;
    lifecycle;
    tradeManagement;
    sessionMode;
    fundamentals;
    dashboard;
    prisma;
    logger = new common_1.Logger(SchedulerService_1.name);
    tickCount = 0;
    constructor(brokerSync, lifecycle, tradeManagement, sessionMode, fundamentals, dashboard, prisma) {
        this.brokerSync = brokerSync;
        this.lifecycle = lifecycle;
        this.tradeManagement = tradeManagement;
        this.sessionMode = sessionMode;
        this.fundamentals = fundamentals;
        this.dashboard = dashboard;
        this.prisma = prisma;
    }
    async handleTick() {
        this.tickCount++;
        const mode = this.sessionMode.getCurrentMode();
        const isActive = mode === enums_1.SessionMode.ACTIVE_SESSION || mode === enums_1.SessionMode.HIGH_ALERT;
        if (isActive || this.tickCount % 6 === 0) {
            await this.safeRun('BrokerSync', () => this.brokerSync.syncAllAccounts());
        }
        if (isActive) {
            await this.safeRun('TradeManagement', async () => {
                await this.tradeManagement.updatePnLSnapshots();
                await this.tradeManagement.checkManagementTriggers();
            });
        }
        if (this.tickCount % 3 === 0) {
            await this.safeRun('SetupEvaluation', () => this.reevaluateCandidates());
        }
        if (this.tickCount % 6 === 0) {
            this.logger.debug('Refreshing dashboard metrics cache...');
        }
        if (this.tickCount % 12 === 0) {
            await this.safeRun('SignalAging', () => this.cleanupExpiredSignals());
        }
        if (this.tickCount % 60 === 0) {
            await this.safeRun('Fundamentals', () => this.fundamentals.refreshEvents());
        }
        if (this.tickCount >= 720)
            this.tickCount = 0;
    }
    async safeRun(jobName, jobFn) {
        try {
            await jobFn();
        }
        catch (error) {
            this.logger.error(`Error in scheduled job [${jobName}]: ${error.message}`);
        }
    }
    async reevaluateCandidates() {
        this.logger.log('Reevaluating active setup candidates...');
        const activeCandidates = await this.prisma.setupCandidate.findMany({
            where: { NOT: { lifecycleState: { in: [enums_1.TradeLifecycleState.CLOSED, enums_1.TradeLifecycleState.INVALIDATED, enums_1.TradeLifecycleState.REVIEWED] } } },
        });
    }
    async cleanupExpiredSignals() {
        this.logger.log('Cleaning up expired technical signals...');
        const expiryTime = new Date(Date.now() - 4 * 60 * 60 * 1000);
        await this.prisma.technicalSignal.deleteMany({
            where: { timestamp: { lt: expiryTime } },
        });
    }
};
exports.SchedulerService = SchedulerService;
__decorate([
    (0, schedule_1.Interval)(5000),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SchedulerService.prototype, "handleTick", null);
exports.SchedulerService = SchedulerService = SchedulerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [broker_sync_service_1.BrokerSyncService,
        trade_lifecycle_service_1.TradeLifecycleService,
        trade_management_service_1.TradeManagementService,
        session_mode_service_1.SessionModeService,
        economic_calendar_service_1.EconomicCalendarService,
        dashboard_service_1.DashboardService,
        prisma_service_1.PrismaService])
], SchedulerService);
//# sourceMappingURL=scheduler.service.js.map