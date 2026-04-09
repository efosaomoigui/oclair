import { Controller, Post, Body, Logger } from '@nestjs/common';
import { WsGateway } from '../../ws/ws.gateway';

@Controller('api/internal')
export class InternalController {
  private readonly logger = new Logger(InternalController.name);

  constructor(private readonly wsGateway: WsGateway) {}

  @Post('broadcast')
  async internalBroadcast(@Body() body: { channel: string; payload: any }) {
    const { channel, payload } = body;
    
    this.logger.log(`Internal broadcast received for channel: ${channel}`);
    
    // Emit to WebSocket clients via the gateway
    this.wsGateway.broadcast(channel, payload);
    
    return { success: true, timestamp: new Date().toISOString() };
  }
}
