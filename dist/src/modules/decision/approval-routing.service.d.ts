import { PrismaService } from '../../database/prisma.service';
import { WsGateway } from '../../ws/ws.gateway';
export declare class ApprovalRoutingService {
    private prisma;
    private ws;
    private readonly logger;
    constructor(prisma: PrismaService, ws: WsGateway);
    createApprovalRequest(setupCandidateId: string, decisionData: any): Promise<{
        id: string;
        createdAt: Date;
        reason: string | null;
        setupCandidateId: string;
        approver: string | null;
        status: string;
    }>;
    resolveApproval(approvalId: string, status: string, reason?: string): Promise<{
        id: string;
        createdAt: Date;
        reason: string | null;
        setupCandidateId: string;
        approver: string | null;
        status: string;
    }>;
}
