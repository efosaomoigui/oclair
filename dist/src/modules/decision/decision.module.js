"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DecisionModule = void 0;
const common_1 = require("@nestjs/common");
const trade_lifecycle_service_1 = require("./trade-lifecycle.service");
const confidence_engine_service_1 = require("./confidence-engine.service");
const ai_reasoning_service_1 = require("./ai-reasoning.service");
const approval_routing_service_1 = require("./approval-routing.service");
const execution_decision_service_1 = require("./execution-decision.service");
const trade_management_service_1 = require("./trade-management.service");
const technical_module_1 = require("../technical/technical.module");
let DecisionModule = class DecisionModule {
};
exports.DecisionModule = DecisionModule;
exports.DecisionModule = DecisionModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [(0, common_1.forwardRef)(() => technical_module_1.TechnicalModule)],
        providers: [
            trade_lifecycle_service_1.TradeLifecycleService,
            confidence_engine_service_1.ConfidenceEngineService,
            ai_reasoning_service_1.AiReasoningService,
            approval_routing_service_1.ApprovalRoutingService,
            execution_decision_service_1.ExecutionDecisionService,
            trade_management_service_1.TradeManagementService,
        ],
        exports: [
            trade_lifecycle_service_1.TradeLifecycleService,
            confidence_engine_service_1.ConfidenceEngineService,
            ai_reasoning_service_1.AiReasoningService,
            approval_routing_service_1.ApprovalRoutingService,
            execution_decision_service_1.ExecutionDecisionService,
            trade_management_service_1.TradeManagementService,
        ],
    })
], DecisionModule);
//# sourceMappingURL=decision.module.js.map