// app/dashboard/DashboardClient.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import { formatTime, getStatusColor } from '@/lib/utils';
import { Activity, Users, MapPin, Clock, AlertTriangle, RefreshCw, Radio } from 'lucide-react';
import { Incident, Personnel, Alert, WeatherData } from '@/types';
import ProtectedRoute from '@/components/ProtectedRoute';

// Helper functions
const getActiveIncidents = (incidents: Incident[]): Incident[] => {
  return incidents.filter(inc => inc.status === 'active' || inc.status === 'dispatched');
};

const getAvailablePersonnel = (personnel: Personnel[]): Personnel[] => {
  return personnel.filter(p => p.status === 'available');
};

const getHighPriorityAlerts = (alerts: Alert[]): Alert[] => {
  return alerts.filter(alert => alert.priority === 1);
};

// Lazy load heavy components
const StatusDashboard = dynamic(
  () => import('@/components/organisms/StatusDashboard'),
  {
    loading: () => <div className="h-48 bg-gray-100 rounded-xl animate-pulse" />,
  }
);

const WeatherWidget = dynamic(
  () => import('@/components/molecules/weatherwidget/WeatherWidget'),
  {
    loading: () => <div className="h-64 bg-gray-100 rounded-xl animate-pulse" />,
  }
);

const IncidentMap = dynamic(
  () => import('@/components/organisms/IncidentMap'),
  {
    loading: () => <div className="h-[400px] bg-gray-100 rounded-xl animate-pulse" />,
  }
);

interface DashboardClientProps {
  initialData: {
    incidents: Incident[];
    personnel: Personnel[];
    alerts: Alert[];
    weather: WeatherData;
    analytics: any;
    resources: any;
  };
}

export default function DashboardClient({ initialData }: DashboardClientProps) {
  const [data, setData] = useState(() => ({
    ...initialData,
    activeIncidents: getActiveIncidents(initialData.incidents),
    availablePersonnel: getAvailablePersonnel(initialData.personnel),
    highPriorityAlerts: getHighPriorityAlerts(initialData.alerts),
  }));
  
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [showMap, setShowMap] = useState(false);

  const refreshData = useCallback(async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    try {
      const response = await fetch('/api/dashboard/live');
      if (response.ok) {
        const liveData = await response.json();
        setData({
          ...liveData,
          activeIncidents: getActiveIncidents(liveData.incidents),
          availablePersonnel: getAvailablePersonnel(liveData.personnel),
          highPriorityAlerts: getHighPriorityAlerts(liveData.alerts),
        });
        setLastUpdated(new Date());
      }
    } catch (error) {
      console.error('Refresh failed:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, [isRefreshing]);

  // Auto-refresh
  useEffect(() => {
    const interval = setInterval(refreshData, 30000);
    return () => clearInterval(interval);
  }, [refreshData]);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="flex">
          <Sidebar />
          
          <main className="flex-1 p-4 md:p-8">
            {/* Header */}
            <div className="mb-6 md:mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                    Operations Dashboard
                  </h1>
                  <p className="text-gray-600 mt-1 md:mt-2">
                    Real-time monitoring and incident management
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span>Updated: {formatTime(lastUpdated.toISOString())}</span>
                    {isRefreshing && (
                      <span className="flex items-center gap-1">
                        <RefreshCw size={12} className="animate-spin" /> Refreshing...
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={refreshData}
                    disabled={isRefreshing}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
                  >
                    <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
                    Refresh
                  </button>
                  <button
                    onClick={() => setShowMap(!showMap)}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2"
                  >
                    <MapPin size={16} />
                    {showMap ? 'Hide Map' : 'Show Map'}
                  </button>
                </div>
              </div>
            </div>

            {/* Status Dashboard */}
            <div className="mb-8">
              <StatusDashboard />
            </div>

            {/* Map */}
            {showMap && (
              <div className="mb-8">
                <IncidentMap incidents={data.activeIncidents} />
              </div>
            )}

            {/* High Priority Alerts */}
            {data.highPriorityAlerts.length > 0 && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Radio className="text-red-600" size={20} />
                  <h3 className="font-semibold text-red-800">HIGH PRIORITY ALERTS</h3>
                </div>
                <div className="space-y-2">
                  {data.highPriorityAlerts.map(alert => (
                    <div key={alert.id} className="p-3 bg-red-100 rounded-lg">
                      <p className="font-medium text-red-900">{alert.title}</p>
                      <p className="text-red-700 text-sm mt-1">{alert.message}</p>
                      <p className="text-red-600 text-xs mt-2">
                        Issued by {alert.issuedBy} • {formatTime(new Date(alert.issuedAt).toISOString())}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Active Incidents */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                        <Activity className="text-red-600" size={24} />
                        <span>Active Incidents</span>
                      </h2>
                      <div className="flex items-center gap-3">
                        <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                          {data.activeIncidents.length} Active
                        </span>
                        <span className="text-sm text-gray-600">
                          Total: {data.incidents.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="space-y-4">
                      {data.activeIncidents.map((incident) => (
                        <IncidentCard key={incident.id} incident={incident} />
                      ))}

                      {data.activeIncidents.length === 0 && (
                        <div className="text-center py-12">
                          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                            <Activity className="text-green-600" size={32} />
                          </div>
                          <p className="text-lg font-medium text-gray-900">All Clear</p>
                          <p className="text-gray-600 mt-1">No active incidents</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <WeatherWidget weather={data.weather} />

                {/* Available Personnel */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Users className="text-blue-600" size={20} />
                      <span>Available Personnel</span>
                    </h3>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {data.availablePersonnel.length} Available
                    </span>
                  </div>
                  
                  <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                    {data.availablePersonnel.map((person) => (
                      <PersonnelCard key={person.id} person={person} />
                    ))}
                    
                    {data.availablePersonnel.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <Users size={32} className="mx-auto mb-3 text-gray-300" />
                        <p>No personnel available</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-900">{data.personnel.length}</p>
                        <p className="text-sm text-gray-600">Total</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">
                          {data.availablePersonnel.length}
                        </p>
                        <p className="text-sm text-gray-600">Available</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}

// Sub-components
function IncidentCard({ incident }: { incident: Incident }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-red-300 transition-colors">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <div className="flex items-start gap-2">
            <div className={`w-3 h-3 rounded-full mt-1 ${
              incident.severity === 'high' ? 'bg-red-500' :
              incident.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
            }`} />
            <div>
              <h3 className="font-semibold text-gray-900 capitalize">
                {incident.type} Incident - {incident.location.zone}
              </h3>
              <p className="text-gray-600 text-sm mt-1">{incident.description}</p>
            </div>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          incident.severity === 'high' ? 'bg-red-100 text-red-800' :
          incident.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {incident.severity.toUpperCase()}
        </span>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <MapPin size={14} />
          <span className="truncate">{incident.location.address}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock size={14} />
          <span>ETA: {incident.estimatedResponseTime}m</span>
        </div>
        <div>
          <span>Units: {incident.assignedPersonnel?.length || 0}</span>
        </div>
        <div>
          <span>Reported: {formatTime(new Date(incident.reportedAt).toISOString())}</span>
        </div>
      </div>

    {incident.casualties && incident.casualties > 0 && (
        <div className="mt-3 bg-red-50 border border-red-200 rounded p-3">
          <p className="text-red-800 text-sm font-medium flex items-center gap-2">
            <AlertTriangle size={14} />
            {incident.casualties} Casualty{incident.casualties !== 1 ? 'ies' : ''}
          </p>
        </div>
      )}
    </div>
  );
}

function PersonnelCard({ person }: { person: Personnel }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
      <div className="min-w-0">
        <p className="font-medium text-gray-900 truncate">{person.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-gray-600 text-sm capitalize">{person.role}</span>
          <span className="text-xs text-gray-500">•</span>
          <span className="text-gray-500 text-sm truncate">{person.location}</span>
        </div>
      </div>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        person.status === 'available' ? 'bg-green-100 text-green-800' :
        person.status === 'on-mission' ? 'bg-blue-100 text-blue-800' :
        person.status === 'busy' ? 'bg-yellow-100 text-yellow-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {person.status.replace('-', ' ')}
      </span>
    </div>
  );
}