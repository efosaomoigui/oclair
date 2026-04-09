"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var MockBrokerAdapter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockBrokerAdapter = void 0;
const common_1 = require("@nestjs/common");
const enums_1 = require("../../common/enums");
let MockBrokerAdapter = MockBrokerAdapter_1 = class MockBrokerAdapter {
    logger = new common_1.Logger(MockBrokerAdapter_1.name);
    async validateCredentials(credentials) {
        return enums_1.BrokerConnectionStatus.CONNECTED;
    }
    async getAccountInfo(credentials) {
        return {
            accountId: 'MOCK-12345',
            balance: 100000,
            equity: 100000,
            currency: 'USD',
        };
    }
    async getPositions(credentials) {
        return [];
    }
    async getOrders(credentials) {
        return [];
    }
    async placeOrder(credentials, orderData) {
        this.logger.log(`Mock placing order: ${JSON.stringify(orderData)}`);
        return { brokerOrderId: `MOCK-ORD-${Date.now()}`, status: 'FILLED' };
    }
    async modifyOrder(credentials, orderId, modificationData) {
        return { success: true };
    }
    async cancelOrder(credentials, orderId) {
        return { success: true };
    }
    async cancelAllPending(credentials) {
        return 0;
    }
    async closeAllPositions(credentials) {
        return 0;
    }
};
exports.MockBrokerAdapter = MockBrokerAdapter;
exports.MockBrokerAdapter = MockBrokerAdapter = MockBrokerAdapter_1 = __decorate([
    (0, common_1.Injectable)()
], MockBrokerAdapter);
//# sourceMappingURL=mock-broker-adapter.service.js.map