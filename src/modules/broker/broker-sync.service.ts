import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../../database/prisma.service';
import { MockBrokerAdapter } from './mock-broker-adapter.service';
import { BrokerTokenService } from './broker-token.service';
import { WsGateway } from '../../ws/ws.gateway';

@Injectable()
export class BrokerSyncService {
  private readonly logger = new Logger(BrokerSyncService.name);

  constructor(
    private prisma: PrismaService,
    private adapter: MockBrokerAdapter,
    private tokenService: BrokerTokenService,
    private ws: WsGateway,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async syncAllAccounts() {
    this.logger.log('Starting global broker synchronization...');
    const connections = await this.prisma.brokerConnection.findMany({
      include: { broker: { include: { accounts: true } } },
    });

    for (const connection of connections) {
      try {
        const credentials = await this.prisma.brokerCredentials.findUnique({
          where: { brokerId: connection.brokerId },
        });

        if (!credentials) continue;

        const decryptedCreds = {
          key: this.tokenService.decrypt(credentials.encryptedKey),
          secret: this.tokenService.decrypt(credentials.encryptedSecret),
        };

        // 1. Sync Account Info
        const accountInfo = await this.adapter.getAccountInfo(decryptedCreds);
        await this.prisma.brokerAccount.updateMany({
          where: { brokerId: connection.brokerId, accountId: accountInfo.accountId },
          data: { balance: accountInfo.balance, updatedAt: new Date() },
        });

        // 2. Sync Positions
        const positions = await this.adapter.getPositions(decryptedCreds);
        // Logic to update broker_positions table...

        // Update connection status
        await this.prisma.brokerConnection.update({
          where: { id: connection.id },
          data: { lastSyncAt: new Date() },
        });

        this.ws.broadcastBrokerStatus({ connectionId: connection.id, status: connection.status });
      } catch (err) {
        this.logger.error(`Failed to sync broker ${connection.brokerId}: ${err.message}`);
      }
    }
  }
}
