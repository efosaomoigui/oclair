import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { WsGateway } from '../../ws/ws.gateway';
import { TradeLifecycleState } from '../../common/enums';

@Injectable()
export class TradeLifecycleService {
  private readonly logger = new Logger(TradeLifecycleService.name);

  // Define valid next states for each state
  private readonly transitions: Record<TradeLifecycleState, TradeLifecycleState[]> = {
    [TradeLifecycleState.WATCHING]: [TradeLifecycleState.SETUP_IDENTIFIED, TradeLifecycleState.INVALIDATED],
    [TradeLifecycleState.SETUP_IDENTIFIED]: [TradeLifecycleState.ZONE_MARKED, TradeLifecycleState.INVALIDATED],
    [TradeLifecycleState.ZONE_MARKED]: [TradeLifecycleState.WAITING_FOR_RETRACEMENT, TradeLifecycleState.INVALIDATED],
    [TradeLifecycleState.WAITING_FOR_RETRACEMENT]: [TradeLifecycleState.REVALIDATION_PENDING, TradeLifecycleState.INVALIDATED],
    [TradeLifecycleState.REVALIDATION_PENDING]: [TradeLifecycleState.READY_TO_EXECUTE, TradeLifecycleState.INVALIDATED],
    [TradeLifecycleState.READY_TO_EXECUTE]: [TradeLifecycleState.EXECUTED, TradeLifecycleState.INVALIDATED],
    [TradeLifecycleState.EXECUTED]: [TradeLifecycleState.MANAGING, TradeLifecycleState.INVALIDATED],
    [TradeLifecycleState.MANAGING]: [TradeLifecycleState.CLOSED, TradeLifecycleState.INVALIDATED],
    [TradeLifecycleState.CLOSED]: [TradeLifecycleState.REVIEWED],
    [TradeLifecycleState.INVALIDATED]: [TradeLifecycleState.REVIEWED],
    [TradeLifecycleState.REVIEWED]: [], // Terminal
  };

  constructor(
    private prisma: PrismaService,
    private ws: WsGateway,
  ) {}

  async transitionTo(setupCandidateId: string, newState: TradeLifecycleState, reason?: string) {
    const candidate = await this.prisma.setupCandidate.findUnique({
      where: { id: setupCandidateId },
    });

    if (!candidate) {
      throw new BadRequestException(`SetupCandidate ${setupCandidateId} not found`);
    }

    const fromState = candidate.lifecycleState as TradeLifecycleState;

    if (!this.canTransition(fromState, newState)) {
      throw new BadRequestException(
        `Invalid state transition from ${fromState} to ${newState}. Valid next states: ${this.getValidNextStates(fromState).join(', ')}`,
      );
    }

    // Update state
    const updatedCandidate = await this.prisma.setupCandidate.update({
      where: { id: setupCandidateId },
      data: { lifecycleState: newState },
    });

    // Side Effects:
    // 1. Create Journal entry
    await this.prisma.journalEntry.create({
      data: {
        setupCandidateId,
        type: 'STATE_TRANSITION',
        fromState,
        toState: newState,
        content: `Transitioned from ${fromState} to ${newState}`,
        reason,
      },
    });

    // 2. Create Feed event
    await this.prisma.feedEvent.create({
      data: {
        type: 'setup.updated',
        payload: {
          setupCandidateId,
          fromState,
          toState: newState,
          reason,
        },
      },
    });

    // 3. Broadcast WebSocket event
    this.ws.broadcastSetupUpdated({
      setupCandidateId,
      fromState,
      toState: newState,
      reason,
      timestamp: new Date(),
    });

    this.logger.log(`SetupCandidate ${setupCandidateId} transitioned: ${fromState} -> ${newState}`);
    return updatedCandidate;
  }

  getCurrentState(candidate: any): TradeLifecycleState {
    return candidate.lifecycleState as TradeLifecycleState;
  }

  getValidNextStates(state: TradeLifecycleState): TradeLifecycleState[] {
    return this.transitions[state] || [];
  }

  isTerminalState(state: TradeLifecycleState): boolean {
    return this.getValidNextStates(state).length === 0;
  }

  canTransition(from: TradeLifecycleState, to: TradeLifecycleState): boolean {
    return this.transitions[from]?.includes(to) || false;
  }
}
