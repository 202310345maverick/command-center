'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Home, Shield, LogIn } from 'lucide-react';

// Demo account credentials
const DEMO_ACCOUNT = {
  username: 'admin',
  password: 'command123'
};

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (formData.username === DEMO_ACCOUNT.username && formData.password === DEMO_ACCOUNT.password) {
      // Store login state in localStorage (in real app, use proper auth)
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('user', JSON.stringify({
        name: 'Command Center Operator',
        role: 'Senior Operator',
        email: 'operator@commandcenter.gov'
      }));
      
      // Redirect to dashboard
      router.push('/');
    } else {
      setError('Invalid credentials. Use username: "admin" and password: "command123"');
    }
    
    setIsLoading(false);
  };

  // Demo account quick fill
  const fillDemoCredentials = () => {
    setFormData({
      username: DEMO_ACCOUNT.username,
      password: DEMO_ACCOUNT.password
    });
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white">
            <Shield size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Command Center</h1>
          <p className="text-gray-600 mt-2">Secure Operator Access</p>
        </div>

        {/* Demo Account Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-800 text-sm mb-2">Demo Account:</h3>
          <div className="text-blue-700 text-sm space-y-1">
            <p><strong>Username:</strong> admin</p>
            <p><strong>Password:</strong> command123</p>
          </div>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors text-sm"
          >
            Auto-fill Demo Credentials
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Operator ID
            </label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter operator username"
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Security Passcode
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter security passcode"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>AUTHENTICATING...</span>
              </>
            ) : (
              <>
                <LogIn size={20} />
                <span>ACCESS COMMAND CENTER</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/public" className="text-blue-600 hover:text-blue-800 flex items-center justify-center space-x-2 text-sm">
            <Home size={16} />
            <span>Return to Public Information</span>
          </Link>
        </div>

        {/* Security Notice */}
        <div className="mt-6 p-3 bg-gray-100 rounded-lg">
          <p className="text-gray-600 text-xs text-center">
            🔒 This is a demo system. For production use, implement proper authentication and security measures.
          </p>
        </div>
      </div>
    </div>
  );
}