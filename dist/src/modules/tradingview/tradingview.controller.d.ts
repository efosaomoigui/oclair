import { TradingviewService } from './tradingview.service';
export declare class TradingviewController {
    private readonly tradingviewService;
    constructor(tradingviewService: TradingviewService);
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
