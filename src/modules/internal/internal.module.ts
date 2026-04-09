import { Module } from '@nestjs/common';
import { InternalController } from './internal.controller';
import { WsModule } from '../../ws/ws.module';

@Module({
  imports: [WsModule],
  controllers: [InternalController],
})
export class InternalModule {}
