import { EconomicCalendarService } from './economic-calendar.service';
export declare class EventRiskService {
    private calendar;
    constructor(calendar: EconomicCalendarService);
    computeEventRisk(symbol: string, windowMinutes?: number): "HIGH" | "MEDIUM" | "LOW";
}
