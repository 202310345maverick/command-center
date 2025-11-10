'use client';

import { Activity, Users, AlertTriangle, Clock, CheckCircle } from 'lucide-react';
import { responseMetrics, incidentsData } from '@/lib/data';
import { calculateResponseEfficiency } from '@/lib/utils';

export default function StatusDashboard() {
  const efficiency = calculateResponseEfficiency(incidentsData);
  const activeIncidents = incidentsData.filter(inc => 
    inc.status === 'active' || inc.status === 'dispatched'
  ).length;

  const stats = [
    {
      label: 'System Status',
      value: 'OPERATIONAL',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      icon: CheckCircle
    },
    {
      label: 'Active Incidents',
      value: activeIncidents.toString(),
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      icon: AlertTriangle
    },
    {
      label: 'Avg Response Time',
      value: `${responseMetrics.averageResponseTime}m`,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      icon: Clock
    },
    {
      label: 'Response Efficiency',
      value: `${efficiency.toFixed(1)}%`,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      icon: Activity
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color} mt-1`}>{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.bgColor}`}>
                <Icon className={stat.color} size={24} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}