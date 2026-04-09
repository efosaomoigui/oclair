import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { SignalParserService } from './signal-parser.service';
import { IctRuleEngineService } from './ict-rule-engine.service';
import { SetupClassifierService } from './setup-classifier.service';
import { TechnicalScorerService } from './technical-scorer.service';
import { TradeLifecycleService } from '../decision/trade-lifecycle.service';
import { TradeLifecycleState } from '../../common/enums';

@Injectable()
export class TechnicalService {
  private readonly logger = new Logger(TechnicalService.name);

  constructor(
    private prisma: PrismaService,
    private parser: SignalParserService,
    private rules: IctRuleEngineService,
    private classifier: SetupClassifierService,
    private scorer: TechnicalScorerService,
    private lifecycle: TradeLifecycleService,
  ) {}

  async evaluateSignal(signalId: string) {
    const signal = await this.prisma.technicalSignal.findUnique({
      where: { id: signalId },
      include: { symbol: true },
    });

    if (!signal) {
      this.logger.error(`Signal ${signalId} not found for evaluation`);
      return;
    }

    // 1. Parse
    const parsed = this.parser.parse(signal.technicalData);

    // 2. Evaluate ICT rules
    const conditions = this.rules.evaluate(parsed);

    // 3. Classify
    const setupType = this.classifier.classify(parsed, conditions);

    // 4. Score
    const score = this.scorer.computeScore(conditions);

    // 5. Create Setup Candidate in WATCHING state
    const candidate = await this.prisma.setupCandidate.create({
      data: {
        symbolId: signal.symbolId,
        signalId: signal.id,
        lifecycleState: TradeLifecycleState.WATCHING,
        technicalScore: score,
        technicalBias: parsed.htfBias || parsed.signal,
        setupType: setupType,
        entryZoneLow: parsed.entryPrice * 0.999, // Simple zone around entry
        entryZoneHigh: parsed.entryPrice * 1.001,
        invalidIf: `Price violates ${parsed.stopLoss}`,
        technicalSummary: `Setup identified: ${setupType} with score ${score}`,
      },
    });

    this.logger.log(`Created SetupCandidate ${candidate.id} in WATCHING state`);

    // 6. Transition to SETUP_IDENTIFIED
    await this.lifecycle.transitionTo(
      candidate.id,
      TradeLifecycleState.SETUP_IDENTIFIED,
      'Initial signal evaluation completed',
    );

    return candidate;
  }
}
