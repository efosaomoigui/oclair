import { Injectable } from '@nestjs/common';

@Injectable()
export class AiReasoningService {
  generateReasoning(context: any) {
    const { 
      technicalBias, 
      setupType, 
      fundamentalScore, 
      eventRisk, 
      sessionMode, 
      confidence 
    } = context;

    const riskPart = eventRisk === 'HIGH' 
      ? `CAUTION: High event risk detected.` 
      : 'Fundamental risk managed.';
      
    const sessionPart = sessionMode === 'ACTIVE_SESSION' 
      ? `Aligned with ${sessionMode} liquidity.` 
      : `Operating in ${sessionMode} mode.`;

    return `${technicalBias} bias confirmed for ${setupType}. ${riskPart} ${sessionPart} Total confidence calculated at ${confidence.toFixed(1)}%.`;
  }
}
