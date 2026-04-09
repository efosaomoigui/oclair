import { Injectable } from '@nestjs/common';

@Injectable()
export class TechnicalScorerService {
  computeScore(conditions: any) {
    let score = 50; // Neutral base

    if (conditions.isTrendAligned) score += 20;
    if (conditions.hasConfluence) score += 15;
    if (conditions.hasValueArea) score += 10;
    if (conditions.isPremiumDiscountValid) score += 5;

    return Math.min(100, Math.max(0, score));
  }
}
