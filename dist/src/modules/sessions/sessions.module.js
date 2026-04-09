"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionsModule = void 0;
const common_1 = require("@nestjs/common");
const session_state_service_1 = require("./session-state.service");
const killzone_service_1 = require("./killzone.service");
const session_mode_service_1 = require("./session-mode.service");
let SessionsModule = class SessionsModule {
};
exports.SessionsModule = SessionsModule;
exports.SessionsModule = SessionsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [session_state_service_1.SessionStateService, killzone_service_1.KillzoneService, session_mode_service_1.SessionModeService],
        exports: [session_state_service_1.SessionStateService, killzone_service_1.KillzoneService, session_mode_service_1.SessionModeService],
    })
], SessionsModule);
//# sourceMappingURL=sessions.module.js.map