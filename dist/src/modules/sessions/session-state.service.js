"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionStateService = void 0;
const common_1 = require("@nestjs/common");
let SessionStateService = class SessionStateService {
    getCurrentSession() {
        const hour = new Date().getUTCHours();
        if (hour >= 0 && hour < 9)
            return 'ASIA';
        if (hour >= 8 && hour < 17)
            return 'LONDON';
        if (hour >= 13 && hour < 22)
            return 'NEW_YORK';
        return 'OFF_HOURS';
    }
    getTimeToSessionCloseMinutes() {
        const now = new Date();
        const currentSession = this.getCurrentSession();
        let closeHour = 0;
        if (currentSession === 'ASIA')
            closeHour = 9;
        else if (currentSession === 'LONDON')
            closeHour = 17;
        else if (currentSession === 'NEW_YORK')
            closeHour = 22;
        else
            return 0;
        const closeTime = new Date(now);
        closeTime.setUTCHours(closeHour, 0, 0, 0);
        const diffMs = closeTime.getTime() - now.getTime();
        return Math.max(0, Math.floor(diffMs / 60000));
    }
};
exports.SessionStateService = SessionStateService;
exports.SessionStateService = SessionStateService = __decorate([
    (0, common_1.Injectable)()
], SessionStateService);
//# sourceMappingURL=session-state.service.js.map