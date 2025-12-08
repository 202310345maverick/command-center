// app/login/page.tsx
'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import { Lock, Shield, AlertCircle, LogIn } from 'lucide-react';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/dashboard';
  const reason = searchParams.get('reason');

  const { login } = useAuthContext();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // In production, replace with actual API call
      // For now, simulate authentication
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (formData.username && formData.password) {
        const result = await login();
        
        if (result.success) {
          // Set auth cookie
          document.cookie = `auth-token=mock-jwt-token-${Date.now()}; path=/; max-age=${formData.rememberMe ? 86400 : 3600}`;
          
          // Set user session in localStorage for remember me
          if (formData.rememberMe) {
            localStorage.setItem('command-center-remember', 'true');
          }
          
          router.push(redirect);
        } else {
          setError(result.message || 'Authentication failed');
        }
      } else {
        setError('Please enter both username and password');
      }
    } catch (err) {
      setError('System error. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEmergencyAccess = () => {
    // Emergency bypass for authorized personnel
    document.cookie = 'auth-token=emergency-token; path=/; max-age=3600';
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-grid" />
      
      <div className="relative w-full max-w-md">
        {/* Emergency Alert Banner */}
        {reason === 'auth_required' && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-800/50 rounded-xl backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <Shield className="text-red-400" size={20} />
              <div>
                <p className="text-red-300 font-medium">Authentication Required</p>
                <p className="text-red-400/80 text-sm mt-1">
                  Access to this resource requires valid credentials
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Login Card */}
        <div className="bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-800 overflow-hidden">
          {/* Header */}
          <div className="p-8 border-b border-gray-800">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Shield className="text-white" size={24} />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-gray-900" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Command Center</h1>
                <p className="text-gray-400 text-sm">Emergency Operations System</p>
              </div>
            </div>
            
            <div className="text-center">
              <h2 className="text-xl font-semibold text-white">Secure Access Portal</h2>
              <p className="text-gray-400 mt-2">Enter your credentials to continue</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-900/20 border border-red-800/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertCircle className="text-red-400" size={18} />
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {/* Username Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    className="w-full bg-gray-800/50 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="operator.id"
                    disabled={loading}
                    autoComplete="username"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full bg-gray-800/50 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="••••••••"
                    disabled={loading}
                    autoComplete="current-password"
                  />
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={formData.rememberMe}
                    onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-700 rounded bg-gray-800"
                    disabled={loading}
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-gray-300">
                    Remember this device
                  </label>
                </div>
                <button
                  type="button"
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                  onClick={() => {/* Add forgot password logic */}}
                >
                  Forgot password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-3 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all duration-200"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    <LogIn size={18} />
                    Access Command Center
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-800" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-gray-900 text-gray-500">OR</span>
                </div>
              </div>

              {/* Emergency Access */}
              <button
                type="button"
                onClick={handleEmergencyAccess}
                className="w-full bg-red-900/30 hover:bg-red-900/50 text-red-300 py-3 px-4 rounded-lg font-medium border border-red-800/50 flex items-center justify-center gap-2 transition-colors"
              >
                <Shield size={18} />
                Emergency System Access
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="px-8 py-6 bg-gray-900/50 border-t border-gray-800">
            <div className="text-center">
              <p className="text-gray-500 text-sm">
                <span className="text-green-400">●</span> System Status: Operational
              </p>
              <p className="text-gray-500 text-xs mt-2">
                For immediate assistance, contact Security Desk: <span className="text-blue-400">x5000</span>
              </p>
              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-600">
                <span>v2.4.1</span>
                <span>•</span>
                <span>Secure Channel</span>
                <span>•</span>
                <span>24/7 Monitoring</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            <span className="text-amber-400">⚠</span> Unauthorized access is strictly prohibited and monitored
          </p>
        </div>
      </div>
    </div>
  );
}