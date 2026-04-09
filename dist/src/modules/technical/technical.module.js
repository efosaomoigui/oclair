"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TechnicalModule = void 0;
const common_1 = require("@nestjs/common");
const technical_service_1 = require("./technical.service");
const signal_parser_service_1 = require("./signal-parser.service");
const ict_rule_engine_service_1 = require("./ict-rule-engine.service");
const setup_classifier_service_1 = require("./setup-classifier.service");
const technical_scorer_service_1 = require("./technical-scorer.service");
const decision_module_1 = require("../decision/decision.module");
let TechnicalModule = class TechnicalModule {
};
exports.TechnicalModule = TechnicalModule;
exports.TechnicalModule = TechnicalModule = __decorate([
    (0, common_1.Module)({
        imports: [(0, common_1.forwardRef)(() => decision_module_1.DecisionModule)],
        providers: [
            technical_service_1.TechnicalService,
            signal_parser_service_1.SignalParserService,
            ict_rule_engine_service_1.IctRuleEngineService,
            setup_classifier_service_1.SetupClassifierService,
            technical_scorer_service_1.TechnicalScorerService,
        ],
        exports: [technical_service_1.TechnicalService],
    })
], TechnicalModule);
//# sourceMappingURL=technical.module.js.map