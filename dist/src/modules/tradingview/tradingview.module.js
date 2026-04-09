"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradingviewModule = void 0;
const common_1 = require("@nestjs/common");
const tradingview_controller_1 = require("./tradingview.controller");
const tradingview_service_1 = require("./tradingview.service");
const technical_module_1 = require("../technical/technical.module");
let TradingviewModule = class TradingviewModule {
};
exports.TradingviewModule = TradingviewModule;
exports.TradingviewModule = TradingviewModule = __decorate([
    (0, common_1.Module)({
        imports: [technical_module_1.TechnicalModule],
        controllers: [tradingview_controller_1.TradingviewController],
        providers: [tradingview_service_1.TradingviewService],
        exports: [tradingview_service_1.TradingviewService],
    })
], TradingviewModule);
//# sourceMappingURL=tradingview.module.js.map