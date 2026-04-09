import { Module, Global } from '@nestjs/common';
import { SessionStateService } from './session-state.service';
import { KillzoneService } from './killzone.service';
import { SessionModeService } from './session-mode.service';

@Global()
@Module({
  providers: [SessionStateService, KillzoneService, SessionModeService],
  exports: [SessionStateService, KillzoneService, SessionModeService],
})
export class SessionsModule {}
