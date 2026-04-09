import { PrismaService } from '../../database/prisma.service';
import { WsGateway } from '../../ws/ws.gateway';
export declare class EconomicCalendarService {
    private prisma;
    private ws;
    private readonly logger;
    private events;
    constructor(prisma: PrismaService, ws: WsGateway);
    refreshEvents(): Promise<void>;
    getEventsForSymbol(symbol: string): any[];
    getAllEvents(): any[];
}
