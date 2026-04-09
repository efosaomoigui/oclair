import { PrismaService } from '../../database/prisma.service';
import { MockBrokerAdapter } from './mock-broker-adapter.service';
import { BrokerTokenService } from './broker-token.service';
import { WsGateway } from '../../ws/ws.gateway';
export declare class BrokerSyncService {
    private prisma;
    private adapter;
    private tokenService;
    private ws;
    private readonly logger;
    constructor(prisma: PrismaService, adapter: MockBrokerAdapter, tokenService: BrokerTokenService, ws: WsGateway);
    syncAllAccounts(): Promise<void>;
}
