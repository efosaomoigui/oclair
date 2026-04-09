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
exports.EventRiskService = void 0;
const common_1 = require("@nestjs/common");
const economic_calendar_service_1 = require("./economic-calendar.service");
let EventRiskService = class EventRiskService {
    calendar;
    constructor(calendar) {
        this.calendar = calendar;
    }
    computeEventRisk(symbol, windowMinutes = 60) {
        const events = this.calendar.getEventsForSymbol(symbol);
        const now = Date.now();
        const windowMs = windowMinutes * 60000;
        const nearEvents = events.filter(e => {
            const timeDiff = e.timestamp.getTime() - now;
            return timeDiff > 0 && timeDiff <= windowMs;
        });
        if (nearEvents.some(e => e.impact === 'HIGH'))
            return 'HIGH';
        if (nearEvents.some(e => e.impact === 'MEDIUM'))
            return 'MEDIUM';
        return 'LOW';
    }
};
exports.EventRiskService = EventRiskService;
exports.EventRiskService = EventRiskService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [economic_calendar_service_1.EconomicCalendarService])
], EventRiskService);
//# sourceMappingURL=event-risk.service.js.map