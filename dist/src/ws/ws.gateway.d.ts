import { OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class WsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    private logger;
    afterInit(server: Server): void;
    handleConnection(client: Socket, ...args: any[]): void;
    handleDisconnect(client: Socket): void;
    broadcast(event: string, payload: any): void;
    broadcastSetupUpdated(payload: any): void;
    broadcastSignalCreated(payload: any): void;
    broadcastApprovalCreated(payload: any): void;
    broadcastApprovalUpdated(payload: any): void;
    broadcastOrderCreated(payload: any): void;
    broadcastOrderFilled(payload: any): void;
    broadcastTradeUpdated(payload: any): void;
    broadcastTradeClosed(payload: any): void;
    broadcastFeedEvent(payload: any): void;
    broadcastMacroUpdated(payload: any): void;
    broadcastSessionUpdated(payload: any): void;
    broadcastBrokerStatus(payload: any): void;
}
