import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { SessionMode } from '../../common/enums';
import { KillzoneService } from './killzone.service';
import { EventRiskService } from '../fundamentals/event-risk.service';
import { WsGateway } from '../../ws/ws.gateway';

@Injectable()
export class SessionModeService {
  private currentMode: SessionMode = SessionMode.PASSIVE_MONITORING;
  private readonly logger = new Logger(SessionModeService.name);

  constructor(
    private killzone: KillzoneService,
    private eventRisk: EventRiskService,
    private ws: WsGateway,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async evaluateSessionMode() {
    let nextMode = SessionMode.PASSIVE_MONITORING;
    
    const isKZ = this.killzone.isKillzone();
    const risk = this.eventRisk.computeEventRisk('ALL', 60); // Check global risk

    if (risk === 'HIGH') {
      nextMode = SessionMode.HIGH_ALERT;
    } else if (isKZ) {
      nextMode = SessionMode.ACTIVE_SESSION;
    }

    if (nextMode !== this.currentMode) {
      this.logger.log(`Session mode change: ${this.currentMode} -> ${nextMode}`);
      this.currentMode = nextMode;
      this.ws.broadcastSessionUpdated({
        mode: this.currentMode,
        timestamp: new Date(),
      });
    }
  }

  getCurrentMode() {
    return this.currentMode;
  }
}
