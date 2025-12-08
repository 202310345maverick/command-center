'use client';

import { useState } from 'react';
import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import dynamic from 'next/dynamic';
import { MapPin } from 'lucide-react';

// Lazy load heavy map component
const LazyIncidentMap = dynamic(
  () => import('@/components/organisms/IncidentMap'),
  {
    loading: () => (
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl h-[500px] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading interactive map...</p>
        </div>
      </div>
    ),
    ssr: false, // Disable SSR for maps (client-side only)
  }
);

// Lazy load resource tracker
const LazyResourceTracker = dynamic(
  () => import('@/components/molecules/ResourceTracker'),
  {
    loading: () => (
      <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center">
        <p className="text-gray-500">Loading resource data...</p>
      </div>
    ),
  }
);

interface MapsClientProps {
  incidents: any[];
  resources: any[];
}

export default function MapsClient({ incidents, resources }: MapsClientProps) {
  const [filter, setFilter] = useState('all');
  
  const activeIncidents = incidents.filter(inc => 
    inc.status === 'active' || inc.status === 'dispatched'
  );

  const filteredIncidents = filter === 'all' 
    ? incidents 
    : incidents.filter(inc => inc.severity === filter || inc.status === filter);

  const availableResources = resources.filter(res => res.status === 'available');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Live Incident Map</h1>
            <p className="text-gray-600 mt-2">Interactive map showing real-time incidents and resource locations</p>
          </div>

          {/* Map Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  filter === 'all' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Incidents
              </button>
              <button 
                onClick={() => setFilter('active')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  filter === 'active' 
                    ? 'bg-red-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Active Only
              </button>
              <button 
                onClick={() => setFilter('high')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  filter === 'high' 
                    ? 'bg-red-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                High Priority
              </button>
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">{activeIncidents.length}</span> active incidents across{' '}
              <span className="font-medium">
                {Array.from(new Set(incidents.map(i => i.location.zone))).length}
              </span> zones
            </div>
          </div>

          {/* Main Map - LAZY LOADED */}
          <div className="mb-6">
            <LazyIncidentMap incidents={filteredIncidents} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Zone Summary */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Zone Status Summary</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from(new Set(incidents.map(i => i.location.zone))).map((zone) => {
                  const zoneIncidents = incidents.filter(i => i.location.zone === zone);
                  const active = zoneIncidents.filter(i => i.status === 'active' || i.status === 'dispatched');
                  
                  return (
                    <div key={zone} className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-2">{zone}</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Total:</span>
                          <span className="font-medium">{zoneIncidents.length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Active:</span>
                          <span className={`font-medium ${
                            active.length > 0 ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {active.length}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Avg Response:</span>
                          <span className="font-medium">
                            {zoneIncidents.length > 0 
                              ? Math.round(
                                  zoneIncidents.reduce((sum, i) => sum + (i.estimatedResponseTime || 0), 0) / 
                                  zoneIncidents.length
                                )
                              : 0
                            }m
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Resource Tracker - LAZY LOADED */}
            <div>
              <LazyResourceTracker resources={resources} />
            </div>
          </div>

          {/* Incident List */}
          <div className="bg-white rounded-xl shadow-md p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Incidents</h3>
            <div className="space-y-3">
              {incidents.slice(0, 5).map((incident) => (
                <div key={incident.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-medium text-gray-900 capitalize">{incident.type}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        incident.severity === 'high' ? 'bg-red-100 text-red-800' :
                        incident.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {incident.severity}
                      </span>
                    </div>
                    <div className="flex items-center text-gray-600 text-sm mt-1">
                      <MapPin size={12} className="mr-1" />
                      {incident.location.address}
                    </div>
                    <p className="text-gray-500 text-xs mt-2">
                      Reported: {new Date(incident.reportedAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-left sm:text-right mt-2 sm:mt-0">
                    <p className="text-sm font-medium">{incident.location.zone}</p>
                    <p className="text-gray-600 text-sm">
                      {incident.assignedPersonnel?.length || 0} teams assigned
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}