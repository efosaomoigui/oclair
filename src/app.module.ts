import { join } from 'path';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { PrismaModule } from './database/prisma.module';
import { WsModule } from './ws/ws.module';
import { TradingviewModule } from './modules/tradingview/tradingview.module';
import { TechnicalModule } from './modules/technical/technical.module';
import { DecisionModule } from './modules/decision/decision.module';
import { FundamentalsModule } from './modules/fundamentals/fundamentals.module';
import { SessionsModule } from './modules/sessions/sessions.module';
import { BrokerModule } from './modules/broker/broker.module';
import { SchedulerModule } from './modules/scheduler/scheduler.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { JournalModule } from './modules/journal/journal.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { InternalModule } from './modules/internal/internal.module';

import envConfig from './config/env.config';
import brokerConfig from './config/broker.config';
import tradingConfig from './config/trading.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [envConfig, brokerConfig, tradingConfig],
    }),
    ScheduleModule.forRoot(),
    PrismaModule,
    WsModule,
    TradingviewModule,
    TechnicalModule,
    DecisionModule,
    FundamentalsModule,
    SessionsModule,
    BrokerModule,
    SchedulerModule,
    DashboardModule,
    JournalModule,
    AnalyticsModule,
    InternalModule,

    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'public'),
      exclude: ['api'],
    }),

  ],
})
export class AppModule {}
