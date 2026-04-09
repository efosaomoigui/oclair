"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetupClassifierService = void 0;
const common_1 = require("@nestjs/common");
let SetupClassifierService = class SetupClassifierService {
    classify(parsedSignal, conditions) {
        if (parsedSignal.liquiditySweep && (parsedSignal.mss || parsedSignal.bos)) {
            return 'ICT Liquidity Sweep Continuation';
        }
        if (parsedSignal.fvg && (parsedSignal.mss || parsedSignal.bos)) {
            return 'ICT Displacement Entry';
        }
        if (parsedSignal.orderBlock) {
            return 'ICT Order Block Rejection';
        }
        return 'Generic Price Action Setup';
    }
};
exports.SetupClassifierService = SetupClassifierService;
exports.SetupClassifierService = SetupClassifierService = __decorate([
    (0, common_1.Injectable)()
], SetupClassifierService);
//# sourceMappingURL=setup-classifier.service.js.map