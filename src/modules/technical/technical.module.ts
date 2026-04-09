import { Module, forwardRef } from '@nestjs/common';
import { TechnicalService } from './technical.service';
import { SignalParserService } from './signal-parser.service';
import { IctRuleEngineService } from './ict-rule-engine.service';
import { SetupClassifierService } from './setup-classifier.service';
import { TechnicalScorerService } from './technical-scorer.service';
import { DecisionModule } from '../decision/decision.module';

@Module({
  imports: [forwardRef(() => DecisionModule)], // Lifecycle service is in DecisionModule
  providers: [
    TechnicalService,
    SignalParserService,
    IctRuleEngineService,
    SetupClassifierService,
    TechnicalScorerService,
  ],
  exports: [TechnicalService],
})
export class TechnicalModule {}
