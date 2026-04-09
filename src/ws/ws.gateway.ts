import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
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
    this.startMockStream();
    this.startStatsStream();
    this.startProactiveThoughts();
  }

  private startMockStream() {
    this.logger.log('Starting mock bar stream...');
    let lastClose = 68420;
    setInterval(() => {
      try {
        const open = lastClose;
        const high = open + Math.random() * 50;
        const low = open - Math.random() * 50;
        const close = open + (Math.random() - 0.5) * 100;
        lastClose = close;

        const bar = {
          time: Math.floor(Date.now() / 1000),
          open,
          high,
          low,
          close,
        };

        this.broadcast('bar.update', bar);
      } catch (err) {
        this.logger.error('Error in mock bar stream interval:', err);
      }
    }, 3000);
  }

  private startStatsStream() {
    this.logger.log('Starting mock stats stream...');
    setInterval(() => {
      const stats = {
        balance: 24082 + Math.random() * 500,
        pnl: 1842 + (Math.random() - 0.5) * 200,
        equity: 25924,
      };
      this.broadcast('account.update', stats);
    }, 5000);
  }

  private startProactiveThoughts() {
    const thoughts = [
      'Scanning 4H order blocks on XAUUSD...',
      'Monitoring London session volatility expansion.',
      'Detected displacement candle on BTCUSDT — awaiting pullback.',
      'Fair Value Gap identified at 1.0840 on EURUSD.',
      'Account risk exposure: 0.5% current. Multi-broker routing active.',
    ];

    setInterval(() => {
      const thought = thoughts[Math.floor(Math.random() * thoughts.length)];
      this.broadcast('thought', {
        text: thought,
        level: 'info',
        step: 0,
        total: 10,
      });
    }, 15000);
  }

  @SubscribeMessage('chat.message')
  handleChatMessage(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
    this.logger.log(`Chat message from ${client.id}: ${data.text}`);
    
    // Simulate thinking delay
    setTimeout(() => {
      let reply = '';
      const text = data.text.toLowerCase();
      
      if (text.includes('balance') || text.includes('account')) {
        reply = "Your current account balance is $24,112 with an open PnL of +$1,842 (+7.6%). I'm monitoring 2 active trades.";
      } else if (text.includes('gold') || text.includes('xau')) {
        reply = "I've analyzed XAUUSD on the 4H. A bullish Order Block has formed at the $2,310 level. I'm awaiting a retest of this zone before issuing a signal.";
      } else if (text.includes('icmarkets') || text.includes('broker')) {
        reply = "IC Markets is connected and healthy. Spreads on EURUSD are currently 0.0-0.2 pips. Routing all major forex pairs through their MT5 terminal.";
      } else {
        reply = "I've received your message. I am currently cross-referencing market conditions with your 'OB Pullback' playbook. Is there a specific instrument you want me to analyze deeply?";
      }

      client.emit('chat.push', { text: reply });
    }, 1200);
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
