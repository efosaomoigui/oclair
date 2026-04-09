import { Injectable } from '@nestjs/common';

@Injectable()
export class SetupClassifierService {
  classify(parsedSignal: any, conditions: any) {
    if (parsedSignal.liquiditySweep && (parsedSignal.mss || parsedSignal.bos)) {
      return 'ICT Liquidity Sweep Continuation';
    }
    if (parsedSignal.fvg && (parsedSignal.mss || parsedSignal.bos)) {
      return 'ICT Displacement Entry';
    }
    if (parsedSignal.orderBlock) {
      return 'ICT Order Block Rejection';
    }
    return 'Generic Price Action Setup';
  }
}
