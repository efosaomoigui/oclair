import { Module, Global } from '@nestjs/common';
import { BrokerTokenService } from './broker-token.service';
import { MockBrokerAdapter } from './mock-broker-adapter.service';
import { BrokerOnboardingService } from './broker-onboarding.service';
import { BrokerSyncService } from './broker-sync.service';
import { BrokerRoutingService } from './broker-routing.service';

@Global()
@Module({
  providers: [
    BrokerTokenService,
    MockBrokerAdapter,
    BrokerOnboardingService,
    BrokerSyncService,
    BrokerRoutingService,
  ],
  exports: [
    BrokerTokenService,
    MockBrokerAdapter,
    BrokerOnboardingService,
    BrokerSyncService,
    BrokerRoutingService,
  ],
})
export class BrokerModule {}
