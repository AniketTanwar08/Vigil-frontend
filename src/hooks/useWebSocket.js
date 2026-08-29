import { useState, useEffect, useCallback } from 'react';
import { globalVigilSocket } from '../services/websocket';
import { WEBSOCKET_STATES } from '../utils/constants';

export function useWebSocket(onEventReceived = null) {
  const [connectionStatus, setConnectionStatus] = useState(globalVigilSocket.status);
  const [lastMessage, setLastMessage] = useState(null);

  useEffect(() => {
    // Subscribe to status changes
    const unsubscribeStatus = globalVigilSocket.onStatusChange((status) => {
      setConnectionStatus(status);
    });

    // Subscribe to incoming stream events
    const unsubscribeEvents = globalVigilSocket.on('*', (data) => {
      setLastMessage(data);
      if (onEventReceived) {
        onEventReceived(data);
      }
    });

    return () => {
      unsubscribeStatus();
      unsubscribeEvents();
    };
  }, [onEventReceived]);

  const connect = useCallback((token = null) => {
    globalVigilSocket.connect(token);
  }, []);

  const disconnect = useCallback(() => {
    globalVigilSocket.disconnect();
  }, []);

  const sendMessage = useCallback((type, payload) => {
    return globalVigilSocket.send(type, payload);
  }, []);

  return {
    connectionStatus,
    isConnected: connectionStatus === WEBSOCKET_STATES.OPEN,
    isConnecting: connectionStatus === WEBSOCKET_STATES.CONNECTING,
    isDisconnected: connectionStatus === WEBSOCKET_STATES.CLOSED || connectionStatus === WEBSOCKET_STATES.ERROR,
    lastMessage,
    connect,
    disconnect,
    sendMessage,
  };
}
