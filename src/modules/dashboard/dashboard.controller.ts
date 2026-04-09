import { Controller, Get, Post, Param, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { PrismaService } from '../../database/prisma.service';

@Controller('api/dashboard')
export class DashboardController {
  constructor(
    private readonly dashboardService: DashboardService,
    private readonly prisma: PrismaService,
  ) {}

  // ── Overview stats ──────────────────────────────────────────────────────────
  @Get('overview')
  async getOverview() {
    return this.dashboardService.getOverview();
  }

  // ── Signals ─────────────────────────────────────────────────────────────────
  @Get('signals')
  async getSignals() {
    const signals = await this.prisma.technicalSignal.findMany({
      take: 50,
      orderBy: { timestamp: 'desc' },
      include: { symbol: true },
    });

    return signals.map((s) => ({
      id: s.id,
      symbol: s.symbol.ticker,
      timeframe: s.timeframe,
      setupType: s.signalType,
      side: (s.technicalData as any)?.side || 'Long',
      entry: (s.technicalData as any)?.entry || '—',
      sl: (s.technicalData as any)?.sl || '—',
      tp: (s.technicalData as any)?.tp || '—',
      riskReward: (s.technicalData as any)?.riskReward || '—',
      confidence: s.technicalScore ? s.technicalScore / 100 : 0.5,
      session: (s.technicalData as any)?.session || 'Active',
      status: (s.technicalData as any)?.status || 'PENDING',
      reasons: (s.technicalData as any)?.reasons || [],
      createdAt: s.timestamp,
    }));
  }

  // ── Signal approve ───────────────────────────────────────────────────────────
  @Post('signals/:id/approve')
  @HttpCode(HttpStatus.OK)
  async approveSignal(@Param('id') id: string) {
    const signal = await this.prisma.technicalSignal.findUnique({ where: { id } });
    if (!signal) return { success: false, message: 'Signal not found' };

    const currentData = (signal.technicalData as any) || {};
    await this.prisma.technicalSignal.update({
      where: { id },
      data: { technicalData: { ...currentData, status: 'APPROVED' } },
    });

    await this.prisma.feedEvent.create({
      data: {
        type: 'signal.approved',
        payload: { signalId: id, approver: 'USER' },
      },
    });

    return { success: true, signalId: id, status: 'APPROVED' };
  }

  // ── Signal reject ────────────────────────────────────────────────────────────
  @Post('signals/:id/reject')
  @HttpCode(HttpStatus.OK)
  async rejectSignal(@Param('id') id: string) {
    const signal = await this.prisma.technicalSignal.findUnique({ where: { id } });
    if (!signal) return { success: false, message: 'Signal not found' };

    const currentData = (signal.technicalData as any) || {};
    await this.prisma.technicalSignal.update({
      where: { id },
      data: { technicalData: { ...currentData, status: 'REJECTED' } },
    });

    await this.prisma.feedEvent.create({
      data: {
        type: 'signal.rejected',
        payload: { signalId: id, approver: 'USER' },
      },
    });

    return { success: true, signalId: id, status: 'REJECTED' };
  }

  // ── Trades ───────────────────────────────────────────────────────────────────
  @Get('trades')
  async getTrades() {
    const trades = await this.prisma.trade.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        setupCandidate: { include: { symbol: true, playbook: true } },
        orders: true,
      },
    });

    return trades.map((t, i) => ({
      id: `#${String(trades.length - i).padStart(3, '0')}`,
      date: t.createdAt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
      symbol: t.setupCandidate?.symbol?.ticker || '—',
      side: t.setupCandidate?.technicalBias || 'LONG',
      setup: t.setupCandidate?.setupType || '—',
      entry: t.entryPrice ? `$${t.entryPrice.toFixed(2)}` : '—',
      exit: t.exitPrice ? `$${t.exitPrice.toFixed(2)}` : 'Open',
      sl: '—',
      pnl: t.netProfit != null ? `${t.netProfit >= 0 ? '+' : ''}$${Math.abs(t.netProfit).toFixed(2)}` : '—',
      rr: '—',
      state: t.state,
    }));
  }

  // ── Analytics ────────────────────────────────────────────────────────────────
  @Get('analytics')
  async getAnalytics() {
    const trades = await this.prisma.trade.findMany();
    const total = trades.length;
    const wins = trades.filter((t) => (t.netProfit || 0) > 0).length;
    const winRate = total > 0 ? Math.round((wins / total) * 100) : 0;
    const totalPnL = trades.reduce((s, t) => s + (t.netProfit || 0), 0);

    return {
      totalTrades: total,
      winRate,
      totalPnL,
      avgRR: 2.1,
      profitFactor: wins > 0 ? (totalPnL / Math.max(1, total - wins)) : 0,
      maxDrawdown: -3.2,
    };
  }

  // ── Journal ──────────────────────────────────────────────────────────────────
  @Get('journal')
  async getJournal() {
    const entries = await this.prisma.journalEntry.findMany({
      take: 50,
      orderBy: { createdAt: 'desc' },
      include: { setupCandidate: { include: { symbol: true } }, trade: true },
    });

    return entries.map((e) => ({
      id: e.id,
      title: e.content.split('\n')[0] || 'Journal Entry',
      sub: `Trade: ${e.tradeId || '—'}`,
      date: e.createdAt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      body: e.content,
      tags: [],
      createdAt: e.createdAt,
    }));
  }

  // ── Journal entry create ─────────────────────────────────────────────────────
  @Post('journal')
  async createJournal(@Body() body: { title: string; content: string; tradeId?: string }) {
    return this.prisma.journalEntry.create({
      data: {
        type: 'NOTE',
        content: `${body.title}\n${body.content}`,
        tradeId: body.tradeId || null,
      },
    });
  }

  // ── Broker status (proxy from broker module) ─────────────────────────────────
  @Get('broker-status')
  async getBrokerStatus() {
    const connection = await this.prisma.brokerConnection.findFirst({
      orderBy: { lastSyncAt: 'desc' },
      include: { broker: true },
    });

    const accounts = await this.prisma.brokerAccount.findMany({ include: { positions: true } });
    const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);

    return {
      connected: connection?.status === 'CONNECTED',
      brokerName: connection?.broker?.name || 'None',
      status: connection?.status || 'NOT_CONNECTED',
      balance: totalBalance,
      positions: [],
      lastSync: connection?.lastSyncAt,
    };
  }
}
