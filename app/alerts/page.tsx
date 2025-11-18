'use client';

import { useState } from 'react';
import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import { alertsData } from '@/lib/data';
import { formatTime, formatDate } from '@/lib/utils';
import { Send, Bell, AlertTriangle, Info, Radio } from 'lucide-react';

export default function AlertsPage() {
  const [alertType, setAlertType] = useState('emergency');
  const [alertMessage, setAlertMessage] = useState('');
  const [target, setTarget] = useState('all');
  const [selectedZones, setSelectedZones] = useState<string[]>([]);

  const handleSendAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (alertMessage.trim()) {
      // In a real app, this would send to backend
      alert(`Alert broadcasted: ${alertMessage}`);
      setAlertMessage('');
      setSelectedZones([]);
    }
  };

  const getAlertIcon = (type: string) => {
    const icons = {
      emergency: AlertTriangle,
      warning: Bell,
      info: Info,
      drill: Radio
    };
    const Icon = icons[type as keyof typeof icons] || Info;
    return <Icon size={20} />;
  };

  const getAlertColor = (type: string) => {
    const colors = {
      emergency: 'text-red-600 bg-red-100',
      warning: 'text-orange-600 bg-orange-100',
      info: 'text-blue-600 bg-blue-100',
      drill: 'text-purple-600 bg-purple-100'
    };
    return colors[type as keyof typeof colors] || 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Add the flex container and Sidebar */}
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Alert Management</h1>
            <p className="text-gray-600 mt-2">Broadcast emergency alerts and public notifications</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Send Alert Form */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Send className="text-red-600" size={24} />
                <span>Broadcast New Alert</span>
              </h2>
              
              <form onSubmit={handleSendAlert} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Alert Type</label>
                  <select
                    value={alertType}
                    onChange={(e) => setAlertType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="emergency">🚨 Emergency Alert</option>
                    <option value="warning">⚠️ Public Warning</option>
                    <option value="info">ℹ️ Information</option>
                    <option value="drill">🔄 Drill/Exercise</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Alert Message</label>
                  <textarea
                    value={alertMessage}
                    onChange={(e) => setAlertMessage(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    placeholder="Enter detailed alert information..."
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Broadcast Target</label>
                  <select
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">📢 All Public Channels</option>
                    <option value="personnel">👨‍💼 Response Personnel Only</option>
                    <option value="zones">📍 Specific Zones</option>
                    <option value="operators">🖥️ Command Center Only</option>
                  </select>
                </div>

                {target === 'zones' && (
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Select Zones</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Zone 1', 'Zone 2', 'Zone 3', 'Zone 4', 'Zone 5', 'Central District'].map((zone) => (
                        <label key={zone} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={selectedZones.includes(zone)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedZones([...selectedZones, zone]);
                              } else {
                                setSelectedZones(selectedZones.filter(z => z !== zone));
                              }
                            }}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-gray-700">{zone}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
                
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
                >
                  <Send size={20} />
                  <span>BROADCAST ALERT</span>
                </button>
              </form>
            </div>

            {/* Active Alerts */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Bell className="text-orange-600" size={24} />
                <span>Active Alerts</span>
              </h2>
              
              <div className="space-y-4">
                {alertsData.map((alert) => (
                  <div key={alert.id} className="border-l-4 border-blue-500 bg-blue-50 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center space-x-2">
                        {getAlertIcon(alert.type)}
                        <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAlertColor(alert.type)}`}>
                        {alert.type.toUpperCase()}
                      </span>
                    </div>
                    
                    <p className="text-gray-700 mb-3">{alert.message}</p>
                    
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <div>
                        <span>By: {alert.issuedBy}</span>
                        {alert.zones && (
                          <span className="ml-3">Zones: {alert.zones.join(', ')}</span>
                        )}
                      </div>
                      <div className="text-right">
                        <div>{formatTime(alert.issuedAt)}</div>
                        <div>{formatDate(alert.issuedAt)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Alert Statistics */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Alert Statistics</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-red-600 font-semibold">2</div>
                    <div className="text-gray-600">Emergency Alerts Today</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-green-600 font-semibold">98%</div>
                    <div className="text-gray-600">Delivery Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}