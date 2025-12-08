'use client';

import { Truck, Activity, MapPin } from 'lucide-react';

interface ResourceTrackerProps {
  resources: any[];
}

export default function ResourceTracker({ resources }: ResourceTrackerProps) {
  const available = resources.filter(r => r.status === 'available');
  const inUse = resources.filter(r => r.status === 'in-use');
  
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Resource Tracker</h3>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Available</span>
            <span className="text-sm font-medium text-green-600">{available.length}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500" 
              style={{ width: `${(available.length / resources.length) * 100}%` }}
            />
          </div>
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">In Use</span>
            <span className="text-sm font-medium text-orange-600">{inUse.length}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-orange-500" 
              style={{ width: `${(inUse.length / resources.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
      
      <div className="mt-6 space-y-3">
        {resources.slice(0, 3).map((resource) => (
          <div key={resource.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-full ${
                resource.status === 'available' ? 'bg-green-100' : 'bg-orange-100'
              }`}>
                <Truck size={16} className={
                  resource.status === 'available' ? 'text-green-600' : 'text-orange-600'
                } />
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm">{resource.name}</p>
                <p className="text-gray-600 text-xs flex items-center">
                  <MapPin size={10} className="mr-1" />
                  {resource.location}
                </p>
              </div>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              resource.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
            }`}>
              {resource.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}