// hooks/useApi.ts
import { useState, useCallback, useEffect } from 'react';
import { requestService, ApiResponse } from '@/services/RequestService';

export function useApi<T = any>() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const execute = useCallback(async (
    method: 'get' | 'post' | 'put' | 'patch' | 'delete',
    endpoint: string,
    requestData?: any,
    options?: RequestInit
  ): Promise<ApiResponse<T>> => {
    setLoading(true);
    setError(null);

    try {
      let response: ApiResponse<T>;
      
      switch (method) {
        case 'get':
          response = await requestService.get<T>(endpoint, options);
          break;
        case 'post':
          response = await requestService.post<T>(endpoint, requestData, options);
          break;
        case 'put':
          response = await requestService.put<T>(endpoint, requestData, options);
          break;
        case 'patch':
          response = await requestService.patch<T>(endpoint, requestData, options);
          break;
        case 'delete':
          response = await requestService.delete<T>(endpoint, options);
          break;
        default:
          throw new Error(`Unsupported method: ${method}`);
      }

      if (response.success) {
        setData(response.data);
      } else {
        setError(response.message || 'Request failed');
      }

      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    loading,
    error,
    data,
    execute,
    clear,
    
    // Convenience methods
    get: (endpoint: string, options?: RequestInit) => execute('get', endpoint, undefined, options),
    post: (endpoint: string, data?: any, options?: RequestInit) => execute('post', endpoint, data, options),
    put: (endpoint: string, data?: any, options?: RequestInit) => execute('put', endpoint, data, options),
    patch: (endpoint: string, data?: any, options?: RequestInit) => execute('patch', endpoint, data, options),
    delete: (endpoint: string, options?: RequestInit) => execute('delete', endpoint, undefined, options),
  };
}

// Specialized hook for GET requests
export function useGet<T = any>(endpoint: string, autoFetch = true) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (): Promise<ApiResponse<T>> => {
    setLoading(true);
    setError(null);

    try {
      const response = await requestService.get<T>(endpoint);
      if (response.success) {
        setData(response.data);
      } else {
        setError(response.message || 'Failed to fetch data');
      }
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [fetchData, autoFetch]);

  const refetch = useCallback(() => {
    return fetchData();
  }, [fetchData]);

  const clear = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    data,
    loading,
    error,
    refetch,
    clear,
  };
}

// Specialized hook for POST requests
export function usePost<T = any, R = any>() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const execute = useCallback(async (endpoint: string, requestData?: R): Promise<ApiResponse<T>> => {
    setLoading(true);
    setError(null);

    try {
      const response = await requestService.post<T>(endpoint, requestData);
      if (response.success) {
        setData(response.data);
      } else {
        setError(response.message || 'Request failed');
      }
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    loading,
    error,
    data,
    execute,
    clear,
  };
}

// Specialized hook for PUT requests
export function usePut<T = any, R = any>() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const execute = useCallback(async (endpoint: string, requestData?: R): Promise<ApiResponse<T>> => {
    setLoading(true);
    setError(null);

    try {
      const response = await requestService.put<T>(endpoint, requestData);
      if (response.success) {
        setData(response.data);
      } else {
        setError(response.message || 'Request failed');
      }
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    loading,
    error,
    data,
    execute,
    clear,
  };
}

// Specialized hook for DELETE requests
export function useDelete<T = any>() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const execute = useCallback(async (endpoint: string): Promise<ApiResponse<T>> => {
    setLoading(true);
    setError(null);

    try {
      const response = await requestService.delete<T>(endpoint);
      if (response.success) {
        setData(response.data);
      } else {
        setError(response.message || 'Request failed');
      }
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    loading,
    error,
    data,
    execute,
    clear,
  };
}