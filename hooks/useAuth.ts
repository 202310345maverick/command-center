// hooks/useAuth.ts
'use client';

import { useState, useEffect } from 'react';
import { AUTH_ENDPOINTS } from '@/constants/api';
import { requestService } from '@/services/RequestService';
import { AuthUtils } from '@/utils/AuthUtils';

interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  department?: string;
  permissions?: string[];
}

interface LoginCredentials {
  username: string;
  password: string;
}

interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = AuthUtils.getAuthToken();
      const userData = AuthUtils.getUserData();
      
      if (token && userData) {
        // Verify session with backend
        const response = await requestService.get(AUTH_ENDPOINTS.VERIFY_SESSION);

        if (response.success) {
          setUser(userData);
        } else {
          // Token is invalid, clear auth data
          AuthUtils.clearAuthData();
        }
      }
    } catch (err) {
      console.error('Auth verification failed:', err);
      AuthUtils.clearAuthData();
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginCredentials): Promise<{ success: boolean; message?: string }> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await requestService.post<AuthResponse>(AUTH_ENDPOINTS.LOGIN, credentials);

      if (response.success) {
        const { user, token, refreshToken } = response.data;
        
        // Store auth data using AuthUtils
        AuthUtils.setAuthToken(token);
        AuthUtils.setUserData(user);
        if (refreshToken) {
          AuthUtils.setRefreshToken(refreshToken);
        }
        
        setUser(user);
        return { success: true };
      } else {
        const message = response.message || 'Login failed';
        setError(message);
        return { success: false, message };
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Network error occurred';
      setError(message);
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await requestService.post(AUTH_ENDPOINTS.LOGOUT);
    } catch (err) {
      console.error('Logout API call failed:', err);
    } finally {
      AuthUtils.clearAuthData();
      setUser(null);
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await requestService.post(AUTH_ENDPOINTS.CHANGE_PASSWORD, {
        currentPassword,
        newPassword,
      });

      if (response.success) {
        return { success: true };
      } else {
        return { success: false, message: response.message || 'Password change failed' };
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Network error occurred';
      return { success: false, message };
    }
  };

  const refreshToken = async (): Promise<boolean> => {
    try {
      const refreshToken = AuthUtils.getRefreshToken();
      
      if (!refreshToken) {
        return false;
      }

      const response = await requestService.post<{ token: string }>(AUTH_ENDPOINTS.REFRESH_TOKEN, {
        refreshToken,
      });

      if (response.success) {
        AuthUtils.setAuthToken(response.data.token);
        return true;
      }
    } catch (err) {
      console.error('Token refresh failed:', err);
    }
    
    return false;
  };

  return {
    user,
    login,
    logout,
    changePassword,
    refreshToken,
    isAuthenticated: !!user,
    isLoading,
    error,
    clearError: () => setError(null),
  };
}