'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import StatusDashboard from '@/components/organisms/StatusDashboard';
import WeatherWidget from '@/components/molecules/weatherwidget/WeatherWidget';
import { incidentsData, personnelData } from '@/lib/data';
import { formatTime, getStatusColor } from '@/lib/utils';
import { Activity, Users, MapPin, Clock } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const activeIncidents = incidentsData.filter(inc => 
    inc.status === 'active' || inc.status === 'dispatched'
  );
  const availablePersonnel = personnelData.filter(p => p.status === 'available');

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = () => {
      const authStatus = localStorage.getItem('isAuthenticated');
      if (!authStatus) {
        router.push('/login');
      } else {
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Command Center...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Operations Dashboard</h1>
            <p className="text-gray-600 mt-2">Real-time monitoring and incident management</p>
          </div>

          <StatusDashboard />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Active Incidents */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                    <Activity className="text-red-600" size={24} />
                    <span>Active Incidents</span>
                  </h2>
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                    {activeIncidents.length} Active
                  </span>
                </div>

                <div className="space-y-4">
                  {activeIncidents.map((incident) => (
                    <div key={incident.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 capitalize">
                            {incident.type} Incident - {incident.location.zone}
                          </h3>
                          <p className="text-gray-600 text-sm mt-1">{incident.description}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(incident.severity)}`}>
                          {incident.severity.toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <MapPin size={16} />
                          <span>{incident.location.zone}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock size={16} />
                          <span>ETA: {incident.estimatedResponseTime}m</span>
                        </div>
                        <div>
                          <span>Units: {incident.assignedPersonnel.length}</span>
                        </div>
                        <div>
                          <span>Reported: {formatTime(incident.reportedAt)}</span>
                        </div>
                      </div>

                      {incident.casualties && (
                        <div className="mt-3 bg-red-50 border border-red-200 rounded p-2">
                          <p className="text-red-800 text-sm font-medium">
                            ⚠️ {incident.casualties} Casualties Reported
                          </p>
                        </div>
                      )}
                    </div>
                  ))}

                  {activeIncidents.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Activity size={48} className="mx-auto mb-4 text-gray-300" />
                      <p>No active incidents at this time</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              <WeatherWidget />

              {/* Available Personnel */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Users className="text-blue-600" size={20} />
                  <span>Available Personnel</span>
                </h3>
                
                <div className="space-y-3">
                  {availablePersonnel.map((person) => (
                    <div key={person.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{person.name}</p>
                        <p className="text-gray-600 text-sm capitalize">{person.role}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(person.status)}`}>
                        {person.status.replace('-', ' ')}
                      </span>
                    </div>
                  ))}
                  
                  {availablePersonnel.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No available personnel</p>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Total Personnel:</span>
                    <span className="font-medium">{personnelData.length}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>Available:</span>
                    <span className="font-medium text-green-600">{availablePersonnel.length}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button 
                    onClick={() => window.location.href = '/alerts'}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                  >
                    Emergency Broadcast
                  </button>
                  <button 
                    onClick={() => window.location.href = '/operations'}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                  >
                    Dispatch Resources
                  </button>
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    Create Incident Report
                  </button>
                  <button className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    System Status Check
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}