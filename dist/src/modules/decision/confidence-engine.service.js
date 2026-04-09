"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfidenceEngineService = void 0;
const common_1 = require("@nestjs/common");
const enums_1 = require("../../common/enums");
let ConfidenceEngineService = class ConfidenceEngineService {
    computeConfidence(technicalScore, fundamentalScore, sessionMode, playbookAlignment) {
        let weight = 0;
        const sessionWeights = {
            [enums_1.SessionMode.HIGH_ALERT]: 1.2,
            [enums_1.SessionMode.ACTIVE_SESSION]: 1.0,
            [enums_1.SessionMode.PASSIVE_MONITORING]: 0.7,
        };
        const modeWeight = sessionWeights[sessionMode] || 1.0;
        const baseConfidence = (technicalScore * 0.7) + (fundamentalScore * 0.3);
        const alignmentBonus = playbookAlignment ? 10 : 0;
        let confidence = (baseConfidence + alignmentBonus) * modeWeight;
        return Math.min(100, Math.max(0, confidence));
    }
};
exports.ConfidenceEngineService = ConfidenceEngineService;
exports.ConfidenceEngineService = ConfidenceEngineService = __decorate([
    (0, common_1.Injectable)()
], ConfidenceEngineService);
//# sourceMappingURL=confidence-engine.service.js.map