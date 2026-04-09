"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const path_1 = require("path");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const schedule_1 = require("@nestjs/schedule");
const prisma_module_1 = require("./database/prisma.module");
const ws_module_1 = require("./ws/ws.module");
const tradingview_module_1 = require("./modules/tradingview/tradingview.module");
const technical_module_1 = require("./modules/technical/technical.module");
const decision_module_1 = require("./modules/decision/decision.module");
const fundamentals_module_1 = require("./modules/fundamentals/fundamentals.module");
const sessions_module_1 = require("./modules/sessions/sessions.module");
const broker_module_1 = require("./modules/broker/broker.module");
const scheduler_module_1 = require("./modules/scheduler/scheduler.module");
const dashboard_module_1 = require("./modules/dashboard/dashboard.module");
const journal_module_1 = require("./modules/journal/journal.module");
const analytics_module_1 = require("./modules/analytics/analytics.module");
const serve_static_1 = require("@nestjs/serve-static");
const env_config_1 = __importDefault(require("./config/env.config"));
const broker_config_1 = __importDefault(require("./config/broker.config"));
const trading_config_1 = __importDefault(require("./config/trading.config"));
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [env_config_1.default, broker_config_1.default, trading_config_1.default],
            }),
            schedule_1.ScheduleModule.forRoot(),
            prisma_module_1.PrismaModule,
            ws_module_1.WsModule,
            tradingview_module_1.TradingviewModule,
            technical_module_1.TechnicalModule,
            decision_module_1.DecisionModule,
            fundamentals_module_1.FundamentalsModule,
            sessions_module_1.SessionsModule,
            broker_module_1.BrokerModule,
            scheduler_module_1.SchedulerModule,
            dashboard_module_1.DashboardModule,
            journal_module_1.JournalModule,
            analytics_module_1.AnalyticsModule,
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(process.cwd(), 'public'),
                exclude: ['/api*'],
            }),
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map