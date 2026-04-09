import { Module } from '@nestjs/common';
import { TradingviewController } from './tradingview.controller';
import { TradingviewService } from './tradingview.service';
import { TechnicalModule } from '../technical/technical.module';

@Module({
  imports: [TechnicalModule],
  controllers: [TradingviewController],
  providers: [TradingviewService],
  exports: [TradingviewService],
})
export class TradingviewModule {}
