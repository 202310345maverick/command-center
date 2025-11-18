import React from 'react';
import { Badge } from '../../atoms/Badge';
import { Icon } from '../../atoms/icon';

interface PersonnelCardProps {
  name: string;
  role: string;
  status: 'available' | 'busy' | 'offline';
  location?: string;
  lastActive?: string;
}

export const PersonnelCard: React.FC<PersonnelCardProps> = ({
  name,
  role,
  status,
  location,
  lastActive,
}) => {
  const statusConfig = {
    available: { variant: 'success' as const, text: 'Available' },
    busy: { variant: 'warning' as const, text: 'Busy' },
    offline: { variant: 'default' as const, text: 'Offline' },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
          <Icon name="user" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900">{name}</h4>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
        <Badge variant={statusConfig[status].variant}>
          {statusConfig[status].text}
        </Badge>
      </div>
      
      <div className="space-y-1 text-sm text-gray-600">
        {location && (
          <div className="flex items-center gap-2">
            <Icon name="map" size="sm" />
            <span>{location}</span>
          </div>
        )}
        {lastActive && (
          <div className="flex items-center gap-2">
            <Icon name="operations" size="sm" />
            <span>Active: {lastActive}</span>
          </div>
        )}
      </div>
    </div>
  );
};