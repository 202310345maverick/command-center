'use client';

import { AlertTriangle, Clock, Users, TrendingUp, TrendingDown } from 'lucide-react';

interface AlertStatsProps {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
  icon: 'alert' | 'priority' | 'incident' | 'response';
}

export default function AlertStats({ title, value, change, trend, icon }: AlertStatsProps) {
  const isPositive = trend === 'up';
  
  const getIcon = () => {
    switch (icon) {
      case 'alert': return <AlertTriangle className="text-orange-600" />;
      case 'priority': return <AlertTriangle className="text-red-600" />;
      case 'incident': return <Users className="text-blue-600" />;
      case 'response': return <Clock className="text-green-600" />;
      default: return <AlertTriangle className="text-gray-600" />;
    }
  };
  
  const getBgColor = () => {
    switch (icon) {
      case 'alert': return 'bg-orange-100';
      case 'priority': return 'bg-red-100';
      case 'incident': return 'bg-blue-100';
      case 'response': return 'bg-green-100';
      default: return 'bg-gray-100';
    }
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-full ${getBgColor()}`}>
          {getIcon()}
        </div>
        <span className={`text-sm font-medium flex items-center ${
          isPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          {isPositive ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
          {change}
        </span>
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-gray-600 text-sm mt-1">{title}</p>
      </div>
    </div>
  );
}