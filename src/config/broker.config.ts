import { registerAs } from '@nestjs/config';

export default registerAs('broker', () => ({
  maxConnections: 5,
  syncIntervalMs: 60000,
  retryLimit: 3,
  defaultLeverage: 1,
}));
