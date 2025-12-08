// context/AuthContext.tsx - Update the login function
'use client';

import { createContext, useContext, ReactNode, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  department?: string;
  permissions?: string[];
}

interface AuthContextType {
  user: User | null;
  login: (credentials?: { username: string; password: string }) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check for existing auth token
    const checkAuth = () => {
      const token = document.cookie.split('; ').find(row => row.startsWith('auth-token='));
      
      if (token) {
        // Token exists - set mock user
        const mockUser: User = {
          id: '1',
          name: 'System Administrator',
          role: 'operator',
          email: 'admin@commandcenter.local',
          department: 'Operations',
          permissions: ['dashboard', 'alerts', 'personnel', 'settings']
        };
        setUser(mockUser);
      }
      
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (credentials?: { username: string; password: string }): Promise<{ success: boolean; message?: string }> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock authentication logic
      if (credentials) {
        const isValid = credentials.username && credentials.password;
        if (!isValid) {
          return { success: false, message: 'Invalid credentials' };
        }
      }
      
      // Set mock user
      const mockUser: User = {
        id: '1',
        name: 'System Operator',
        role: 'operator',
        email: 'operator@commandcenter.local',
        department: 'Operations',
        permissions: ['dashboard', 'alerts', 'personnel']
      };
      
      setUser(mockUser);
      return { success: true };
      
    } catch (err) {
      setError('Authentication failed');
      return { success: false, message: 'Authentication failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    // Clear cookie
    document.cookie = 'auth-token=; path=/; max-age=0';
    // Clear user
    setUser(null);
    // Redirect to login
    window.location.href = '/login';
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isLoading,
    error,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}