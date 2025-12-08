'use client';

import { useState } from 'react';
import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import { formatTime, getStatusColor } from '@/lib/utils';
import { Play, Square, Clock, Users, MapPin } from 'lucide-react';

interface OperationsClientProps {
  incidents: any[];
  resources: any[];
}

export default function OperationsClient({ incidents, resources }: OperationsClientProps) {
  const [activeOperation, setActiveOperation] = useState<string | null>(null);

  const activeIncidents = incidents.filter(inc => 
    inc.status === 'active' || inc.status === 'dispatched'
  );

  const availableResources = resources.filter(res => res.status === 'available');

  const startOperation = (incidentId: string) => {
    setActiveOperation(incidentId);
    console.log(`Starting operation for incident ${incidentId}`);
  };

  const stopOperation = () => {
    setActiveOperation(null);
    console.log('Stopping operation');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Operations Center</h1>
            <p className="text-gray-600 mt-2">Real-time incident management and resource coordination</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Active Operations */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Active Operations</h2>
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                    {activeIncidents.length} Active
                  </span>
                </div>

                <div className="space-y-4">
                  {activeIncidents.map((incident) => (
                    <div key={incident.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 capitalize">
                            {incident.type} Response - {incident.location.zone}
                          </h3>
                          <p className="text-gray-600 text-sm mt-1">{incident.description}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(incident.severity)}`}>
                          {incident.severity.toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <MapPin size={16} />
                          <span>{incident.location.address}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock size={16} />
                          <span>Started: {formatTime(incident.reportedAt)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users size={16} />
                          <span>Teams: {incident.assignedPersonnel.length}</span>
                        </div>
                        <div>
                          <span>ETA: {incident.estimatedResponseTime}m</span>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        {activeOperation === incident.id ? (
                          <button
                            onClick={stopOperation}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
                          >
                            <Square size={16} />
                            <span>Stop Operation</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => startOperation(incident.id)}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
                          >
                            <Play size={16} />
                            <span>Start Operation</span>
                          </button>
                        )}
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}

                  {activeIncidents.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Clock size={48} className="mx-auto mb-4 text-gray-300" />
                      <p>No active operations at this time</p>
                      <p className="text-sm mt-2">Monitor will update when incidents are reported</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Resources Panel */}
            <div className="space-y-6">
              {/* Available Resources */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Resources</h3>
                <div className="space-y-3">
                  {availableResources.map((resource) => (
                    <div key={resource.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{resource.name}</p>
                        <p className="text-gray-600 text-sm capitalize">{resource.type}</p>
                      </div>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        Available
                      </span>
                    </div>
                  ))}
                  
                  {availableResources.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No available resources</p>
                  )}
                </div>
              </div>

              {/* Quick Dispatch */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Dispatch</h3>
                <div className="space-y-3">
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-medium">
                    Dispatch Fire Unit
                  </button>
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium">
                    Dispatch Medical Team
                  </button>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium">
                    Dispatch Security
                  </button>
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-medium">
                    Request Backup
                  </button>
                </div>
              </div>

              {/* Operation Status */}
              {activeOperation && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Operation Active</h4>
                  <p className="text-green-700 text-sm">
                    Managing {incidents.find(inc => inc.id === activeOperation)?.type} incident
                  </p>
                  <div className="mt-2 text-xs text-green-600">
                    <div>Start Time: {formatTime(new Date())}</div>
                    <div>Teams Deployed: {
                      incidents.find(inc => inc.id === activeOperation)?.assignedPersonnel.length
                    }</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}