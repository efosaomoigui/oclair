import { Injectable } from '@nestjs/common';

@Injectable()
export class SessionStateService {
  getCurrentSession() {
    const hour = new Date().getUTCHours();

    if (hour >= 0 && hour < 9) return 'ASIA';
    if (hour >= 8 && hour < 17) return 'LONDON';
    if (hour >= 13 && hour < 22) return 'NEW_YORK';
    return 'OFF_HOURS';
  }

  getTimeToSessionCloseMinutes() {
    const now = new Date();
    const currentSession = this.getCurrentSession();
    
    let closeHour = 0;
    if (currentSession === 'ASIA') closeHour = 9;
    else if (currentSession === 'LONDON') closeHour = 17;
    else if (currentSession === 'NEW_YORK') closeHour = 22;
    else return 0;

    const closeTime = new Date(now);
    closeTime.setUTCHours(closeHour, 0, 0, 0);
    
    const diffMs = closeTime.getTime() - now.getTime();
    return Math.max(0, Math.floor(diffMs / 60000));
  }
}
