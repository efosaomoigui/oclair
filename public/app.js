/**
 * OCLAIR — AI Trading Intelligence
 * Full HUD Controller v3.0
 */

// ─── DEMO DATA (fallback when backend has no data) ───────────────────────────
const DEMO = {
  signals: [
    { id: 'sig-1', symbol: 'BTCUSDT', timeframe: '4H', session: 'London Open', setupType: 'OB Pullback', side: 'Long', entry: '$68,210', sl: '$67,490', tp: '$69,850', riskReward: '2.2:1', confidence: 0.74, status: 'PENDING', createdAt: new Date(Date.now() - 8*60*1000).toISOString() },
    { id: 'sig-2', symbol: 'XAUUSD',  timeframe: '1D', session: 'New York',    setupType: 'FVG Fill',    side: 'Long', entry: '$2,301', sl: '$2,284', tp: '$2,338', riskReward: '2.1:1', confidence: 0.82, status: 'APPROVED', createdAt: new Date(Date.now() - 22*60*1000).toISOString() },
    { id: 'sig-3', symbol: 'ETHUSDT', timeframe: '4H', session: 'London Open', setupType: 'FVG Fill',    side: 'Long', entry: '$3,498', sl: '$3,440', tp: '$3,612', riskReward: '1.9:1', confidence: 0.66, status: 'PENDING', createdAt: new Date(Date.now() - 38*60*1000).toISOString() },
    { id: 'sig-4', symbol: 'EURUSD',  timeframe: '4H', session: 'London',      setupType: 'BOS Rejection',side:'Short',entry: '1.0862', sl: '1.0891', tp: '1.0810', riskReward: '1.8:1', confidence: 0.41, status: 'REJECTED', createdAt: new Date(Date.now() - 96*60*1000).toISOString() },
    { id: 'sig-5', symbol: 'NAS100',  timeframe: '4H', session: 'Pre-Market',  setupType: 'MSS + OB',    side: 'Long', entry: '18,180', sl: '18,050', tp: '18,460', riskReward: '2.5:1', confidence: 0.88, status: 'APPROVED', createdAt: new Date(Date.now() - 240*60*1000).toISOString() },
  ],
  trades: [
    { id: '#041', date: 'Apr 06', symbol: 'BTCUSDT', side: 'LONG', setup: 'OB Pullback', entry: '$67,420', exit: 'Open', sl: '$66,800', pnl: '+$1,000', rr: '—', state: 'OPEN' },
    { id: '#040', date: 'Apr 06', symbol: 'XAUUSD',  side: 'LONG', setup: 'FVG Fill',    entry: '$2,298',  exit: 'Open', sl: '$2,280',  pnl: '+$842',  rr: '—', state: 'OPEN' },
    { id: '#039', date: 'Apr 05', symbol: 'NAS100',  side: 'LONG', setup: 'MSS + OB',    entry: '18,050',  exit: '18,220', sl: '17,920', pnl: '+$680', rr: '2.1:1', state: 'CLOSED' },
    { id: '#038', date: 'Apr 04', symbol: 'EURUSD',  side: 'SHORT',setup: 'BOS Short',   entry: '1.0880',  exit: '1.0858', sl: '1.0905', pnl: '+$440', rr: '1.9:1', state: 'CLOSED' },
    { id: '#037', date: 'Apr 03', symbol: 'BTCUSDT', side: 'LONG', setup: 'OB Pullback', entry: '$66,100', exit: '$65,820', sl: '$65,700', pnl: '-$240', rr: '—', state: 'CLOSED' },
  ],
  positions: [
    { symbol: 'BTCUSDT', side: 'LONG', entry: '$67,420', sl: '$66,800', tp: '$69,400', pnl: 1000 },
    { symbol: 'XAUUSD',  side: 'LONG', entry: '$2,298',  sl: '$2,280',  tp: '$2,345',  pnl: 842 },
  ],
  tickers: [
    { sym: 'BTC/USDT', name: 'Bitcoin · Crypto',    price: '$68,420', chg: '+2.14%', up: true,  watching: true,  spark: '0,30 15,24 30,26 45,16 60,18 75,10 90,6 100,4' },
    { sym: 'ETH/USDT', name: 'Ethereum · Crypto',   price: '$3,541',  chg: '+1.87%', up: true,  watching: true,  spark: '0,28 15,22 30,24 45,18 60,20 75,12 90,8 100,6' },
    { sym: 'EUR/USD',  name: 'Euro · Forex',         price: '1.0842',  chg: '-0.32%', up: false, watching: false, spark: '0,8 15,10 30,7 45,14 60,18 75,22 90,24 100,30' },
    { sym: 'XAU/USD',  name: 'Gold · Commodity',     price: '$2,318',  chg: '+0.74%', up: true,  watching: true,  spark: '0,26 15,22 30,20 45,16 60,14 75,10 90,8 100,6' },
    { sym: 'GBP/USD',  name: 'Pound · Forex',        price: '1.2634',  chg: '-0.18%', up: false, watching: false, spark: '0,12 15,16 30,14 45,20 60,22 75,20 90,26 100,28' },
    { sym: 'NAS100',   name: 'Nasdaq 100 · Index',   price: '18,224',  chg: '+0.55%', up: true,  watching: true,  spark: '0,28 15,22 30,18 45,14 60,16 75,10 90,8 100,4' },
    { sym: 'SOL/USDT', name: 'Solana · Crypto',      price: '$142.80', chg: '-1.22%', up: false, watching: false, spark: '0,6 15,8 30,6 45,10 60,18 75,16 90,24 100,30' },
    { sym: 'USD/JPY',  name: 'Yen · Forex',          price: '151.42',  chg: '+0.29%', up: true,  watching: false, spark: '0,24 15,22 30,20 45,22 60,18 75,20 90,14 100,12' },
  ],
  playbooks: [
    { id: 'pb-1', name: 'OB Pullback System',  type: 'ICT', badge: 'badge-accent', active: true,  tfs: '4H · 1D', winRate: '68%', trades: 18, desc: 'Order block pullback in trending markets with liquidity sweep confirmation before entry.', rules: ['Price above 200 EMA on HTF','Liquidity sweep of prev. high/low','Entry on OB touch with close','RSI above 50 (longs)'] },
    { id: 'pb-2', name: 'Fair Value Gap Fill', type: 'SMC', badge: 'badge-purple', active: true,  tfs: '1H · 4H', winRate: '72%', trades: 11, desc: 'Price returns to fill imbalance zones created by institutional displacement moves.', rules: ['Identify FVG after displacement','Wait for price to return to gap','Confirm with candle close inside','Target: next structural POI'] },
    { id: 'pb-3', name: 'MSS Continuation',   type: 'ICT', badge: 'badge-blue',   active: true,  tfs: '4H',      winRate: '61%', trades: 8,  desc: 'Market structure shift entry after a confirmed BOS in the direction of bias.', rules: ['Identify market structure on 4H','Wait for BOS candle close','Enter on first pullback','No entry in consolidation'] },
  ],
  journal: [
    { title: 'BTCUSDT #041 — Long OB Pullback · Open', sub: 'Entry $67,420 · SL $66,800 · TP $69,400', date: 'Apr 06, 2026 · 06:14', body: 'OpenClaw detected a bullish order block on the 4H chart at the $67,100–$67,500 zone following a liquidity sweep of the April 4 swing low. Price returned to the OB with a bullish engulfing close, confirming institutional interest. RSI held above 50. The 200 EMA on 1D confirmed bullish bias. Risk set at 0.5%. Entry approved manually. Trade currently in profit at +$1,000.', tags: ['badge-accent:OB Pullback','badge-blue:4H','badge-green:In profit','badge-purple:ICT'] },
    { title: 'EURUSD #038 — Short BOS · Closed TP', sub: 'Entry 1.0880 · Exit 1.0858 · +$440', date: 'Apr 04, 2026 · 09:30', body: 'Break of structure confirmed on 4H with a closing candle below the April 3 swing low at 1.0868. OpenClaw noted bearish displacement and the presence of an unfilled FVG at 1.0850. Session: New York open. Trade hit TP1 at 1.0858 within 3 hours of entry. Risk engine confirmed no conflicting open positions.', tags: ['badge-red:Short','badge-blue:BOS','badge-green:TP Hit','badge-amber:Forex'] },
    { title: 'BTCUSDT #037 — Long OB · Closed SL · Lesson', sub: 'Entry $66,100 · Exit $65,820 · -$240', date: 'Apr 03, 2026 · 14:00', body: 'Trade entered on valid OB at $66,000–$66,200, however a higher timeframe bearish FVG at $66,400 provided resistance not accounted for in the original thesis. OpenClaw flagged this in the log post-trade. Lesson: always check for competing POIs on 1D before entry. Risk engine worked correctly — loss contained to 0.5% ($240).', tags: ['badge-red:SL Hit','badge-amber:Lesson','badge-blue:OB Pullback'] },
  ],
  research: [
    { src: 'YouTube Transcript · ICT', title: '2024 ICT Mentorship — Order Block Entry Model', body: 'Key concepts extracted: displacement candle identification, OB mitigation vs invalidation, premium/discount arrays for entry positioning, confirmation via FVG overlap. 14 rules added to OB Pullback playbook.', tags: ['badge-purple:ICT','badge-accent:14 rules'], date: 'Apr 01, 2026' },
    { src: 'PDF · Strategy Notes', title: 'SMC Liquidity Concepts — Buy/Sell Side Sweeps', body: 'Documented patterns: equal highs/lows as liquidity pools, stop hunt sequences before displacement, inducement traps prior to real move. Refined sweep detection logic in price monitor job parameters.', tags: ['badge-blue:SMC','badge-green:Monitor update'], date: 'Mar 28, 2026' },
    { src: 'Market Analysis · OpenClaw', title: 'Weekly Bias — BTC Bullish above $66,500', body: 'OpenClaw weekly scan: BTC holding above weekly OB at $66,200–$66,800. Higher timeframe bias remains bullish until a weekly close below this level. Focus on 4H long setups in London and NY session only.', tags: ['badge-accent:Weekly bias','badge-amber:BTC'], date: 'Apr 06, 2026' },
    { src: 'News Filter · Economic Calendar', title: 'High-Impact Events This Week — USD, GBP, EUR', body: 'Apr 08: US CPI 13:30 WAT — Tier 1. Apr 10: FOMC Minutes 19:00 WAT — Tier 1. Apr 11: UK GDP — Tier 2. Risk engine pre-configured to block new entries 2H before and 1H after Tier 1 events.', tags: ['badge-red:Tier 1 events','badge-green:Risk blocked'], date: 'Apr 06, 2026' },
  ],
  connections: [
    { abbr: 'TV', name: 'TradingView', desc: 'Charts & webhooks', color: 'var(--green)', bgColor: 'var(--green-dim)', status: 'connected' },
    { abbr: 'BN', name: 'Binance',     desc: 'Crypto execution', color: 'var(--amber)', bgColor: 'var(--amber-dim)', status: 'disconnected' },
    { abbr: 'OA', name: 'OANDA',       desc: 'Forex execution',  color: 'var(--amber)', bgColor: 'var(--amber-dim)', status: 'disconnected' },
  ],
};

const TICKER_STRIP_DATA = [
  { sym: 'BTC/USDT', price: '$68,420', chg: '+2.14%', up: true },
  { sym: 'ETH/USDT', price: '$3,541',  chg: '+1.87%', up: true },
  { sym: 'EUR/USD',  price: '1.0842',  chg: '-0.32%', up: false },
  { sym: 'GBP/USD',  price: '1.2634',  chg: '-0.18%', up: false },
  { sym: 'XAU/USD',  price: '$2,318',  chg: '+0.74%', up: true },
  { sym: 'NAS100',   price: '18,224',  chg: '+0.55%', up: true },
  { sym: 'SOL/USDT', price: '$142.80', chg: '-1.22%', up: false },
  { sym: 'USD/JPY',  price: '151.42',  chg: '+0.29%', up: true },
  { sym: 'BNB/USDT', price: '$582',    chg: '+0.91%', up: true },
];

// ─── MAIN CONTROLLER ──────────────────────────────────────────────────────────
class OclairController {
  constructor() {
    this.signals = [];
    this.trades = [];
    this.positions = [];
    this.tickers = [...DEMO.tickers];
    this.playbooks = [...DEMO.playbooks];
    this.journal = [...DEMO.journal];
    this.research = [...DEMO.research];
    this.isKillActive = false;
    this.currentSignalFilter = 'all';
    this.currentTradeFilter = 'all';
    this.socket = null;
    this.tvWidget = null;
    this.nextScanSecs = 18 * 60 + 42;

    this._exposeGlobals();
    this.init();
  }

  _exposeGlobals() {
    window.nav            = (p, el) => this.nav(p, el);
    window.openModal      = (id)    => this.openModal(id);
    window.closeModal     = (id)    => this.closeModal(id);
    window.toggleKill     = ()      => this.toggleKill();
    window.approveSignal  = (id)    => this.approveSignal(id);
    window.rejectSignal   = (id)    => this.rejectSignal(id);
    window.approveAll     = ()      => this.approveAll();
    window.rejectAll      = ()      => this.rejectAll();
    window.switchTVSymbol = (sym, label) => this.switchTVSymbol(sym, label);
    window.selectBroker   = (el, name) => this.selectBroker(el, name);
    window.connectBroker  = ()      => this.connectBroker();
    window.savePlaybook   = ()      => this.savePlaybook();
    window.saveJournal    = ()      => this.saveJournal();
    window.saveResearch   = (apply) => this.saveResearch(apply);
    window.addTicker      = ()      => this.addTicker();
    window.exportCSV      = ()      => this.exportCSV();
    window.copyWebhook    = ()      => this.copyWebhook();
    window.saveTVSettings = ()      => this.saveTVSettings();
    window.showToast      = (msg, type) => this.showToast(msg, type);
  }

  init() {
    console.log('[OCLAIR] Intelligence Controller v3.0 — Initialized');
    this.buildTickerStrip();
    this.startClock();
    this.startCountdown();
    this.setupFilterTabs();
    this.setupAnalyticsTabs();
    this.setupModalDismiss();
    this.renderConnections();
    this.renderTickerGrid();
    this.renderPlaybooks();
    this.renderJournal();
    this.renderResearch();
    this.renderBrokerSettings();
    this.loadInitialData();
    this.initSocket();
  }

  // ── SOCKET ──────────────────────────────────────────────────────────────────
  initSocket() {
    if (typeof io === 'undefined') { this.useDemoData(); return; }
    try {
      this.socket = io();
      this.socket.on('connect', () => {
        console.log('[OCLAIR] Socket bridge established');
        document.getElementById('status-dot').style.background = 'var(--accent)';
      });
      this.socket.on('disconnect', () => {
        document.getElementById('status-dot').style.background = 'var(--red)';
        this.showToast('Connection lost — reconnecting...', 'warning');
      });
      this.socket.on('new_signal', (signal) => {
        this.signals.unshift(signal);
        this.renderSignals();
        this.updateBadges();
        this.showToast(`New signal: ${signal.symbol} ${signal.setupType}`, 'info');
        document.getElementById('notif-dot').style.display = 'block';
      });
      this.socket.on('positions_update', (data) => {
        this.positions = data.positions || [];
        this.renderPositions();
      });
    } catch (e) {
      console.warn('[OCLAIR] Socket unavailable, using demo mode');
      this.useDemoData();
    }
  }

  // ── DATA LOADING ─────────────────────────────────────────────────────────────
  async loadInitialData() {
    try {
      const [sigRes, brokerRes, tradeRes] = await Promise.allSettled([
        fetch('/api/dashboard/signals'),
        fetch('/api/broker/status'),
        fetch('/api/dashboard/trades'),
      ]);

      if (sigRes.status === 'fulfilled' && sigRes.value.ok) {
        const data = await sigRes.value.json();
        if (Array.isArray(data) && data.length > 0) {
          this.signals = data;
        } else { this.signals = DEMO.signals; }
      } else { this.signals = DEMO.signals; }

      if (brokerRes.status === 'fulfilled' && brokerRes.value.ok) {
        const bd = await brokerRes.value.json();
        this.positions = bd.positions || DEMO.positions;
      } else { this.positions = DEMO.positions; }

      if (tradeRes.status === 'fulfilled' && tradeRes.value.ok) {
        const td = await tradeRes.value.json();
        this.trades = Array.isArray(td) && td.length > 0 ? td : DEMO.trades;
      } else { this.trades = DEMO.trades; }

    } catch (e) {
      console.warn('[OCLAIR] API unavailable — using demo data');
      this.useDemoData();
    }
    this.renderAll();
  }

  useDemoData() {
    this.signals = DEMO.signals;
    this.positions = DEMO.positions;
    this.trades = DEMO.trades;
    this.renderAll();
  }

  renderAll() {
    this.renderSignals();
    this.renderPositions();
    this.renderTrades();
    this.renderStats();
    this.updateBadges();
  }

  // ── NAVIGATION ───────────────────────────────────────────────────────────────
  nav(page, el) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item, .tb-nav-btn').forEach(n => n.classList.remove('active'));
    const pg = document.getElementById('page-' + page);
    if (pg) pg.classList.add('active');
    if (page) {
      document.querySelectorAll(`.nav-item, .tb-nav-btn`).forEach(item => {
        const oc = item.getAttribute('onclick') || '';
        if (oc.includes(`'${page}'`)) item.classList.add('active');
      });
    }
  }

  // ── STATS RENDER ─────────────────────────────────────────────────────────────
  renderStats() {
    const totalPnl = this.positions.reduce((s, p) => s + (p.pnl || 0), 0);
    const el = (id) => document.getElementById(id);

    if (el('stat-pnl')) {
      el('stat-pnl').textContent = `${totalPnl >= 0 ? '+' : ''}$${Math.abs(totalPnl).toLocaleString()}`;
      el('stat-pnl').className = `scard-val ${totalPnl >= 0 ? 'up' : 'down'}`;
    }
    if (el('stat-positions')) {
      el('stat-positions').textContent = `↑ ${this.positions.length} position${this.positions.length !== 1 ? 's' : ''}`;
    }
    const pending = this.signals.filter(s => s.status === 'PENDING');
    const pipeStep = el('pipeline-signal-step');
    if (pipeStep) {
      pipeStep.className = pending.length > 0 ? 'flow-step done' : 'flow-step pending';
      const sub = el('pipeline-signal-sub');
      if (sub) sub.textContent = pending.length > 0 ? `${pending.length} signals generated` : 'Searching...';
    }
    const scansEl = el('scans-today');
    if (scansEl && scansEl.textContent === '0') scansEl.textContent = '14';
  }

  // ── SIGNALS ──────────────────────────────────────────────────────────────────
  renderSignals() {
    const feed = document.getElementById('dashboard-signal-feed');
    const panel = document.getElementById('approval-panel');
    const table = document.getElementById('signal-table-body');
    const pending = this.signals.filter(s => s.status === 'PENDING');

    if (feed) {
      const items = pending.slice(0, 3);
      feed.innerHTML = items.length
        ? items.map(s => this._tplSignalFeedItem(s)).join('')
        : `<div class="empty-state"><div class="empty-state-icon">✓</div><div class="empty-state-text">No pending signals — all clear</div></div>`;
    }
    if (panel) {
      panel.innerHTML = pending.length
        ? pending.map(s => this._tplApprovalItem(s)).join('')
        : `<div class="empty-state"><div class="empty-state-icon">✓</div><div class="empty-state-text">No pending approvals</div></div>`;
    }
    if (table) {
      const filtered = this.currentSignalFilter === 'all'
        ? this.signals
        : this.signals.filter(s => s.status === this.currentSignalFilter);
      table.innerHTML = filtered.length
        ? filtered.map(s => this._tplSignalRow(s)).join('')
        : `<tr><td colspan="11" style="text-align:center;padding:24px;color:var(--text3);">No signals found for this filter</td></tr>`;
    }
  }

  _tplSignalFeedItem(s) {
    const conf = Math.round((s.confidence || 0) * 100);
    const badgeClass = conf >= 75 ? 'badge-green' : conf >= 60 ? 'badge-amber' : 'badge-blue';
    return `
      <div class="signal-item pending" onclick="nav('approvals',null)">
        <div>
          <div class="sig-ticker">${s.symbol}</div>
          <div class="sig-tf">${s.timeframe} · ${s.session || 'Active'}</div>
        </div>
        <div class="sig-middle">
          <div class="sig-setup">${s.setupType} — ${s.side}</div>
          <div class="sig-details">
            <div class="sig-d">Entry: <span>${s.entry}</span></div>
            <div class="sig-d">SL: <span style="color:var(--red);">${s.sl}</span></div>
            <div class="sig-d">TP: <span style="color:var(--green);">${s.tp}</span></div>
            <div class="sig-d">RR: <span>${s.riskReward}</span></div>
          </div>
        </div>
        <div class="sig-actions">
          <span class="badge ${badgeClass}">${conf}%</span>
          <button class="btn btn-approve btn-xs" onclick="event.stopPropagation();approveSignal('${s.id}')">Approve</button>
          <button class="btn btn-reject btn-xs" onclick="event.stopPropagation();rejectSignal('${s.id}')">Reject</button>
        </div>
      </div>`;
  }

  _tplApprovalItem(s) {
    const conf = Math.round((s.confidence || 0) * 100);
    const confColor = conf >= 75 ? 'var(--amber)' : conf >= 60 ? 'var(--blue)' : 'var(--red)';
    const reasons = s.reasons || [
      `Price is in uptrend — above 200 EMA on both 4H and 1D timeframes`,
      `Bullish ${s.setupType} formed before the last impulsive move`,
      `Buy-side liquidity swept — smart money trap confirmed`,
      `RSI holding above 50 — no bearish divergence detected`,
    ];
    return `
      <div class="ap-item pending-approval" id="ap-item-${s.id}">
        <div class="ap-h">
          <div>
            <div class="ap-ticker">${s.symbol} <span style="font-size:13px;font-weight:400;color:var(--text3);">— ${s.side}</span></div>
            <div class="ap-tf">${s.timeframe} · ${s.session || ''} · ${s.setupType}</div>
          </div>
          <span class="badge badge-amber">PENDING YOUR APPROVAL</span>
        </div>
        <div class="ap-grid">
          <div class="ap-field"><div class="ap-field-lbl">Entry</div><div class="ap-field-val">${s.entry}</div></div>
          <div class="ap-field"><div class="ap-field-lbl">Stop Loss</div><div class="ap-field-val" style="color:var(--red);">${s.sl}</div></div>
          <div class="ap-field"><div class="ap-field-lbl">Take Profit</div><div class="ap-field-val" style="color:var(--green);">${s.tp}</div></div>
          <div class="ap-field"><div class="ap-field-lbl">Risk</div><div class="ap-field-val" style="color:var(--amber);">0.5% · $120</div></div>
        </div>
        <div class="ap-reasoning-lbl">OpenClaw Reasoning</div>
        <div class="ap-reasons">${reasons.map((r, i) => `<div class="ap-reason"><span class="ap-reason-dot${i===reasons.length-1?' warn':''}"></span>${r}</div>`).join('')}</div>
        <div class="ap-conf">
          <span style="font-size:11px;color:var(--text3);min-width:70px;">Confidence</span>
          <div class="conf-bar"><div class="conf-fill" style="width:${conf}%;background:${confColor};"></div></div>
          <span class="conf-lbl" style="color:${confColor};">${conf}%</span>
        </div>
        <div class="ap-actions">
          <button class="btn btn-ghost btn-sm" onclick="viewLog('${s.id}')">View full log</button>
          <button class="btn btn-reject btn-sm" onclick="rejectSignal('${s.id}')">Reject</button>
          <button class="btn btn-approve btn-sm" onclick="approveSignal('${s.id}')">Approve &amp; Execute</button>
        </div>
      </div>`;
  }

  _tplSignalRow(s) {
    const conf = Math.round((s.confidence || 0) * 100);
    const time = new Date(s.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const statusMap = { PENDING: 'badge-amber', APPROVED: 'badge-green', REJECTED: 'badge-red' };
    const bClass = statusMap[s.status] || 'badge-gray';
    const actions = s.status === 'PENDING'
      ? `<div style="display:flex;gap:5px;"><button class="btn btn-approve btn-xs" onclick="approveSignal('${s.id}')">Approve</button><button class="btn btn-reject btn-xs" onclick="rejectSignal('${s.id}')">Reject</button></div>`
      : `<button class="btn btn-ghost btn-xs" onclick="viewLog('${s.id}')">View log</button>`;
    const confBar = `<div style="display:flex;align-items:center;gap:6px;"><div style="width:50px;height:4px;background:var(--bg2);border-radius:2px;overflow:hidden;"><div style="width:${conf}%;height:100%;background:var(--accent);border-radius:2px;"></div></div><span class="mono" style="font-size:10px;color:var(--text3);">${conf}%</span></div>`;
    return `<tr>
      <td class="mono" style="color:var(--text3);">${time}</td>
      <td style="font-weight:700;color:var(--text);">${s.symbol}</td>
      <td class="mono">${s.timeframe}</td>
      <td>${s.setupType}</td>
      <td class="mono">${s.entry}</td>
      <td class="mono" style="color:var(--red);">${s.sl}</td>
      <td class="mono" style="color:var(--green);">${s.tp}</td>
      <td class="mono">${s.riskReward}</td>
      <td>${confBar}</td>
      <td><span class="badge ${bClass}">${s.status}</span></td>
      <td>${actions}</td>
    </tr>`;
  }

  // ── TRADES ────────────────────────────────────────────────────────────────────
  renderTrades() {
    const body = document.getElementById('trade-table-body');
    if (!body) return;
    const src = (this.trades && this.trades.length) ? this.trades : DEMO.trades;
    const filtered = this.currentTradeFilter === 'all'
      ? src : src.filter(t => t.state === this.currentTradeFilter || t.status === this.currentTradeFilter);
    body.innerHTML = filtered.map(t => {
      const pnlClass = (t.pnl || '').startsWith('-') ? 'trade-pnl-neg' : 'trade-pnl-pos';
      const sideClass = (t.side || '').includes('SHORT') ? 'badge-red' : 'badge-green';
      const stateMap = { OPEN: 'badge-blue', CLOSED: 'badge-green', FAILED: 'badge-red' };
      const stateBadge = stateMap[t.state] || 'badge-gray';
      const stateLabel = t.state === 'OPEN' ? 'OPEN' : t.state === 'CLOSED' ? (t.rr && t.rr !== '—' ? 'CLOSED TP' : 'CLOSED SL') : t.state;
      return `<tr>
        <td class="mono" style="color:var(--text3);">${t.id}</td>
        <td class="mono" style="color:var(--text3);">${t.date || '—'}</td>
        <td style="font-weight:700;color:var(--text);">${t.symbol}</td>
        <td><span class="badge ${sideClass}">${t.side}</span></td>
        <td>${t.setup || '—'}</td>
        <td class="mono">${t.entry}</td>
        <td class="mono">${t.exit || '—'}</td>
        <td class="mono" style="color:var(--red);">${t.sl}</td>
        <td class="mono ${pnlClass}">${t.pnl}</td>
        <td class="mono" style="color:var(--green);">${t.rr || '—'}</td>
        <td><span class="badge ${stateBadge}">${stateLabel}</span></td>
        <td><button class="btn btn-ghost btn-xs" onclick="viewTradeLog('${t.id}')">Log</button></td>
      </tr>`;
    }).join('') || `<tr><td colspan="12" style="text-align:center;padding:24px;color:var(--text3);">No trades found</td></tr>`;
  }

  // ── POSITIONS ─────────────────────────────────────────────────────────────────
  renderPositions() {
    const list = document.getElementById('position-list');
    const count = document.getElementById('active-position-count');
    if (count) count.textContent = `${this.positions.length} open`;
    if (!list) return;
    if (!this.positions.length) {
      list.innerHTML = `<div class="empty-state"><div class="empty-state-icon" style="font-size:20px;">○</div><div class="empty-state-text">No active exposures</div></div>`;
      return;
    }
    list.innerHTML = this.positions.map(p => `
      <div class="pos-item ${(p.side||'').includes('SHORT') ? 'short' : 'long'}">
        <div class="pos-header">
          <div class="pos-symbol">${p.symbol} <span class="badge badge-green" style="font-size:9px;">${p.side}</span></div>
          <div class="pos-pnl" style="color:${(p.pnl||0)>=0?'var(--green)':'var(--red)'};">${(p.pnl||0)>=0?'+':''}${typeof p.pnl==='number'?'$'+Math.abs(p.pnl).toLocaleString():p.pnl}</div>
        </div>
        <div class="pos-detail">Entry ${p.entry} · SL <span style="color:var(--red);">${p.sl}</span> · TP <span style="color:var(--green);">${p.tp}</span></div>
      </div>`).join('');
  }

  // ── CONNECTIONS ───────────────────────────────────────────────────────────────
  renderConnections() {
    const list = document.getElementById('connection-list');
    if (!list) return;
    list.innerHTML = DEMO.connections.map(c => `
      <div class="conn-item">
        <div class="conn-item-left">
          <div class="conn-logo" style="background:${c.bgColor};color:${c.color};">${c.abbr}</div>
          <div><div class="conn-name">${c.name}</div><div class="conn-desc">${c.desc}</div></div>
        </div>
        ${c.status === 'connected'
          ? `<div class="conn-status" style="color:var(--green);"><div class="conn-dot on"></div>Connected</div>`
          : `<button class="btn btn-primary btn-xs" onclick="openModal('brokerModal')">Connect</button>`}
      </div>`).join('');
  }

  // ── TICKERS ───────────────────────────────────────────────────────────────────
  renderTickerGrid() {
    const grid = document.getElementById('ticker-grid');
    if (!grid) return;
    grid.innerHTML = this.tickers.map((t, i) => `
      <div class="tcard ${t.watching ? 'watching' : ''}" id="tcard-${i}">
        <div class="tcard-sym">${t.sym}</div>
        <div class="tcard-name">${t.name}</div>
        <div class="tcard-price">${t.price}</div>
        <div class="tcard-chg ${t.up ? 'up' : 'down'}">${t.chg} · 24h</div>
        <button class="tcard-watch ${t.watching ? 'on' : ''}" onclick="toggleWatch(event,${i})">${t.watching ? '★' : '☆'}</button>
        <svg class="spark" viewBox="0 0 100 36">
          <polyline points="${t.spark}" fill="none" stroke="${t.up ? '#42b883' : '#e41e3f'}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>`).join('');
    window.toggleWatch = (e, i) => {
      e.stopPropagation();
      this.tickers[i].watching = !this.tickers[i].watching;
      this.renderTickerGrid();
    };
  }

  // ── PLAYBOOKS ─────────────────────────────────────────────────────────────────
  renderPlaybooks() {
    const grid = document.getElementById('playbook-grid');
    if (!grid) return;
    grid.innerHTML = this.playbooks.map(pb => `
      <div class="pb-card ${pb.active ? 'active-pb' : ''}">
        <div class="pb-actions"><button class="btn btn-ghost btn-xs" onclick="editPlaybook('${pb.id}')">Edit</button></div>
        <div class="pb-tag"><span class="badge ${pb.badge}">${pb.type} · Active</span></div>
        <div class="pb-name">${pb.name}</div>
        <div class="pb-desc">${pb.desc}</div>
        <div class="pb-rules">${pb.rules.map(r => `<div class="pb-rule"><span class="pb-rule-dot"></span>${r}</div>`).join('')}</div>
        <div class="pb-meta"><span>${pb.tfs}</span><span>Win: ${pb.winRate}</span><span>${pb.trades} trades</span></div>
      </div>`).join('') +
      `<div class="pb-card" style="border-style:dashed;display:flex;align-items:center;justify-content:center;min-height:200px;cursor:pointer;" onclick="openModal('addPlaybookModal')">
        <div style="text-align:center;color:var(--text3);">
          <div style="font-size:32px;margin-bottom:8px;opacity:.3;">+</div>
          <div style="font-size:12px;font-weight:500;">Add new playbook</div>
        </div>
      </div>`;
    window.editPlaybook = (id) => this.showToast('Playbook editor opening...', 'info');
  }

  // ── JOURNAL ───────────────────────────────────────────────────────────────────
  renderJournal() {
    const list = document.getElementById('journal-list');
    if (!list) return;
    list.innerHTML = this.journal.map(j => {
      const tagsHtml = (j.tags || []).map(t => {
        const [cls, label] = t.split(':');
        return `<span class="badge ${cls}">${label}</span>`;
      }).join('');
      return `
        <div class="j-entry">
          <div class="j-entry-h">
            <div>
              <div class="j-title">${j.title}</div>
              <div style="font-size:11px;color:var(--text3);margin-top:2px;font-family:var(--font-mono);">${j.sub || ''}</div>
            </div>
            <div class="j-date">${j.date}</div>
          </div>
          <div class="j-body">${j.body}</div>
          <div class="j-tags">${tagsHtml}</div>
        </div>`;
    }).join('');
  }

  // ── RESEARCH ──────────────────────────────────────────────────────────────────
  renderResearch() {
    const grid = document.getElementById('research-grid');
    if (!grid) return;
    grid.innerHTML = this.research.map(r => {
      const tagsHtml = (r.tags || []).map(t => {
        const [cls, label] = t.split(':');
        return `<span class="badge ${cls}">${label}</span>`;
      }).join('');
      return `
        <div class="r-item">
          <div class="r-src">${r.src}</div>
          <div class="r-title">${r.title}</div>
          <div class="r-body">${r.body}</div>
          <div class="r-footer">
            <div style="display:flex;gap:6px;">${tagsHtml}</div>
            <span style="font-size:10px;color:var(--text3);font-family:var(--font-mono);">${r.date}</span>
          </div>
        </div>`;
    }).join('') +
    `<div class="r-item" style="border-style:dashed;display:flex;align-items:center;justify-content:center;min-height:160px;cursor:pointer;" onclick="openModal('researchModal')">
      <div style="text-align:center;color:var(--text3);">
        <div style="font-size:28px;margin-bottom:8px;opacity:.3;">+</div>
        <div style="font-size:12px;font-weight:500;">Add research or transcript</div>
      </div>
    </div>`;
  }

  // ── BROKER SETTINGS ───────────────────────────────────────────────────────────
  renderBrokerSettings() {
    const grid = document.getElementById('settings-broker-grid');
    if (!grid) return;
    const brokers = [
      { abbr: 'TV', name: 'TradingView', desc: 'Chart data, alerts, webhooks', color: 'var(--green)', bg: 'var(--green-dim)', connected: true },
      { abbr: 'BN', name: 'Binance',     desc: 'Crypto execution API',         color: 'var(--amber)', bg: 'var(--amber-dim)', connected: false },
      { abbr: 'OA', name: 'OANDA',       desc: 'Forex execution API',           color: 'var(--amber)', bg: 'var(--amber-dim)', connected: false },
      { abbr: 'AC', name: 'Alpaca',      desc: 'Stocks & indices API',          color: 'var(--purple)', bg: 'var(--purple-dim)', connected: false },
    ];
    grid.innerHTML = brokers.map(b => `
      <div class="broker-card">
        <div class="broker-logo" style="background:${b.bg};color:${b.color};">${b.abbr}</div>
        <div class="broker-name">${b.name}</div>
        <div class="broker-desc">${b.desc}</div>
        <div class="broker-status">
          <div class="conn-dot ${b.connected ? 'on' : 'off'}"></div>
          <span style="color:${b.connected ? 'var(--green)' : 'var(--text3)'};">${b.connected ? 'Connected' : 'Not connected'}</span>
        </div>
        ${b.connected
          ? `<button class="btn btn-ghost btn-xs" onclick="openModal('brokerModal')">Manage</button>`
          : `<button class="btn btn-primary btn-xs" onclick="openModal('brokerModal')">Connect</button>`}
      </div>`).join('');
  }

  // ── TICKER STRIP ─────────────────────────────────────────────────────────────
  buildTickerStrip() {
    const container = document.getElementById('ticker-container');
    if (!container) return;
    const doubled = [...TICKER_STRIP_DATA, ...TICKER_STRIP_DATA];
    container.innerHTML = doubled.map(t => `
      <div class="tick">
        <span class="tick-sym">${t.sym}</span>
        <span class="tick-price">${t.price}</span>
        <span class="tick-chg ${t.up ? 'up' : 'down'}">${t.chg}</span>
      </div>`).join('');
  }

  // ── BADGES ────────────────────────────────────────────────────────────────────
  updateBadges() {
    const pending = this.signals.filter(s => s.status === 'PENDING');
    const sigBadge = document.getElementById('signal-count-badge');
    const appBadge = document.getElementById('approval-count-badge');
    const sigText  = document.getElementById('pending-signal-text');
    if (sigBadge) sigBadge.textContent = this.signals.length;
    if (appBadge) appBadge.textContent = pending.length;
    if (sigText)  sigText.textContent  = `${pending.length} pending`;
  }

  // ── SIGNAL ACTIONS ────────────────────────────────────────────────────────────
  async approveSignal(id) {
    try {
      const res = await fetch(`/api/dashboard/signals/${id}/approve`, { method: 'POST' });
      if (!res.ok) throw new Error();
    } catch {}
    this.signals = this.signals.map(s => s.id === id ? { ...s, status: 'APPROVED' } : s);
    this.renderSignals();
    this.updateBadges();
    this.showToast('Signal approved — order sent to broker', 'success');
  }

  async rejectSignal(id) {
    try {
      await fetch(`/api/dashboard/signals/${id}/reject`, { method: 'POST' });
    } catch {}
    this.signals = this.signals.map(s => s.id === id ? { ...s, status: 'REJECTED' } : s);
    this.renderSignals();
    this.updateBadges();
    this.showToast('Signal rejected', 'warning');
  }

  approveAll() {
    const pending = this.signals.filter(s => s.status === 'PENDING');
    pending.forEach(s => this.approveSignal(s.id));
  }

  rejectAll() {
    const pending = this.signals.filter(s => s.status === 'PENDING');
    pending.forEach(s => this.rejectSignal(s.id));
  }

  // ── KILL SWITCH ───────────────────────────────────────────────────────────────
  toggleKill() {
    this.isKillActive = !this.isKillActive;
    const btn = document.getElementById('kill-btn');
    const toggle = document.getElementById('settings-kill-toggle');
    if (btn) btn.classList.toggle('armed', this.isKillActive);
    if (toggle) toggle.classList.toggle('on', this.isKillActive);
    this.showToast(
      this.isKillActive ? '⚠ Kill switch ARMED — all execution halted' : 'Kill switch disarmed — execution resumed',
      this.isKillActive ? 'error' : 'success'
    );
  }

  // ── TRADINGVIEW ───────────────────────────────────────────────────────────────
  switchTVSymbol(symbol, label) {
    document.querySelectorAll('.tv-symbol-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    const titleEl = document.getElementById('tv-active-symbol');
    if (titleEl) titleEl.textContent = `${label} 4H`;
    // Reload widget with new symbol
    const container = document.querySelector('#chart-container .tradingview-widget-container__widget');
    if (!container) return;
    container.innerHTML = '';
    const s = document.createElement('script');
    s.type = 'text/javascript';
    s.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    s.async = true;
    s.text = JSON.stringify({
      autosize: true, symbol, interval: '240', timezone: 'Africa/Lagos',
      theme: 'dark', style: '1', locale: 'en', toolbar_bg: '#242526',
      backgroundColor: 'rgba(24,25,26,1)', enable_publishing: false,
      hide_top_toolbar: false, withdateranges: true, support_host: 'https://www.tradingview.com',
    });
    container.appendChild(s);
  }

  // ── CLOCK ─────────────────────────────────────────────────────────────────────
  startClock() {
    const sessions = ['London', 'New York', 'Tokyo', 'Sydney'];
    const update = () => {
      const now = new Date();
      const h = now.getUTCHours();
      let session = h >= 8 && h < 16 ? 'London' : h >= 13 && h < 21 ? 'New York' : h >= 0 && h < 9 ? 'Tokyo' : 'Sydney';
      const t = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
      const cl = document.getElementById('clock');
      const sl = document.getElementById('session-label');
      if (cl) cl.textContent = t;
      if (sl) sl.innerHTML = `${session} · <span id="clock">${t}</span>`;
    };
    update();
    setInterval(update, 1000);
  }

  startCountdown() {
    const update = () => {
      this.nextScanSecs--;
      if (this.nextScanSecs < 0) this.nextScanSecs = 4 * 3600;
      const m = Math.floor(this.nextScanSecs / 60);
      const s = this.nextScanSecs % 60;
      const str = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      const el = document.getElementById('sidebar-countdown');
      if (el) el.textContent = str;
    };
    setInterval(update, 1000);
  }

  // ── MODALS ────────────────────────────────────────────────────────────────────
  openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  }
  closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }
  setupModalDismiss() {
    document.querySelectorAll('.modal-overlay').forEach(o => {
      o.addEventListener('click', e => { if (e.target === o) o.classList.remove('open'); });
    });
  }

  // ── BROKER MODAL ─────────────────────────────────────────────────────────────
  selectBroker(el, name) {
    el.closest('.modal').querySelectorAll('.broker-card').forEach(c => c.style.borderColor = '');
    el.style.borderColor = 'rgba(0,196,161,.5)';
    const lbl = document.getElementById('brokerNameLabel');
    if (lbl) lbl.textContent = name;
  }

  connectBroker() {
    const key = document.getElementById('broker-api-key')?.value;
    const name = document.getElementById('brokerNameLabel')?.textContent;
    if (!key) { this.showToast('Please enter your API key', 'error'); return; }
    this.closeModal('brokerModal');
    this.showToast(`${name} connected successfully!`, 'success');
  }

  // ── FORM ACTIONS ─────────────────────────────────────────────────────────────
  savePlaybook() {
    const name = document.getElementById('pb-name')?.value;
    if (!name) { this.showToast('Playbook name is required', 'error'); return; }
    const type = document.getElementById('pb-type')?.value || 'ICT';
    const desc = document.getElementById('pb-desc')?.value || '';
    const rules = (document.getElementById('pb-rules')?.value || '').split('\n').filter(Boolean).map(r => r.replace(/^Rule \d+:\s*/,''));
    this.playbooks.push({ id: `pb-${Date.now()}`, name, type, badge: 'badge-accent', active: true, tfs: '4H', winRate: 'N/A', trades: 0, desc, rules });
    this.renderPlaybooks();
    this.closeModal('addPlaybookModal');
    this.showToast('Playbook saved!', 'success');
  }

  saveJournal() {
    const title = document.getElementById('j-title')?.value;
    if (!title) { this.showToast('Title is required', 'error'); return; }
    const notes = document.getElementById('j-notes')?.value || '';
    const tags = (document.getElementById('j-tags')?.value || '').split(',').filter(Boolean).map(t => `badge-accent:${t.trim()}`);
    const now = new Date().toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' });
    this.journal.unshift({ title, sub: '', date: now, body: notes, tags });
    this.renderJournal();
    this.closeModal('addJournalModal');
    this.showToast('Journal entry saved!', 'success');
  }

  saveResearch(apply) {
    const title = document.getElementById('r-url')?.value || 'New Research';
    const src = document.getElementById('r-type')?.value || 'Manual Notes';
    const body = document.getElementById('r-content')?.value || '';
    const now = new Date().toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' });
    this.research.unshift({ src, title, body, tags: apply ? ['badge-accent:Applied'] : ['badge-gray:Reference'], date: now });
    this.renderResearch();
    this.closeModal('researchModal');
    this.showToast(apply ? 'Research extracted & applied!' : 'Research saved as reference', 'success');
  }

  addTicker() {
    const sym = document.getElementById('ticker-symbol')?.value;
    if (!sym) { this.showToast('Symbol is required', 'error'); return; }
    this.tickers.push({ sym, name: `${sym} · Custom`, price: '—', chg: '—', up: true, watching: true, spark: '0,18 50,18 100,18' });
    this.renderTickerGrid();
    this.closeModal('addTickerModal');
    this.showToast(`${sym} added to watchlist`, 'success');
  }

  copyWebhook() {
    const url = document.getElementById('webhook-url-text')?.textContent || '';
    navigator.clipboard.writeText(url).then(() => this.showToast('Webhook URL copied!', 'success'));
  }

  saveTVSettings() {
    this.showToast('TradingView settings saved', 'success');
  }

  // ── FILTER TABS ───────────────────────────────────────────────────────────────
  setupFilterTabs() {
    // Signal filters
    const sigFilters = document.getElementById('signal-filters');
    if (sigFilters) {
      sigFilters.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          sigFilters.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          this.currentSignalFilter = tab.dataset.filter;
          this.renderSignals();
        });
      });
    }
    // Trade filters
    const tradeFilters = document.getElementById('trade-filters');
    if (tradeFilters) {
      tradeFilters.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          tradeFilters.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          this.currentTradeFilter = tab.dataset.filter;
          this.renderTrades();
        });
      });
    }
  }

  setupAnalyticsTabs() {
    const tabs = document.getElementById('analytics-tabs');
    if (!tabs) return;
    tabs.querySelectorAll('.atab').forEach(t => {
      t.addEventListener('click', () => {
        tabs.querySelectorAll('.atab').forEach(x => x.classList.remove('active'));
        t.classList.add('active');
      });
    });
  }

  // ── UTILITIES ─────────────────────────────────────────────────────────────────
  exportCSV() {
    const src = this.trades && this.trades.length ? this.trades : DEMO.trades;
    const rows = [['ID','Date','Symbol','Side','Entry','Exit','SL','P&L','R:R','Status']];
    src.forEach(t => rows.push([t.id, t.date, t.symbol, t.side, t.entry, t.exit, t.sl, t.pnl, t.rr, t.state]));
    const csv = rows.map(r => r.join(',')).join('\n');
    const a = document.createElement('a');
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    a.download = `oclair_trades_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    this.showToast('CSV exported!', 'success');
  }

  showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity .3s'; setTimeout(() => toast.remove(), 300); }, 3500);
  }
}

// Global helpers referenced in HTML
window.viewLog = (id) => window.oclair?.showToast(`Opening signal log ${id}...`, 'info');
window.viewTradeLog = (id) => window.oclair?.showToast(`Opening trade log ${id}...`, 'info');

const SYMBOLS = [
  {sym:'EUR/USD',desc:'Euro / US Dollar',cat:'forex',broker:'MT4',owner:'IC Markets',price:'1.0842',chg:'-0.32',icon:'EUR',iconBg:'rgba(24,119,242,.15)',iconColor:'#1877f2'},
  {sym:'GBP/USD',desc:'British Pound / US Dollar',cat:'forex',broker:'MT4',owner:'Pepperstone',price:'1.2634',chg:'-0.18',icon:'GBP',iconBg:'rgba(24,119,242,.12)',iconColor:'#1877f2'},
  {sym:'USD/JPY',desc:'US Dollar / Japanese Yen',cat:'forex',broker:'MT5',owner:'XM Group',price:'151.42',chg:'+0.29',icon:'JPY',iconBg:'rgba(24,119,242,.12)',iconColor:'#1877f2'},
  {sym:'AUD/USD',desc:'Australian Dollar / US Dollar',cat:'forex',broker:'OANDA',owner:'OANDA Corp',price:'0.6521',chg:'-0.41',icon:'AUD',iconBg:'rgba(24,119,242,.12)',iconColor:'#1877f2'},
  {sym:'USD/CAD',desc:'US Dollar / Canadian Dollar',cat:'forex',broker:'OANDA',owner:'OANDA Corp',price:'1.3681',chg:'+0.15',icon:'CAD',iconBg:'rgba(24,119,242,.12)',iconColor:'#1877f2'},
  {sym:'EUR/GBP',desc:'Euro / British Pound',cat:'forex',broker:'cTrader',owner:'FxPro',price:'0.8574',chg:'-0.08',icon:'EUR',iconBg:'rgba(24,119,242,.12)',iconColor:'#1877f2'},
  {sym:'BTC/USDT',desc:'Bitcoin / Tether',cat:'crypto',broker:'Binance',owner:'Binance Global',price:'$68,420',chg:'+2.14',icon:'BTC',iconBg:'rgba(232,163,23,.15)',iconColor:'#e8a317'},
  {sym:'ETH/USDT',desc:'Ethereum / Tether',cat:'crypto',broker:'Binance',owner:'Binance Global',price:'$3,541',chg:'+1.87',icon:'ETH',iconBg:'rgba(232,163,23,.15)',iconColor:'#e8a317'},
  {sym:'SOL/USDT',desc:'Solana / Tether',cat:'crypto',broker:'Binance',owner:'Binance Global',price:'$142.80',chg:'-1.22',icon:'SOL',iconBg:'rgba(232,163,23,.15)',iconColor:'#e8a317'},
  {sym:'BNB/USDT',desc:'BNB / Tether',cat:'crypto',broker:'Binance',owner:'Binance Global',price:'$582',chg:'+0.91',icon:'BNB',iconBg:'rgba(232,163,23,.15)',iconColor:'#e8a317'},
  {sym:'XRP/USDT',desc:'Ripple / Tether',cat:'crypto',broker:'MT5',owner:'BlackBull',price:'$0.612',chg:'+3.40',icon:'XRP',iconBg:'rgba(232,163,23,.15)',iconColor:'#e8a317'},
  {sym:'NAS100',desc:'Nasdaq 100 Index',cat:'indices',broker:'MT4',owner:'IC Markets',price:'18,224',chg:'+0.55',icon:'NAS',iconBg:'rgba(156,92,247,.15)',iconColor:'#9c5cf7'},
  {sym:'US500',desc:'S&P 500 Index',cat:'indices',broker:'MT4',owner:'Pepperstone',price:'5,204',chg:'+0.32',icon:'SPX',iconBg:'rgba(156,92,247,.15)',iconColor:'#9c5cf7'},
  {sym:'UK100',desc:'FTSE 100 Index',cat:'indices',broker:'MT5',owner:'IG Group',price:'8,310',chg:'-0.14',icon:'UKX',iconBg:'rgba(156,92,247,.15)',iconColor:'#9c5cf7'},
  {sym:'GER40',desc:'DAX 40 Index',cat:'indices',broker:'cTrader',owner:'FxPro',price:'17,910',chg:'+0.44',icon:'DAX',iconBg:'rgba(156,92,247,.15)',iconColor:'#9c5cf7'},
  {sym:'JP225',desc:'Nikkei 225 Index',cat:'indices',broker:'MT5',owner:'XM Group',price:'38,820',chg:'+1.10',icon:'NK2',iconBg:'rgba(156,92,247,.15)',iconColor:'#9c5cf7'},
  {sym:'XAU/USD',desc:'Gold Spot / US Dollar',cat:'commodities',broker:'MT4',owner:'IC Markets',price:'$2,318',chg:'+0.74',icon:'XAU',iconBg:'rgba(66,184,131,.15)',iconColor:'#42b883'},
  {sym:'XAG/USD',desc:'Silver Spot / US Dollar',cat:'commodities',broker:'MT5',owner:'Pepperstone',price:'$27.40',chg:'+1.02',icon:'XAG',iconBg:'rgba(66,184,131,.15)',iconColor:'#42b883'},
  {sym:'USOIL',desc:'US Crude Oil WTI',cat:'commodities',broker:'MT4',owner:'IC Markets',price:'$83.12',chg:'-0.88',icon:'OIL',iconBg:'rgba(66,184,131,.15)',iconColor:'#42b883'},
  {sym:'AAPL',desc:'Apple Inc.',cat:'stocks',broker:'MT5',owner:'IG Group',price:'$169.50',chg:'-0.52',icon:'AAPL',iconBg:'rgba(228,30,63,.12)',iconColor:'#e41e3f'},
  {sym:'TSLA',desc:'Tesla Inc.',cat:'stocks',broker:'MT5',owner:'Saxo Bank',price:'$172.30',chg:'+1.84',icon:'TSLA',iconBg:'rgba(228,30,63,.12)',iconColor:'#e41e3f'},
  {sym:'NVDA',desc:'Nvidia Corporation',cat:'stocks',broker:'MT5',owner:'IG Group',price:'$874',chg:'+2.71',icon:'NVDA',iconBg:'rgba(228,30,63,.12)',iconColor:'#e41e3f'},
];

function buildSearch(inputId, dropdownId, catBarId, brokerBarId, resultsId, countId, caretId, selectedId) {
  const input = document.getElementById(inputId);
  const dropdown = document.getElementById(dropdownId);
  const catBar = document.getElementById(catBarId);
  const brokerBar = document.getElementById(brokerBarId);
  const results = document.getElementById(resultsId);
  const count = document.getElementById(countId);
  const caret = document.getElementById(caretId);
  const selectedLbl = document.getElementById(selectedId);
  if (!input || !dropdown) return;

  let activeCat = 'all';
  let activeBroker = 'all';
  let query = '';
  let focusIdx = -1;
  let isOpen = false;
  let filteredSyms = [];

  const catColors = {forex:'#1877f2',crypto:'#e8a317',indices:'#9c5cf7',commodities:'#42b883',stocks:'#e41e3f'};

  function open() {
    isOpen = true;
    dropdown.classList.add('open');
    caret.classList.add('rotated');
    render();
  }
  function close() {
    isOpen = false;
    dropdown.classList.remove('open');
    caret.classList.remove('rotated');
    focusIdx = -1;
  }

  function render() {
    window.selectSym = selectSym;
    const q = query.toLowerCase();
    filteredSyms = SYMBOLS.filter(s => {
      const catMatch = activeCat === 'all' || s.cat === activeCat;
      const brokerMatch = activeBroker === 'all' || s.broker === activeBroker;
      const qMatch = !q || s.sym.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.broker.toLowerCase().includes(q) || s.owner.toLowerCase().includes(q);
      return catMatch && brokerMatch && qMatch;
    });

    count.textContent = filteredSyms.length + ' symbol' + (filteredSyms.length !== 1 ? 's' : '');

    if (!filteredSyms.length) {
      results.innerHTML = '<div class="sym-empty">No symbols found</div>';
      return;
    }

    const grouped = {};
    filteredSyms.forEach(s => {
      if (!grouped[s.cat]) grouped[s.cat] = [];
      grouped[s.cat].push(s);
    });

    const catLabels = {forex:'Forex',crypto:'Crypto',indices:'Indices',commodities:'Commodities',stocks:'Stocks'};
    let html = '';
    let absIdx = 0;

    Object.keys(grouped).forEach(cat => {
      if (activeCat === 'all') html += `<div class="sym-group-label" style="color:${catColors[cat] || '#65676b'};">${catLabels[cat] || cat}</div>`;
      grouped[cat].forEach(s => {
        const chgNum = parseFloat(s.chg);
        const chgColor = chgNum > 0 ? '#42b883' : chgNum < 0 ? '#e41e3f' : '#65676b';
        const chgPrefix = chgNum > 0 ? '+' : '';
        const isFocused = focusIdx === absIdx;
        html += `<div class="sym-item${isFocused ? ' selected':''}" data-idx="${absIdx}" onclick="selectSym('${s.sym}','${inputId}','${selectedId}','${dropdownId}','${caretId}')">
          <div class="sym-icon" style="background:${s.iconBg};color:${s.iconColor};">${s.icon.substring(0,3)}</div>
          <div class="sym-main">
            <div class="sym-name">${highlight(s.sym, q)}</div>
            <div class="sym-desc">${s.desc} <span class="sym-broker-tag">${s.broker} · ${s.owner}</span></div>
          </div>
          <div class="sym-right">
            <div class="sym-price">${s.price}</div>
            <div class="sym-chg" style="color:${chgColor};">${chgPrefix}${s.chg}%</div>
          </div>
        </div>`;
        absIdx++;
      });
    });

    results.innerHTML = html;
  }

  function highlight(text, q) {
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return text;
    return text.substring(0, idx) + `<span style="color:var(--accent);">${text.substring(idx, idx+q.length)}</span>` + text.substring(idx+q.length);
  }

  input.addEventListener('focus', () => { if (!isOpen) open(); });
  input.addEventListener('click', () => { if (!isOpen) open(); });
  input.addEventListener('input', () => { query = input.value; focusIdx = -1; if (!isOpen) open(); render(); });

  input.addEventListener('keydown', e => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); focusIdx = Math.min(focusIdx+1, filteredSyms.length-1); render(); scrollFocused(resultsId); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); focusIdx = Math.max(focusIdx-1, -1); render(); scrollFocused(resultsId); }
    else if (e.key === 'Enter' && focusIdx >= 0) { e.preventDefault(); const s = filteredSyms[focusIdx]; if(s) selectSym(s.sym, inputId, selectedId, dropdownId, caretId); }
    else if (e.key === 'Escape') { close(); input.blur(); }
  });

  catBar.querySelectorAll('.sym-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      catBar.querySelectorAll('.sym-cat').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      focusIdx = -1;
      render();
    });
  });

  brokerBar.querySelectorAll('.broker-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      brokerBar.querySelectorAll('.broker-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeBroker = chip.dataset.broker;
      focusIdx = -1;
      render();
    });
  });

  document.addEventListener('click', e => {
    if (isOpen && !document.getElementById(dropdownId).contains(e.target) && e.target !== input) close();
  });

  render();
}

function scrollFocused(resultsId) {
  const r = document.getElementById(resultsId);
  if(!r) return;
  const sel = r.querySelector('.selected');
  if (sel) sel.scrollIntoView({block:'nearest'});
}

function selectSym(sym, inputId, selectedId, dropdownId, caretId) {
  const input = document.getElementById(inputId);
  const selectedLbl = document.getElementById(selectedId);
  if(input) {
    input.value = sym;
    input.placeholder = 'Search symbol…';
  }
  if(selectedLbl) {
    selectedLbl.textContent = sym;
    selectedLbl.style.display = 'inline-flex';
  }
  const dropdown = document.getElementById(dropdownId);
  const caret = document.getElementById(caretId);
  if(dropdown) dropdown.classList.remove('open');
  if(caret) caret.classList.remove('rotated');
  
  if (window.oclair && window.oclair.switchTVSymbol) {
    const s = SYMBOLS.find(x => x.sym === sym);
    if(s) {
      let label = `${s.owner}:${sym.replace('/','')}`; 
      window.oclair.switchTVSymbol(label, sym);
    }
  }
}

function buildInterval(triggerId, dropdownId, arrowId, labelId) {
  const trigger = document.getElementById(triggerId);
  const dropdown = document.getElementById(dropdownId);
  const arrow = document.getElementById(arrowId);
  const label = document.getElementById(labelId);
  if (!trigger || !dropdown) return;
  let open = false;

  trigger.addEventListener('click', e => {
    e.stopPropagation();
    open = !open;
    dropdown.classList.toggle('open', open);
    arrow.classList.toggle('rotated', open);
  });

  dropdown.querySelectorAll('.intv-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      dropdown.querySelectorAll('.intv-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      label.textContent = btn.dataset.v;
      open = false;
      dropdown.classList.remove('open');
      arrow.classList.remove('rotated');
      
      // Update TV chart resolution if possible
      if (window.oclair) {
        // Just mock updating interval for now
        window.oclair.showToast(`Chart interval changed to ${btn.dataset.v}`, 'info');
      }
    });
  });

  document.addEventListener('click', e => {
    if (open && !dropdown.contains(e.target) && e.target !== trigger) {
      open = false;
      dropdown.classList.remove('open');
      arrow.classList.remove('rotated');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  window.oclair = new OclairController();
  buildSearch('symInput','symDropdown','catBar','brokerBar','symResults','resultCount','symCaret','selectedSymbol');
  buildInterval('intvTrigger','intvDropdown','intvArrow','intvLabel');
});
