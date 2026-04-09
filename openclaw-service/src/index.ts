import axios from 'axios';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config();

const API_URL = process.env.BACKEND_URL || 'http://oclair-app:3000';
const SCAN_INTERVAL = 15000; // 15 seconds

class OpenClawOrchestrator {
  private isScanning = false;
  private currentStep = 0;
  private totalSteps = 7;

  constructor() {
    console.log('--- OpenClaw Orchestration Engine Started ---');
    this.init();
  }

  private async init() {
    console.log('Status: Foundation Loaded');
    console.log('Skill: OCLAIR_SKILL.md');
    
    // Start the heartbeat loop
    this.loop();
  }

  private async loop() {
    while (true) {
      if (!this.isScanning) {
        await this.runScanCycle();
      }
      await new Promise((resolve) => setTimeout(resolve, SCAN_INTERVAL));
    }
  }

  private async runScanCycle() {
    this.isScanning = true;
    this.currentStep = 1;
    console.log('[OpenClaw] Starting scanning cycle...');

    try {
      // 1. Market Condition Assessment
      await this.broadcastThought(1, 'Market Condition Assessment: Fetching HTF data...', 'info');
      
      // 2. Instrument Selection (Mocking for now)
      this.currentStep = 2;
      await this.broadcastThought(2, 'Selection: Focus shifted to BTCUSDT (High Confluence)', 'info');

      // 3. Technical Analysis
      this.currentStep = 3;
      await this.broadcastThought(3, 'TA: Scanning 4H structure...', 'info');
      
      // 4. Confluence Check
      this.currentStep = 4;
      await this.broadcastThought(4, 'Confluence: Checking OB pullback against Playbook', 'info');

      // 5. Final Step
      this.currentStep = 7;
      await this.broadcastThought(7, 'Scan Complete: Awaiting next interval.', 'success');
      
    } catch (error) {
      console.error('Error during scan cycle:', error);
    } finally {
      this.isScanning = false;
      this.currentStep = 0;
    }
  }

  private async broadcastThought(step: number, text: number | string, level: string) {
    console.log(`[Phase ${step}/${this.totalSteps}] ${text}`);
    try {
      await axios.post(`${API_URL}/api/internal/broadcast`, {
        channel: 'thought',
        payload: {
          step,
          total: this.totalSteps,
          text,
          level
        }
      });
    } catch (e: any) {
      console.error(`[OpenClaw] Broadcast failed: ${e.message} (Target: ${API_URL}/api/internal/broadcast)`);
    }

  }
}

new OpenClawOrchestrator();
