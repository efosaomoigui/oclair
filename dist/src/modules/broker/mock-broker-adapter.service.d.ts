import { BrokerAdapter } from './broker-adapter.interface';
import { BrokerConnectionStatus } from '../../common/enums';
export declare class MockBrokerAdapter implements BrokerAdapter {
    private readonly logger;
    validateCredentials(credentials: any): Promise<BrokerConnectionStatus>;
    getAccountInfo(credentials: any): Promise<{
        accountId: string;
        balance: number;
        equity: number;
        currency: string;
    }>;
    getPositions(credentials: any): Promise<never[]>;
    getOrders(credentials: any): Promise<never[]>;
    placeOrder(credentials: any, orderData: any): Promise<{
        brokerOrderId: string;
        status: string;
    }>;
    modifyOrder(credentials: any, orderId: string, modificationData: any): Promise<{
        success: boolean;
    }>;
    cancelOrder(credentials: any, orderId: string): Promise<{
        success: boolean;
    }>;
    cancelAllPending(credentials: any): Promise<number>;
    closeAllPositions(credentials: any): Promise<number>;
}
