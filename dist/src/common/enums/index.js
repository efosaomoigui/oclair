"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrokerConnectionStatus = exports.SessionMode = exports.ExecutionType = exports.ExecutionMode = exports.TradeLifecycleState = void 0;
var TradeLifecycleState;
(function (TradeLifecycleState) {
    TradeLifecycleState["WATCHING"] = "WATCHING";
    TradeLifecycleState["SETUP_IDENTIFIED"] = "SETUP_IDENTIFIED";
    TradeLifecycleState["ZONE_MARKED"] = "ZONE_MARKED";
    TradeLifecycleState["WAITING_FOR_RETRACEMENT"] = "WAITING_FOR_RETRACEMENT";
    TradeLifecycleState["REVALIDATION_PENDING"] = "REVALIDATION_PENDING";
    TradeLifecycleState["READY_TO_EXECUTE"] = "READY_TO_EXECUTE";
    TradeLifecycleState["EXECUTED"] = "EXECUTED";
    TradeLifecycleState["MANAGING"] = "MANAGING";
    TradeLifecycleState["CLOSED"] = "CLOSED";
    TradeLifecycleState["INVALIDATED"] = "INVALIDATED";
    TradeLifecycleState["REVIEWED"] = "REVIEWED";
})(TradeLifecycleState || (exports.TradeLifecycleState = TradeLifecycleState = {}));
var ExecutionMode;
(function (ExecutionMode) {
    ExecutionMode["ADVISORY"] = "ADVISORY";
    ExecutionMode["ASSISTED"] = "ASSISTED";
    ExecutionMode["AUTONOMOUS"] = "AUTONOMOUS";
})(ExecutionMode || (exports.ExecutionMode = ExecutionMode = {}));
var ExecutionType;
(function (ExecutionType) {
    ExecutionType["MARKET_BUY"] = "MARKET_BUY";
    ExecutionType["MARKET_SELL"] = "MARKET_SELL";
    ExecutionType["BUY_LIMIT"] = "BUY_LIMIT";
    ExecutionType["SELL_LIMIT"] = "SELL_LIMIT";
    ExecutionType["WAIT"] = "WAIT";
    ExecutionType["CANCEL"] = "CANCEL";
    ExecutionType["INVALIDATE"] = "INVALIDATE";
})(ExecutionType || (exports.ExecutionType = ExecutionType = {}));
var SessionMode;
(function (SessionMode) {
    SessionMode["PASSIVE_MONITORING"] = "PASSIVE_MONITORING";
    SessionMode["ACTIVE_SESSION"] = "ACTIVE_SESSION";
    SessionMode["HIGH_ALERT"] = "HIGH_ALERT";
})(SessionMode || (exports.SessionMode = SessionMode = {}));
var BrokerConnectionStatus;
(function (BrokerConnectionStatus) {
    BrokerConnectionStatus["NOT_CONNECTED"] = "NOT_CONNECTED";
    BrokerConnectionStatus["VALIDATING"] = "VALIDATING";
    BrokerConnectionStatus["CONNECTED"] = "CONNECTED";
    BrokerConnectionStatus["SYNC_FAILED"] = "SYNC_FAILED";
    BrokerConnectionStatus["TOKEN_EXPIRED"] = "TOKEN_EXPIRED";
    BrokerConnectionStatus["PERMISSION_ISSUE"] = "PERMISSION_ISSUE";
    BrokerConnectionStatus["DISABLED"] = "DISABLED";
})(BrokerConnectionStatus || (exports.BrokerConnectionStatus = BrokerConnectionStatus = {}));
//# sourceMappingURL=index.js.map