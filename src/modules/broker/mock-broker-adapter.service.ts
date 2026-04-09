import { Injectable, Logger } from '@nestjs/common';
import { BrokerAdapter } from './broker-adapter.interface';
import { BrokerConnectionStatus } from '../../common/enums';

@Injectable()
export class MockBrokerAdapter implements BrokerAdapter {
  private readonly logger = new Logger(MockBrokerAdapter.name);

  async validateCredentials(credentials: any): Promise<BrokerConnectionStatus> {
    return BrokerConnectionStatus.CONNECTED;
  }

  async getAccountInfo(credentials: any) {
    return {
      accountId: 'MOCK-12345',
      balance: 100000,
      equity: 100000,
      currency: 'USD',
    };
  }

  async getPositions(credentials: any) {
    return [];
  }

  async getOrders(credentials: any) {
    return [];
  }

  async placeOrder(credentials: any, orderData: any) {
    this.logger.log(`Mock placing order: ${JSON.stringify(orderData)}`);
    return { brokerOrderId: `MOCK-ORD-${Date.now()}`, status: 'FILLED' };
  }

  async modifyOrder(credentials: any, orderId: string, modificationData: any) {
    return { success: true };
  }

  async cancelOrder(credentials: any, orderId: string) {
    return { success: true };
  }

  async cancelAllPending(credentials: any) {
    return 0;
  }

  async closeAllPositions(credentials: any) {
    return 0;
  }
}
