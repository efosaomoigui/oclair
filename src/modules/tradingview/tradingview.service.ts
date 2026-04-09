import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../database/prisma.service';
import { WsGateway } from '../../ws/ws.gateway';
import { TechnicalService } from '../technical/technical.service';

@Injectable()
export class TradingviewService {
  private readonly logger = new Logger(TradingviewService.name);

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
    private ws: WsGateway,
    private technicalService: TechnicalService,
  ) {}

  async handleWebhook(payload: any) {
    const secret = this.config.get<string>('env.tvWebhookSecret');
    if (payload.secret !== secret) {
      this.logger.warn(`Unauthorized webhook attempt with secret: ${payload.secret}`);
      throw new UnauthorizedException('Invalid secret');
    }

    this.logger.log(`Received signal for ${payload.symbol} from TradingView`);

    // 1. Ensure Symbol exists
    let symbol = await this.prisma.symbol.findUnique({
      where: { ticker: payload.symbol },
    });

    if (!symbol) {
      symbol = await this.prisma.symbol.create({
        data: {
          ticker: payload.symbol,
          source: 'TRADINGVIEW',
        },
      });
    }

    // 2. Create Technical Signal record
    const technicalSignal = await this.prisma.technicalSignal.create({
      data: {
        symbolId: symbol.id,
        timeframe: payload.timeframe,
        signalType: payload.signal,
        htfBias: payload.htf_bias,
        technicalData: payload, // Store raw payload
      },
    });

    // 3. Emit WebSocket event
    this.ws.broadcastSignalCreated({
      id: technicalSignal.id,
      symbol: symbol.ticker,
      type: technicalSignal.signalType,
      timestamp: technicalSignal.timestamp,
    });

    // 4. Create Feed Event
    await this.prisma.feedEvent.create({
      data: {
        type: 'signal.created',
        payload: {
          signalId: technicalSignal.id,
          symbol: symbol.ticker,
          timeframe: payload.timeframe,
        },
      },
    });

    // 5. Trigger technical evaluation pipeline (Async)
    this.technicalService.evaluateSignal(technicalSignal.id).catch(err => {
      this.logger.error(`Failed to evaluate signal ${technicalSignal.id}: ${err.message}`);
    });

    return technicalSignal;
  }
}
