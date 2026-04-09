import { Injectable } from '@nestjs/common';

@Injectable()
export class KillzoneService {
  isKillzone() {
    const hour = new Date().getUTCHours();
    
    // London Open: 07:00 - 10:00 UTC
    if (hour >= 7 && hour < 10) return true;
    
    // New York Open: 12:00 - 15:00 UTC
    if (hour >= 12 && hour < 15) return true;
    
    // London Close: 15:00 - 17:00 UTC
    if (hour >= 15 && hour < 17) return true;
    
    return false;
  }
}
