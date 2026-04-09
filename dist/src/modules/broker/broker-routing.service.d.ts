import { PrismaService } from '../../database/prisma.service';
import { ExecutionMode } from '../../common/enums';
export declare class BrokerRoutingService {
    private prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    validateExecutionGate(connectionId: string, executionMode: ExecutionMode): Promise<{
        allowed: boolean;
        reasons: string[];
    } | {
        allowed: boolean;
        reasons?: undefined;
    }>;
    private checkAccountType;
}
