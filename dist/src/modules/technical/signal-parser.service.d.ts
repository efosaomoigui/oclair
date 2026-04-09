export declare class SignalParserService {
    parse(payload: any): {
        symbol: any;
        timeframe: any;
        signal: any;
        htfBias: any;
        bos: boolean;
        mss: boolean;
        liquiditySweep: boolean;
        fvg: boolean;
        orderBlock: boolean;
        premiumDiscount: any;
        entryPrice: number;
        stopLoss: number;
        tp1: number;
        tp2: number;
        session: any;
    };
}
