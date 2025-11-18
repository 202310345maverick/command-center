import React from 'react';
import { Badge } from '../../atoms/Badge';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  status?: 'active' | 'inactive' | 'warning';
  className?: string;
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  children,
  status = 'active',
  className = '',
}) => {
  const statusConfig = {
    active: { variant: 'success' as const, text: 'Live' },
    inactive: { variant: 'default' as const, text: 'Paused' },
    warning: { variant: 'warning' as const, text: 'Needs Attention' },
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-4 border ${className}`}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <Badge variant={statusConfig[status].variant}>
          {statusConfig[status].text}
        </Badge>
      </div>
      <div className="chart-content">
        {children}
      </div>
    </div>
  );
};