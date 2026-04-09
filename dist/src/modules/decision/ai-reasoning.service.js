"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiReasoningService = void 0;
const common_1 = require("@nestjs/common");
let AiReasoningService = class AiReasoningService {
    generateReasoning(context) {
        const { technicalBias, setupType, fundamentalScore, eventRisk, sessionMode, confidence } = context;
        const riskPart = eventRisk === 'HIGH'
            ? `CAUTION: High event risk detected.`
            : 'Fundamental risk managed.';
        const sessionPart = sessionMode === 'ACTIVE_SESSION'
            ? `Aligned with ${sessionMode} liquidity.`
            : `Operating in ${sessionMode} mode.`;
        return `${technicalBias} bias confirmed for ${setupType}. ${riskPart} ${sessionPart} Total confidence calculated at ${confidence.toFixed(1)}%.`;
    }
};
exports.AiReasoningService = AiReasoningService;
exports.AiReasoningService = AiReasoningService = __decorate([
    (0, common_1.Injectable)()
], AiReasoningService);
//# sourceMappingURL=ai-reasoning.service.js.map