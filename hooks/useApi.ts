// hooks/useApi.ts - Enhanced with caching and retry logic
import { useCallback, useRef } from 'react';

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  cache?: 'no-cache' | 'default' | 'force-cache' | 'only-if-cached' | 'reload';
  retry?: number;
  retryDelay?: number;
  timeout?: number;
}

interface ApiResponse<T = any> {
  data: T;
  status: number;
  ok: boolean;
  headers: Headers;
}

export function useApi() {
  const cacheRef = useRef<Map<string, { data: any; timestamp: number }>>(new Map());
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  const fetchApi = useCallback(async <T = any>(
    endpoint: string,
    options: ApiOptions = {}
  ): Promise<ApiResponse<T>> => {
    const {
      method = 'GET',
      headers = {},
      body,
      cache = 'default',
      retry = 3,
      retryDelay = 1000,
      timeout = 30000,
    } = options;

    // Create cache key
    const cacheKey = `${method}:${endpoint}:${JSON.stringify(body || {})}`;
    
    // Check cache for GET requests
    if (method === 'GET' && cache === 'default') {
      const cached = cacheRef.current.get(cacheKey);
      if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        return {
          data: cached.data,
          status: 200,
          ok: true,
          headers: new Headers(),
        };
      }
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    let lastError: Error | null = null;
    
    for (let attempt = 0; attempt < retry; attempt++) {
      try {
        const response = await fetch(`/api${endpoint}`, {
          method,
          headers: {
            'Content-Type': 'application/json',
            ...headers,
          },
          body: body ? JSON.stringify(body) : undefined,
          cache,
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        const data = await response.json().catch(() => null);

        // Cache successful GET responses
        if (method === 'GET' && response.ok && cache === 'default') {
          cacheRef.current.set(cacheKey, {
            data,
            timestamp: Date.now(),
          });
        }

        return {
          data,
          status: response.status,
          ok: response.ok,
          headers: response.headers,
        };
      } catch (error) {
        lastError = error as Error;
        
        // Don't retry on abort
        if (error instanceof DOMException && error.name === 'AbortError') {
          break;
        }

        // Wait before retrying
        if (attempt < retry - 1) {
          await new Promise(resolve => setTimeout(resolve, retryDelay * Math.pow(2, attempt)));
        }
      }
    }

    clearTimeout(timeoutId);
    throw lastError || new Error('API request failed');
  }, []);

  const clearCache = useCallback((pattern?: string) => {
    if (!pattern) {
      cacheRef.current.clear();
    } else {
      for (const key of cacheRef.current.keys()) {
        if (key.includes(pattern)) {
          cacheRef.current.delete(key);
        }
      }
    }
  }, []);

  return {
    fetch: fetchApi,
    clearCache,
  };
}