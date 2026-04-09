import { Injectable } from '@nestjs/common';
import { SessionMode } from '../../common/enums';

@Injectable()
export class ConfidenceEngineService {
  computeConfidence(
    technicalScore: number,
    fundamentalScore: number,
    sessionMode: SessionMode,
    playbookAlignment: boolean,
  ) {
    let weight = 0;
    
    // Session Weights
    const sessionWeights = {
      [SessionMode.HIGH_ALERT]: 1.2,
      [SessionMode.ACTIVE_SESSION]: 1.0,
      [SessionMode.PASSIVE_MONITORING]: 0.7,
    };

    const modeWeight = sessionWeights[sessionMode] || 1.0;
    const baseConfidence = (technicalScore * 0.7) + (fundamentalScore * 0.3);
    const alignmentBonus = playbookAlignment ? 10 : 0;

    let confidence = (baseConfidence + alignmentBonus) * modeWeight;

    return Math.min(100, Math.max(0, confidence));
  }
}
