import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../../database/prisma.service';
import { WsGateway } from '../../ws/ws.gateway';

@Injectable()
export class EconomicCalendarService {
  private readonly logger = new Logger(EconomicCalendarService.name);
  private events: any[] = [];

  constructor(
    private prisma: PrismaService,
    private ws: WsGateway,
  ) {}

  @Cron(CronExpression.EVERY_5_MINUTES)
  async refreshEvents() {
    this.logger.log('Refreshing economic calendar...');
    
    // Mocking fetch from external API
    this.events = [
      { id: '1', title: 'Non-Farm Payrolls', impact: 'HIGH', symbol: 'USD', timestamp: new Date(Date.now() + 30 * 60000) },
      { id: '2', title: 'CPI Data', impact: 'HIGH', symbol: 'USD', timestamp: new Date(Date.now() + 45 * 60000) },
      { id: '3', title: 'EU Interest Rate Decision', impact: 'HIGH', symbol: 'EUR', timestamp: new Date(Date.now() + 120 * 60000) },
    ];

    await this.prisma.macroSnapshot.create({
      data: {
        data: { events: this.events, refreshedAt: new Date() },
      },
    });

    this.ws.broadcastMacroUpdated({ status: 'refreshed', eventCount: this.events.length });
  }

  getEventsForSymbol(symbol: string) {
    return this.events.filter(e => e.symbol === symbol || symbol.includes(e.symbol));
  }
  
  getAllEvents() {
    return this.events;
  }
}
