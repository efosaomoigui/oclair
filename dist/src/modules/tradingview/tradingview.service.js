"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TradingviewService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradingviewService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("../../database/prisma.service");
const ws_gateway_1 = require("../../ws/ws.gateway");
const technical_service_1 = require("../technical/technical.service");
let TradingviewService = TradingviewService_1 = class TradingviewService {
    prisma;
    config;
    ws;
    technicalService;
    logger = new common_1.Logger(TradingviewService_1.name);
    constructor(prisma, config, ws, technicalService) {
        this.prisma = prisma;
        this.config = config;
        this.ws = ws;
        this.technicalService = technicalService;
    }
    async handleWebhook(payload) {
        const secret = this.config.get('env.tvWebhookSecret');
        if (payload.secret !== secret) {
            this.logger.warn(`Unauthorized webhook attempt with secret: ${payload.secret}`);
            throw new common_1.UnauthorizedException('Invalid secret');
        }
        this.logger.log(`Received signal for ${payload.symbol} from TradingView`);
        let symbol = await this.prisma.symbol.findUnique({
            where: { ticker: payload.symbol },
        });
        if (!symbol) {
            symbol = await this.prisma.symbol.create({
                data: {
                    ticker: payload.symbol,
                    source: 'TRADINGVIEW',
                },
            });
        }
        const technicalSignal = await this.prisma.technicalSignal.create({
            data: {
                symbolId: symbol.id,
                timeframe: payload.timeframe,
                signalType: payload.signal,
                htfBias: payload.htf_bias,
                technicalData: payload,
            },
        });
        this.ws.broadcastSignalCreated({
            id: technicalSignal.id,
            symbol: symbol.ticker,
            type: technicalSignal.signalType,
            timestamp: technicalSignal.timestamp,
        });
        await this.prisma.feedEvent.create({
            data: {
                type: 'signal.created',
                payload: {
                    signalId: technicalSignal.id,
                    symbol: symbol.ticker,
                    timeframe: payload.timeframe,
                },
            },
        });
        this.technicalService.evaluateSignal(technicalSignal.id).catch(err => {
            this.logger.error(`Failed to evaluate signal ${technicalSignal.id}: ${err.message}`);
        });
        return technicalSignal;
    }
};
exports.TradingviewService = TradingviewService;
exports.TradingviewService = TradingviewService = TradingviewService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService,
        ws_gateway_1.WsGateway,
        technical_service_1.TechnicalService])
], TradingviewService);
//# sourceMappingURL=tradingview.service.js.map