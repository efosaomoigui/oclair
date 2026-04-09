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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WsGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const common_1 = require("@nestjs/common");
const socket_io_1 = require("socket.io");
let WsGateway = class WsGateway {
    server;
    logger = new common_1.Logger('WsGateway');
    afterInit(server) {
        this.logger.log('WebSocket Gateway Initialized');
    }
    handleConnection(client, ...args) {
        this.logger.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }
    broadcast(event, payload) {
        this.server.emit(event, payload);
        this.logger.log(`Broadcasted event: ${event}`);
    }
    broadcastSetupUpdated(payload) { this.broadcast('setup.updated', payload); }
    broadcastSignalCreated(payload) { this.broadcast('signal.created', payload); }
    broadcastApprovalCreated(payload) { this.broadcast('approval.created', payload); }
    broadcastApprovalUpdated(payload) { this.broadcast('approval.updated', payload); }
    broadcastOrderCreated(payload) { this.broadcast('order.created', payload); }
    broadcastOrderFilled(payload) { this.broadcast('order.filled', payload); }
    broadcastTradeUpdated(payload) { this.broadcast('trade.updated', payload); }
    broadcastTradeClosed(payload) { this.broadcast('trade.closed', payload); }
    broadcastFeedEvent(payload) { this.broadcast('feed.event', payload); }
    broadcastMacroUpdated(payload) { this.broadcast('macro.updated', payload); }
    broadcastSessionUpdated(payload) { this.broadcast('session.updated', payload); }
    broadcastBrokerStatus(payload) { this.broadcast('broker.status', payload); }
};
exports.WsGateway = WsGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], WsGateway.prototype, "server", void 0);
exports.WsGateway = WsGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: '*',
        },
    })
], WsGateway);
//# sourceMappingURL=ws.gateway.js.map