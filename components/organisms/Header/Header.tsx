'use client';

import { Bell, Wifi, WifiOff, LogOut, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuthContext } from '@/context/AuthContext';

export default function Header() {
  const [isOnline, setIsOnline] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const { user, logout } = useAuthContext();

  useEffect(() => {
    const interval = setInterval(() => {
      setIsOnline(navigator.onLine);
      setCurrentTime(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout();
      // This will just reload the page with the same user
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white mr-3">
              <Shield size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Command Center</h1>
              <p className="text-gray-600 text-sm">Emergency Operations System</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {isOnline ? (
                <>
                  <Wifi size={16} className="text-green-500" />
                  <span className="text-green-600 text-sm">Online</span>
                </>
              ) : (
                <>
                  <WifiOff size={16} className="text-red-500" />
                  <span className="text-red-600 text-sm">Offline</span>
                </>
              )}
            </div>
            
            <div className="text-right">
              <p className="text-gray-900 font-medium">{currentTime.toLocaleTimeString()}</p>
              <p className="text-gray-600 text-sm">{currentTime.toLocaleDateString()}</p>
            </div>
            
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                3
              </span>
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-gray-800 font-medium">{user?.name || 'System Operator'}</p>
                <p className="text-gray-500 text-sm">{user?.role || 'Administrator'}</p>
              </div>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">
                {(user?.name?.charAt(0) || 'S')}
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}