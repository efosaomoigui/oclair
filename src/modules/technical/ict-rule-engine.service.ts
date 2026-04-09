import { Injectable } from '@nestjs/common';

@Injectable()
export class IctRuleEngineService {
  evaluate(parsedSignal: any) {
    // Basic logic to evaluate ICT conditions
    const conditions = {
      isTrendAligned: parsedSignal.signal === parsedSignal.htfBias,
      hasConfluence: parsedSignal.bos || parsedSignal.mss || parsedSignal.liquiditySweep,
      hasValueArea: parsedSignal.fvg || parsedSignal.orderBlock,
      isPremiumDiscountValid: this.validatePremiumDiscount(parsedSignal),
    };

    return conditions;
  }

  private validatePremiumDiscount(signal: any) {
    if (signal.signal === 'BUY') {
      return signal.premiumDiscount === 'DISCOUNT' || signal.premiumDiscount === 'EQUILIBRIUM';
    }
    if (signal.signal === 'SELL') {
      return signal.premiumDiscount === 'PREMIUM' || signal.premiumDiscount === 'EQUILIBRIUM';
    }
    return false;
  }
}
