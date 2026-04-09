import { registerAs } from '@nestjs/config';

export default registerAs('trading', () => ({
  maxOpenTrades: 10,
  minTechnicalScore: 70,
  defaultStopLossPct: 1.5,
  defaultTakeProfitPct: 3.0,
  riskPerTradePct: 1.0,
}));
