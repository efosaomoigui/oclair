"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SignalParserService = void 0;
const common_1 = require("@nestjs/common");
let SignalParserService = class SignalParserService {
    parse(payload) {
        return {
            symbol: payload.symbol,
            timeframe: payload.timeframe,
            signal: payload.signal,
            htfBias: payload.htf_bias,
            bos: !!payload.bos,
            mss: !!payload.mss,
            liquiditySweep: !!payload.liquidity_sweep,
            fvg: !!payload.fvg,
            orderBlock: !!payload.order_block,
            premiumDiscount: payload.premium_discount,
            entryPrice: parseFloat(payload.entry_price),
            stopLoss: parseFloat(payload.stop_loss),
            tp1: parseFloat(payload.tp1),
            tp2: parseFloat(payload.tp2),
            session: payload.session,
        };
    }
};
exports.SignalParserService = SignalParserService;
exports.SignalParserService = SignalParserService = __decorate([
    (0, common_1.Injectable)()
], SignalParserService);
//# sourceMappingURL=signal-parser.service.js.map