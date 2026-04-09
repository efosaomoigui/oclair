import { Module, Global } from '@nestjs/common';
import { SchedulerService } from './scheduler.service';
import { BrokerModule } from '../broker/broker.module';
import { DecisionModule } from '../decision/decision.module';
import { SessionsModule } from '../sessions/sessions.module';
import { FundamentalsModule } from '../fundamentals/fundamentals.module';
import { DashboardModule } from '../dashboard/dashboard.module';

@Global()
@Module({
  imports: [
    BrokerModule,
    DecisionModule,
    SessionsModule,
    FundamentalsModule,
    DashboardModule,
  ],
  providers: [SchedulerService],
  exports: [SchedulerService],
})
export class SchedulerModule {}
