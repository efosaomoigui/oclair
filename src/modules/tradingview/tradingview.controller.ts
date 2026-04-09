import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { TradingviewService } from './tradingview.service';

@Controller('api/tradingview')
export class TradingviewController {
  constructor(private readonly tradingviewService: TradingviewService) {}

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  async handleWebhook(@Body() payload: any) {
    return this.tradingviewService.handleWebhook(payload);
  }
}
