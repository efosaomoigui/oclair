import { Injectable } from '@nestjs/common';

@Injectable()
export class SignalParserService {
  parse(payload: any) {
    // Normalizes raw TradingView payload into structured form
    return {
      symbol: payload.symbol,
      timeframe: payload.timeframe,
      signal: payload.signal,
      htfBias: payload.htf_bias,
      bos: !!payload.bos,
      mss: !!payload.mss,
      liquiditySweep: !!payload.liquidity_sweep,
      fvg: !!payload.fvg,
      orderBlock: !!payload.order_block,
      premiumDiscount: payload.premium_discount,
      entryPrice: parseFloat(payload.entry_price),
      stopLoss: parseFloat(payload.stop_loss),
      tp1: parseFloat(payload.tp1),
      tp2: parseFloat(payload.tp2),
      session: payload.session,
    };
  }
}
