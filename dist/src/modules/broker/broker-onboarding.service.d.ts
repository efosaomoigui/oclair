import { PrismaService } from '../../database/prisma.service';
import { BrokerTokenService } from './broker-token.service';
import { MockBrokerAdapter } from './mock-broker-adapter.service';
export declare class BrokerOnboardingService {
    private prisma;
    private tokenService;
    private adapter;
    private readonly logger;
    constructor(prisma: PrismaService, tokenService: BrokerTokenService, adapter: MockBrokerAdapter);
    onboard(brokerName: string, credentials: {
        key: string;
        secret: string;
        passphrase?: string;
    }): Promise<{
        connectionId: string;
        status: import("@prisma/client").$Enums.BrokerConnectionStatus;
    }>;
}
