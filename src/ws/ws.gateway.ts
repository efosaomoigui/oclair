import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class WsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private logger: Logger = new Logger('WsGateway');

  afterInit(server: Server) {
    this.logger.log('WebSocket Gateway Initialized');
  }

  handleConnection(client: Socket, ...args: any[]) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  // Broadcasters
  broadcast(event: string, payload: any) {
    this.server.emit(event, payload);
    this.logger.log(`Broadcasted event: ${event}`);
  }

  // Specific broadcast helpers
  broadcastSetupUpdated(payload: any) { this.broadcast('setup.updated', payload); }
  broadcastSignalCreated(payload: any) { this.broadcast('signal.created', payload); }
  broadcastApprovalCreated(payload: any) { this.broadcast('approval.created', payload); }
  broadcastApprovalUpdated(payload: any) { this.broadcast('approval.updated', payload); }
  broadcastOrderCreated(payload: any) { this.broadcast('order.created', payload); }
  broadcastOrderFilled(payload: any) { this.broadcast('order.filled', payload); }
  broadcastTradeUpdated(payload: any) { this.broadcast('trade.updated', payload); }
  broadcastTradeClosed(payload: any) { this.broadcast('trade.closed', payload); }
  broadcastFeedEvent(payload: any) { this.broadcast('feed.event', payload); }
  broadcastMacroUpdated(payload: any) { this.broadcast('macro.updated', payload); }
  broadcastSessionUpdated(payload: any) { this.broadcast('session.updated', payload); }
  broadcastBrokerStatus(payload: any) { this.broadcast('broker.status', payload); }
}
