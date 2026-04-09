"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TechnicalScorerService = void 0;
const common_1 = require("@nestjs/common");
let TechnicalScorerService = class TechnicalScorerService {
    computeScore(conditions) {
        let score = 50;
        if (conditions.isTrendAligned)
            score += 20;
        if (conditions.hasConfluence)
            score += 15;
        if (conditions.hasValueArea)
            score += 10;
        if (conditions.isPremiumDiscountValid)
            score += 5;
        return Math.min(100, Math.max(0, score));
    }
};
exports.TechnicalScorerService = TechnicalScorerService;
exports.TechnicalScorerService = TechnicalScorerService = __decorate([
    (0, common_1.Injectable)()
], TechnicalScorerService);
//# sourceMappingURL=technical-scorer.service.js.map