import React from 'react';
import { Badge } from '../../atoms/Badge';
import { Icon } from '../../atoms/icon';

interface AlertItemProps {
  type: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  time: string;
  location?: string;
  onAcknowledge?: () => void;
}

export const AlertItem: React.FC<AlertItemProps> = ({
  type,
  title,
  description,
  time,
  location,
  onAcknowledge,
}) => {
  const typeConfig = {
    critical: { variant: 'error' as const, icon: 'alert' },
    warning: { variant: 'warning' as const, icon: 'alert' },
    info: { variant: 'info' as const, icon: 'operations' },
  };

  return (
    <div className="border-l-4 border-l-red-500 bg-red-50 p-4 rounded-r-lg mb-2">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Icon name={typeConfig[type].icon} />
            <Badge variant={typeConfig[type].variant}>
              {type.toUpperCase()}
            </Badge>
            <span className="text-sm text-gray-600">{time}</span>
          </div>
          <h4 className="font-semibold text-gray-900">{title}</h4>
          <p className="text-gray-700 text-sm mt-1">{description}</p>
          {location && (
            <p className="text-gray-600 text-xs mt-1">
              Location: {location}
            </p>
          )}
        </div>
        {onAcknowledge && (
          <button
            onClick={onAcknowledge}
            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
          >
            ACKNOWLEDGE
          </button>
        )}
      </div>
    </div>
  );
};