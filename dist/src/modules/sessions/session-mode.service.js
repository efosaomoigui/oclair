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
var SessionModeService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionModeService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const enums_1 = require("../../common/enums");
const killzone_service_1 = require("./killzone.service");
const event_risk_service_1 = require("../fundamentals/event-risk.service");
const ws_gateway_1 = require("../../ws/ws.gateway");
let SessionModeService = SessionModeService_1 = class SessionModeService {
    killzone;
    eventRisk;
    ws;
    currentMode = enums_1.SessionMode.PASSIVE_MONITORING;
    logger = new common_1.Logger(SessionModeService_1.name);
    constructor(killzone, eventRisk, ws) {
        this.killzone = killzone;
        this.eventRisk = eventRisk;
        this.ws = ws;
    }
    async evaluateSessionMode() {
        let nextMode = enums_1.SessionMode.PASSIVE_MONITORING;
        const isKZ = this.killzone.isKillzone();
        const risk = this.eventRisk.computeEventRisk('ALL', 60);
        if (risk === 'HIGH') {
            nextMode = enums_1.SessionMode.HIGH_ALERT;
        }
        else if (isKZ) {
            nextMode = enums_1.SessionMode.ACTIVE_SESSION;
        }
        if (nextMode !== this.currentMode) {
            this.logger.log(`Session mode change: ${this.currentMode} -> ${nextMode}`);
            this.currentMode = nextMode;
            this.ws.broadcastSessionUpdated({
                mode: this.currentMode,
                timestamp: new Date(),
            });
        }
    }
    getCurrentMode() {
        return this.currentMode;
    }
};
exports.SessionModeService = SessionModeService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SessionModeService.prototype, "evaluateSessionMode", null);
exports.SessionModeService = SessionModeService = SessionModeService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [killzone_service_1.KillzoneService,
        event_risk_service_1.EventRiskService,
        ws_gateway_1.WsGateway])
], SessionModeService);
//# sourceMappingURL=session-mode.service.js.map