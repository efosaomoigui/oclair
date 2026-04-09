"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('trading', () => ({
    maxOpenTrades: 10,
    minTechnicalScore: 70,
    defaultStopLossPct: 1.5,
    defaultTakeProfitPct: 3.0,
    riskPerTradePct: 1.0,
}));
//# sourceMappingURL=trading.config.js.map