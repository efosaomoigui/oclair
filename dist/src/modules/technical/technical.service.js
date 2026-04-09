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
var TechnicalService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TechnicalService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const signal_parser_service_1 = require("./signal-parser.service");
const ict_rule_engine_service_1 = require("./ict-rule-engine.service");
const setup_classifier_service_1 = require("./setup-classifier.service");
const technical_scorer_service_1 = require("./technical-scorer.service");
const trade_lifecycle_service_1 = require("../decision/trade-lifecycle.service");
const enums_1 = require("../../common/enums");
let TechnicalService = TechnicalService_1 = class TechnicalService {
    prisma;
    parser;
    rules;
    classifier;
    scorer;
    lifecycle;
    logger = new common_1.Logger(TechnicalService_1.name);
    constructor(prisma, parser, rules, classifier, scorer, lifecycle) {
        this.prisma = prisma;
        this.parser = parser;
        this.rules = rules;
        this.classifier = classifier;
        this.scorer = scorer;
        this.lifecycle = lifecycle;
    }
    async evaluateSignal(signalId) {
        const signal = await this.prisma.technicalSignal.findUnique({
            where: { id: signalId },
            include: { symbol: true },
        });
        if (!signal) {
            this.logger.error(`Signal ${signalId} not found for evaluation`);
            return;
        }
        const parsed = this.parser.parse(signal.technicalData);
        const conditions = this.rules.evaluate(parsed);
        const setupType = this.classifier.classify(parsed, conditions);
        const score = this.scorer.computeScore(conditions);
        const candidate = await this.prisma.setupCandidate.create({
            data: {
                symbolId: signal.symbolId,
                signalId: signal.id,
                lifecycleState: enums_1.TradeLifecycleState.WATCHING,
                technicalScore: score,
                technicalBias: parsed.htfBias || parsed.signal,
                setupType: setupType,
                entryZoneLow: parsed.entryPrice * 0.999,
                entryZoneHigh: parsed.entryPrice * 1.001,
                invalidIf: `Price violates ${parsed.stopLoss}`,
                technicalSummary: `Setup identified: ${setupType} with score ${score}`,
            },
        });
        this.logger.log(`Created SetupCandidate ${candidate.id} in WATCHING state`);
        await this.lifecycle.transitionTo(candidate.id, enums_1.TradeLifecycleState.SETUP_IDENTIFIED, 'Initial signal evaluation completed');
        return candidate;
    }
};
exports.TechnicalService = TechnicalService;
exports.TechnicalService = TechnicalService = TechnicalService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        signal_parser_service_1.SignalParserService,
        ict_rule_engine_service_1.IctRuleEngineService,
        setup_classifier_service_1.SetupClassifierService,
        technical_scorer_service_1.TechnicalScorerService,
        trade_lifecycle_service_1.TradeLifecycleService])
], TechnicalService);
//# sourceMappingURL=technical.service.js.map