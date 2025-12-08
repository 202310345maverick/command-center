// hooks/useWebSocket.ts
'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface WebSocketOptions {
  onOpen?: (event: Event) => void;
  onClose?: (event: CloseEvent) => void;
  onError?: (event: Event) => void;
  onMessage?: (data: any) => void;
  reconnectInterval?: number;
  reconnectAttempts?: number;
}

export function useWebSocket(url: string, options: WebSocketOptions = {}) {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<string | null>(null);
  const [reconnectCount, setReconnectCount] = useState(0);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<NodeJS.Timeout>();

  const {
    onOpen,
    onClose,
    onError,
    onMessage,
    reconnectInterval = 3000,
    reconnectAttempts = 5,
  } = options;

  const connect = useCallback(() => {
    if (reconnectCount >= reconnectAttempts) {
      console.warn('Max reconnection attempts reached');
      return;
    }

    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = (event) => {
        setIsConnected(true);
        setReconnectCount(0);
        onOpen?.(event);
        console.log('WebSocket connected');
      };

      ws.onclose = (event) => {
        setIsConnected(false);
        onClose?.(event);
        
        // Attempt reconnection
        if (!event.wasClean) {
          setReconnectCount(prev => prev + 1);
          reconnectTimerRef.current = setTimeout(connect, reconnectInterval);
        }
      };

      ws.onerror = (event) => {
        onError?.(event);
        console.error('WebSocket error:', event);
      };

      ws.onmessage = (event) => {
        setLastMessage(event.data);
        if (onMessage) {
          try {
            const data = JSON.parse(event.data);
            onMessage(data);
          } catch (error) {
            console.error('Failed to parse WebSocket message:', error);
          }
        }
      };
    } catch (error) {
      console.error('WebSocket connection failed:', error);
    }
  }, [url, onOpen, onClose, onError, onMessage, reconnectInterval, reconnectAttempts, reconnectCount]);

  const sendMessage = useCallback((data: any) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      const message = typeof data === 'string' ? data : JSON.stringify(data);
      wsRef.current.send(message);
      return true;
    }
    return false;
  }, []);

  const disconnect = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    if (reconnectTimerRef.current) {
      clearTimeout(reconnectTimerRef.current);
    }
  }, []);

  useEffect(() => {
    connect();

    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    isConnected,
    lastMessage,
    sendMessage,
    disconnect,
    reconnectCount,
  };
}