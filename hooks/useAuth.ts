'use client';

import { useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  department?: string;
  permissions?: string[];
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      // Create a mock user (no authentication required)
      const mockUser: User = {
        id: '1',
        name: 'System Administrator',
        role: 'admin',
        email: 'admin@commandcenter.local',
        department: 'Operations',
        permissions: ['all']
      };
      
      setUser(mockUser);
      setIsLoading(false);
    }, 500); // Small delay for better UX

    return () => clearTimeout(timer);
  }, []);

  const login = async (): Promise<{ success: boolean; message?: string }> => {
    // Auto-login with mock user
    const mockUser: User = {
      id: '1',
      name: 'System Administrator',
      role: 'admin',
      email: 'admin@commandcenter.local',
      department: 'Operations',
      permissions: ['all']
    };
    
    setUser(mockUser);
    return { success: true };
  };

  const logout = () => {
    // Reset to mock user (never truly logged out in this setup)
    const mockUser: User = {
      id: '1',
      name: 'System Administrator',
      role: 'admin',
      email: 'admin@commandcenter.local',
      department: 'Operations',
      permissions: ['all']
    };
    
    setUser(mockUser);
    // Optional: Reload the page to reset state
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  const changePassword = async (): Promise<{ success: boolean; message?: string }> => {
    return { success: true, message: 'Password change simulated' };
  };

  const refreshToken = async (): Promise<boolean> => {
    return true;
  };

  return {
    user,
    login,
    logout,
    changePassword,
    refreshToken,
    isAuthenticated: !!user,
    isLoading,
    error: null,
    clearError: () => {},
  };
}