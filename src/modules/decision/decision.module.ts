import { Module, Global, forwardRef } from '@nestjs/common';
import { TradeLifecycleService } from './trade-lifecycle.service';
import { ConfidenceEngineService } from './confidence-engine.service';
import { AiReasoningService } from './ai-reasoning.service';
import { ApprovalRoutingService } from './approval-routing.service';
import { ExecutionDecisionService } from './execution-decision.service';
import { TradeManagementService } from './trade-management.service';
import { TechnicalModule } from '../technical/technical.module';

@Global()
@Module({
  imports: [forwardRef(() => TechnicalModule)],
  providers: [
    TradeLifecycleService,
    ConfidenceEngineService,
    AiReasoningService,
    ApprovalRoutingService,
    ExecutionDecisionService,
    TradeManagementService,
  ],
  exports: [
    TradeLifecycleService,
    ConfidenceEngineService,
    AiReasoningService,
    ApprovalRoutingService,
    ExecutionDecisionService,
    TradeManagementService,
  ],
})
export class DecisionModule {}
