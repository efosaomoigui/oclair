"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('broker', () => ({
    maxConnections: 5,
    syncIntervalMs: 60000,
    retryLimit: 3,
    defaultLeverage: 1,
}));
//# sourceMappingURL=broker.config.js.map