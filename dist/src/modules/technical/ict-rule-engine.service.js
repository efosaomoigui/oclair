"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IctRuleEngineService = void 0;
const common_1 = require("@nestjs/common");
let IctRuleEngineService = class IctRuleEngineService {
    evaluate(parsedSignal) {
        const conditions = {
            isTrendAligned: parsedSignal.signal === parsedSignal.htfBias,
            hasConfluence: parsedSignal.bos || parsedSignal.mss || parsedSignal.liquiditySweep,
            hasValueArea: parsedSignal.fvg || parsedSignal.orderBlock,
            isPremiumDiscountValid: this.validatePremiumDiscount(parsedSignal),
        };
        return conditions;
    }
    validatePremiumDiscount(signal) {
        if (signal.signal === 'BUY') {
            return signal.premiumDiscount === 'DISCOUNT' || signal.premiumDiscount === 'EQUILIBRIUM';
        }
        if (signal.signal === 'SELL') {
            return signal.premiumDiscount === 'PREMIUM' || signal.premiumDiscount === 'EQUILIBRIUM';
        }
        return false;
    }
};
exports.IctRuleEngineService = IctRuleEngineService;
exports.IctRuleEngineService = IctRuleEngineService = __decorate([
    (0, common_1.Injectable)()
], IctRuleEngineService);
//# sourceMappingURL=ict-rule-engine.service.js.map