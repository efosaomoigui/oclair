import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../database/prisma.service';
import { WsGateway } from '../../ws/ws.gateway';
import { TechnicalService } from '../technical/technical.service';
export declare class TradingviewService {
    private prisma;
    private config;
    private ws;
    private technicalService;
    private readonly logger;
    constructor(prisma: PrismaService, config: ConfigService, ws: WsGateway, technicalService: TechnicalService);
    handleWebhook(payload: any): Promise<{
        id: string;
        symbolId: string;
        technicalScore: number | null;
        timestamp: Date;
        timeframe: string;
        signalType: string;
        htfBias: string | null;
        technicalData: import("@prisma/client/runtime/client").JsonValue;
    }>;
}
