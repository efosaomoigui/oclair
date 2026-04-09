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
var EconomicCalendarService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EconomicCalendarService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const prisma_service_1 = require("../../database/prisma.service");
const ws_gateway_1 = require("../../ws/ws.gateway");
let EconomicCalendarService = EconomicCalendarService_1 = class EconomicCalendarService {
    prisma;
    ws;
    logger = new common_1.Logger(EconomicCalendarService_1.name);
    events = [];
    constructor(prisma, ws) {
        this.prisma = prisma;
        this.ws = ws;
    }
    async refreshEvents() {
        this.logger.log('Refreshing economic calendar...');
        this.events = [
            { id: '1', title: 'Non-Farm Payrolls', impact: 'HIGH', symbol: 'USD', timestamp: new Date(Date.now() + 30 * 60000) },
            { id: '2', title: 'CPI Data', impact: 'HIGH', symbol: 'USD', timestamp: new Date(Date.now() + 45 * 60000) },
            { id: '3', title: 'EU Interest Rate Decision', impact: 'HIGH', symbol: 'EUR', timestamp: new Date(Date.now() + 120 * 60000) },
        ];
        await this.prisma.macroSnapshot.create({
            data: {
                data: { events: this.events, refreshedAt: new Date() },
            },
        });
        this.ws.broadcastMacroUpdated({ status: 'refreshed', eventCount: this.events.length });
    }
    getEventsForSymbol(symbol) {
        return this.events.filter(e => e.symbol === symbol || symbol.includes(e.symbol));
    }
    getAllEvents() {
        return this.events;
    }
};
exports.EconomicCalendarService = EconomicCalendarService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_5_MINUTES),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EconomicCalendarService.prototype, "refreshEvents", null);
exports.EconomicCalendarService = EconomicCalendarService = EconomicCalendarService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        ws_gateway_1.WsGateway])
], EconomicCalendarService);
//# sourceMappingURL=economic-calendar.service.js.map