import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { WsGateway } from '../../ws/ws.gateway';

@Injectable()
export class ApprovalRoutingService {
  private readonly logger = new Logger(ApprovalRoutingService.name);

  constructor(
    private prisma: PrismaService,
    private ws: WsGateway,
  ) {}

  async createApprovalRequest(setupCandidateId: string, decisionData: any) {
    const approval = await this.prisma.approval.create({
      data: {
        setupCandidateId,
        approver: 'USER', // Defaulting to USER for Assisted mode
        status: 'PENDING',
        reason: decisionData.reasons.join('; '),
      },
    });

    this.ws.broadcastApprovalCreated({
      id: approval.id,
      setupCandidateId,
      decision: decisionData.decision,
      confidence: decisionData.confidence,
    });

    this.logger.log(`Created PENDING approval for setup ${setupCandidateId}`);
    return approval;
  }

  async resolveApproval(approvalId: string, status: string, reason?: string) {
    const approval = await this.prisma.approval.update({
      where: { id: approvalId },
      data: { status, reason },
    });

    this.ws.broadcastApprovalUpdated({
      id: approvalId,
      status,
      reason,
    });

    return approval;
  }
}
