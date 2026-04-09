import { BrokerConnectionStatus } from '../../common/enums';
export interface BrokerAdapter {
    validateCredentials(credentials: any): Promise<BrokerConnectionStatus>;
    getAccountInfo(credentials: any): Promise<any>;
    getPositions(credentials: any): Promise<any[]>;
    getOrders(credentials: any): Promise<any[]>;
    placeOrder(credentials: any, orderData: any): Promise<any>;
    modifyOrder(credentials: any, orderId: string, modificationData: any): Promise<any>;
    cancelOrder(credentials: any, orderId: string): Promise<any>;
    cancelAllPending(credentials: any): Promise<number>;
    closeAllPositions(credentials: any): Promise<number>;
}
