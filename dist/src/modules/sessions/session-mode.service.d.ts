import { SessionMode } from '../../common/enums';
import { KillzoneService } from './killzone.service';
import { EventRiskService } from '../fundamentals/event-risk.service';
import { WsGateway } from '../../ws/ws.gateway';
export declare class SessionModeService {
    private killzone;
    private eventRisk;
    private ws;
    private currentMode;
    private readonly logger;
    constructor(killzone: KillzoneService, eventRisk: EventRiskService, ws: WsGateway);
    evaluateSessionMode(): Promise<void>;
    getCurrentMode(): SessionMode;
}
