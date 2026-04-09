import { PrismaService } from '../../database/prisma.service';
import { SignalParserService } from './signal-parser.service';
import { IctRuleEngineService } from './ict-rule-engine.service';
import { SetupClassifierService } from './setup-classifier.service';
import { TechnicalScorerService } from './technical-scorer.service';
import { TradeLifecycleService } from '../decision/trade-lifecycle.service';
export declare class TechnicalService {
    private prisma;
    private parser;
    private rules;
    private classifier;
    private scorer;
    private lifecycle;
    private readonly logger;
    constructor(prisma: PrismaService, parser: SignalParserService, rules: IctRuleEngineService, classifier: SetupClassifierService, scorer: TechnicalScorerService, lifecycle: TradeLifecycleService);
    evaluateSignal(signalId: string): Promise<{
        id: string;
        symbolId: string;
        signalId: string | null;
        playbookId: string | null;
        lifecycleState: import("@prisma/client").$Enums.TradeLifecycleState;
        executionMode: import("@prisma/client").$Enums.ExecutionMode;
        technicalScore: number | null;
        technicalBias: string | null;
        setupType: string | null;
        entryZoneLow: number | null;
        entryZoneHigh: number | null;
        invalidIf: string | null;
        technicalSummary: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | undefined>;
}
