/**
 * VIGIL WebSocket Service
 * Handles real-time duplex communication, auto-reconnect, and structured event dispatching.
 */

import { WEBSOCKET_STATES } from '../utils/constants';

const WS_BASE_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws/stream';

export class VigilWebSocketClient {
  constructor(url = WS_BASE_URL) {
    this.url = url;
    this.socket = null;
    this.listeners = new Map();
    this.statusListeners = new Set();
    this.status = WEBSOCKET_STATES.CLOSED;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectInterval = 3000;
    this.reconnectTimer = null;
    this.isExplicitlyClosed = false;
  }

  connect(token = null) {
    if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) {
      return;
    }

    this.isExplicitlyClosed = false;
    this._updateStatus(WEBSOCKET_STATES.CONNECTING);

    try {
      const fullUrl = token ? `${this.url}?token=${encodeURIComponent(token)}` : this.url;
      this.socket = new WebSocket(fullUrl);

      this.socket.onopen = () => {
        this.reconnectAttempts = 0;
        this._updateStatus(WEBSOCKET_STATES.OPEN);
        console.log('[VIGIL WS] Connected to backend stream');
      };

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this._dispatch(data.type, data);
          this._dispatch('*', data);
        } catch (err) {
          console.warn('[VIGIL WS] Received non-JSON message:', event.data);
        }
      };

      this.socket.onerror = (err) => {
        console.warn('[VIGIL WS] WebSocket error:', err);
        this._updateStatus(WEBSOCKET_STATES.ERROR);
      };

      this.socket.onclose = () => {
        this._updateStatus(WEBSOCKET_STATES.CLOSED);
        if (!this.isExplicitlyClosed) {
          this._scheduleReconnect();
        }
      };
    } catch (err) {
      console.warn('[VIGIL WS] Failed to establish socket:', err);
      this._updateStatus(WEBSOCKET_STATES.ERROR);
      this._scheduleReconnect();
    }
  }

  disconnect() {
    this.isExplicitlyClosed = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
    this._updateStatus(WEBSOCKET_STATES.CLOSED);
  }

  send(type, payload = {}) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type, ...payload, timestamp: new Date().toISOString() }));
      return true;
    }
    return false;
  }

  on(eventType, callback) {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, new Set());
    }
    this.listeners.get(eventType).add(callback);
    return () => this.off(eventType, callback);
  }

  off(eventType, callback) {
    if (this.listeners.has(eventType)) {
      this.listeners.get(eventType).delete(callback);
    }
  }

  onStatusChange(callback) {
    this.statusListeners.add(callback);
    callback(this.status);
    return () => this.statusListeners.delete(callback);
  }

  _updateStatus(newStatus) {
    this.status = newStatus;
    this.statusListeners.forEach((listener) => listener(newStatus));
  }

  _scheduleReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.warn('[VIGIL WS] Maximum reconnection attempts reached. Idle until user action.');
      return;
    }

    this.reconnectAttempts++;
    const delay = this.reconnectInterval * Math.min(this.reconnectAttempts, 3);
    console.log(`[VIGIL WS] Attempting reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${delay}ms...`);

    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, delay);
  }

  _dispatch(eventType, data) {
    if (this.listeners.has(eventType)) {
      this.listeners.get(eventType).forEach((cb) => {
        try {
          cb(data);
        } catch (e) {
          console.error('[VIGIL WS] Listener execution error:', e);
        }
      });
    }
  }
}

export const globalVigilSocket = new VigilWebSocketClient();
