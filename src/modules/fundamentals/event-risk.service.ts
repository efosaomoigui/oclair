import { Injectable } from '@nestjs/common';
import { EconomicCalendarService } from './economic-calendar.service';

@Injectable()
export class EventRiskService {
  constructor(private calendar: EconomicCalendarService) {}

  computeEventRisk(symbol: string, windowMinutes = 60) {
    const events = this.calendar.getEventsForSymbol(symbol);
    const now = Date.now();
    const windowMs = windowMinutes * 60000;

    const nearEvents = events.filter(e => {
      const timeDiff = e.timestamp.getTime() - now;
      return timeDiff > 0 && timeDiff <= windowMs;
    });

    if (nearEvents.some(e => e.impact === 'HIGH')) return 'HIGH';
    if (nearEvents.some(e => e.impact === 'MEDIUM')) return 'MEDIUM';
    return 'LOW';
  }
}
