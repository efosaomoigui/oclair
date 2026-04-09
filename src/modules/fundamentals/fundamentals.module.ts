import { Module, Global } from '@nestjs/common';
import { EconomicCalendarService } from './economic-calendar.service';
import { EventRiskService } from './event-risk.service';

@Global()
@Module({
  providers: [EconomicCalendarService, EventRiskService],
  exports: [EconomicCalendarService, EventRiskService],
})
export class FundamentalsModule {}
