import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { BrokerConnectionStatus, ExecutionMode } from '../../common/enums';

@Injectable()
export class BrokerRoutingService {
  private readonly logger = new Logger(BrokerRoutingService.name);

  constructor(private prisma: PrismaService) {}

  async validateExecutionGate(connectionId: string, executionMode: ExecutionMode) {
    const connection = await this.prisma.brokerConnection.findUnique({
      where: { id: connectionId },
      include: { broker: true },
    });

    if (!connection) throw new BadRequestException('Broker connection not found');

    const results = {
      isActive: connection.status === BrokerConnectionStatus.CONNECTED,
      isValidToken: !!connection.lastSyncAt, // Simplified check
      isSynced: connection.lastSyncAt && (Date.now() - connection.lastSyncAt.getTime() < 30000),
      hasPermission: connection.broker.isEnabled,
      accountMatch: this.checkAccountType(connection, executionMode),
      modeAllowed: true, // Placeholder for specific mode restrictions
    };

    const failedChecks = Object.entries(results).filter(([_, passed]) => !passed);

    if (failedChecks.length > 0) {
      const reasons = failedChecks.map(([check]) => check).join(', ');
      this.logger.error(`Execution blocked on connection ${connectionId}: ${reasons}`);
      
      await this.prisma.feedEvent.create({
        data: {
          type: 'broker.gate_failed',
          payload: { connectionId, reasons: failedChecks.map(([c]) => c) },
        },
      });
      
      return { allowed: false, reasons: failedChecks.map(([c]) => c) };
    }

    return { allowed: true };
  }

  private checkAccountType(connection: any, mode: ExecutionMode) {
    // Logic to ensure demo connections aren't used for Live modes if required
    // For now, allow all
    return true;
  }
}
