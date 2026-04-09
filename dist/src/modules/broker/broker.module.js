"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrokerModule = void 0;
const common_1 = require("@nestjs/common");
const broker_token_service_1 = require("./broker-token.service");
const mock_broker_adapter_service_1 = require("./mock-broker-adapter.service");
const broker_onboarding_service_1 = require("./broker-onboarding.service");
const broker_sync_service_1 = require("./broker-sync.service");
const broker_routing_service_1 = require("./broker-routing.service");
let BrokerModule = class BrokerModule {
};
exports.BrokerModule = BrokerModule;
exports.BrokerModule = BrokerModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [
            broker_token_service_1.BrokerTokenService,
            mock_broker_adapter_service_1.MockBrokerAdapter,
            broker_onboarding_service_1.BrokerOnboardingService,
            broker_sync_service_1.BrokerSyncService,
            broker_routing_service_1.BrokerRoutingService,
        ],
        exports: [
            broker_token_service_1.BrokerTokenService,
            mock_broker_adapter_service_1.MockBrokerAdapter,
            broker_onboarding_service_1.BrokerOnboardingService,
            broker_sync_service_1.BrokerSyncService,
            broker_routing_service_1.BrokerRoutingService,
        ],
    })
], BrokerModule);
//# sourceMappingURL=broker.module.js.map