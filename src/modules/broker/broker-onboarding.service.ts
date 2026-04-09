import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { BrokerTokenService } from './broker-token.service';
import { MockBrokerAdapter } from './mock-broker-adapter.service';
import { BrokerConnectionStatus } from '../../common/enums';

@Injectable()
export class BrokerOnboardingService {
  private readonly logger = new Logger(BrokerOnboardingService.name);

  constructor(
    private prisma: PrismaService,
    private tokenService: BrokerTokenService,
    private adapter: MockBrokerAdapter,
  ) {}

  async onboard(brokerName: string, credentials: { key: string; secret: string; passphrase?: string }) {
    // 1. Find or create broker
    let broker = await this.prisma.broker.findUnique({ where: { name: brokerName } });
    if (!broker) {
      broker = await this.prisma.broker.create({ data: { name: brokerName } });
    }

    // 2. Encrypt credentials
    const encryptedKey = this.tokenService.encrypt(credentials.key);
    const encryptedSecret = this.tokenService.encrypt(credentials.secret);
    const encryptedPassphrase = credentials.passphrase ? this.tokenService.encrypt(credentials.passphrase) : null;

    // 3. Validate with Adapter
    const status = await this.adapter.validateCredentials(credentials);
    if (status !== BrokerConnectionStatus.CONNECTED) {
      throw new BadRequestException('Invalid broker credentials');
    }

    // 4. Save Credentials
    await this.prisma.brokerCredentials.upsert({
      where: { brokerId: broker.id },
      update: {
        encryptedKey,
        encryptedSecret,
        passphrase: encryptedPassphrase,
      },
      create: {
        brokerId: broker.id,
        encryptedKey,
        encryptedSecret,
        passphrase: encryptedPassphrase,
      },
    });

    // 5. Create Connection record
    const connection = await this.prisma.brokerConnection.create({
      data: {
        brokerId: broker.id,
        status: BrokerConnectionStatus.CONNECTED,
        lastSyncAt: new Date(),
      },
    });

    // 6. Sync account metadata (Briefly)
    const accountInfo = await this.adapter.getAccountInfo(credentials);
    await this.prisma.brokerAccount.upsert({
      where: { accountId: accountInfo.accountId },
      update: {
        balance: accountInfo.balance,
        currency: accountInfo.currency,
      },
      create: {
        brokerId: broker.id,
        accountId: accountInfo.accountId,
        balance: accountInfo.balance,
        currency: accountInfo.currency,
      },
    });

    return { connectionId: connection.id, status: connection.status };
  }
}
