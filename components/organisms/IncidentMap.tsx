// IncidentMap.tsx
'use client';

import { useState } from 'react';
import { getStatusColor } from '@/lib/utils';
import { Incident } from '@/types';

interface IncidentMapProps {
  incidents?: Incident[]; // Make it optional
}

export default function IncidentMap({ incidents = [] }: IncidentMapProps) { // Default to empty array
  const [selectedIncident, setSelectedIncident] = useState<string | null>(null);

  const zones = [
    { id: 'zone1', name: 'Zone 1', coordinates: 'translate(100, 100)', incidents: 1 },
    { id: 'zone2', name: 'Zone 2', coordinates: 'translate(200, 150)', incidents: 0 },
    { id: 'zone3', name: 'Zone 3', coordinates: 'translate(150, 200)', incidents: 1 },
    { id: 'zone4', name: 'Zone 4', coordinates: 'translate(250, 100)', incidents: 0 },
    { id: 'central', name: 'Central District', coordinates: 'translate(175, 125)', incidents: 1 },
  ];

  const getIncidentIcon = (type: string) => {
    const icons = {
      fire: '🔥',
      medical: '🏥',
      security: '👮',
      weather: '🌪️',
      hazard: '⚠️',
      infrastructure: '🏗️'
    };
    return icons[type as keyof typeof icons] || '📍';
  };

  // Handle empty incidents
  if (!incidents || incidents.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Live Incident Map</h3>
          <div className="flex space-x-2">
            <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm">
              Show All
            </button>
            <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
              Filter
            </button>
          </div>
        </div>
        <div className="relative bg-blue-50 rounded-lg h-96 border-2 border-gray-200 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <p className="mb-2">No incidents to display</p>
            <p className="text-sm">Monitor will update when incidents are reported</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Live Incident Map</h3>
        <div className="flex space-x-2">
          <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm">
            Show All
          </button>
          <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
            Filter
          </button>
        </div>
      </div>

      {/* Simplified Map Visualization */}
      <div className="relative bg-blue-50 rounded-lg h-96 border-2 border-gray-200">
        {/* Base Map */}
        <svg viewBox="0 0 400 300" className="w-full h-full">
          {/* Zones */}
          {zones.map((zone) => (
            <g key={zone.id} transform={zone.coordinates}>
              <rect
                x="0"
                y="0"
                width="80"
                height="60"
                fill={zone.incidents > 0 ? '#FEF3C7' : '#F3F4F6'}
                stroke="#D1D5DB"
                strokeWidth="2"
                className="cursor-pointer hover:fill-blue-100 transition-colors"
                onClick={() => setSelectedIncident(zone.id)}
              />
              <text
                x="40"
                y="30"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-medium"
                fill={zone.incidents > 0 ? '#92400E' : '#6B7280'}
              >
                {zone.name}
              </text>
              {zone.incidents > 0 && (
                <circle cx="65" cy="15" r="8" fill="#EF4444" />
              )}
            </g>
          ))}

          {/* Incident Markers */}
          {incidents.map((incident, index) => {
            const zone = zones.find(z => z.name === incident.location.zone);
            if (!zone) return null;
            
            return (
              <g
                key={incident.id}
                transform={`${zone.coordinates} translate(${20 + (index % 3) * 20}, ${15 + (index % 2) * 20})`}
                className="cursor-pointer"
                onClick={() => setSelectedIncident(incident.id)}
              >
                <circle
                  r="12"
                  fill={incident.severity === 'high' ? '#EF4444' : 
                        incident.severity === 'medium' ? '#F59E0B' : 
                        '#3B82F6'}
                  stroke="white"
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-xs font-bold"
                  fill="white"
                >
                  {getIncidentIcon(incident.type)}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-3">
          <h4 className="font-semibold text-gray-900 text-sm mb-2">Legend</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>High Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span>Medium Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Low Priority</span>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Incident Details */}
      {selectedIncident && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
          <h4 className="font-semibold text-gray-900 mb-2">Incident Details</h4>
          {incidents.find(inc => inc.id === selectedIncident) ? (
            <div>
              <p className="text-sm text-gray-600">
                {incidents.find(inc => inc.id === selectedIncident)?.description}
              </p>
              <div className="flex space-x-2 mt-2">
                <span className={`px-2 py-1 rounded text-xs ${getStatusColor(
                  incidents.find(inc => inc.id === selectedIncident)?.severity || 'medium'
                )}`}>
                  {incidents.find(inc => inc.id === selectedIncident)?.severity}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-600">Select an incident marker for details</p>
          )}
        </div>
      )}
    </div>
  );
}