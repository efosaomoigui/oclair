import { PrismaService } from '../../database/prisma.service';
import { WsGateway } from '../../ws/ws.gateway';
export declare class TradeManagementService {
    private prisma;
    private ws;
    private readonly logger;
    constructor(prisma: PrismaService, ws: WsGateway);
    updatePnLSnapshots(): Promise<void>;
    checkManagementTriggers(): Promise<void>;
}
