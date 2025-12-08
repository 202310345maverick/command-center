// components/organisms/StatusDashboard.tsx - FIXED WITH TYPES
'use client';

import { Activity, Users, AlertTriangle, Clock, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchIncidentsData, fetchAnalyticsData } from '@/lib/data';
import { calculateResponseEfficiency } from '@/lib/utils';
import { Incident, ResponseMetrics } from '@/types';

export default function StatusDashboard() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [metrics, setMetrics] = useState<ResponseMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [incidentsData, analyticsData] = await Promise.all([
          fetchIncidentsData(),
          fetchAnalyticsData()
        ]);
        setIncidents(incidentsData);
        setMetrics(analyticsData);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  const efficiency = calculateResponseEfficiency(incidents);
  const activeIncidents = incidents.filter(inc => 
    inc.status === 'active' || inc.status === 'dispatched'
  ).length;

  const stats = [
    {
      label: 'System Status',
      value: 'OPERATIONAL',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      icon: CheckCircle,
      description: 'All systems normal'
    },
    {
      label: 'Active Incidents',
      value: activeIncidents.toString(),
      color: activeIncidents > 0 ? 'text-orange-600' : 'text-green-600',
      bgColor: activeIncidents > 0 ? 'bg-orange-100' : 'bg-green-100',
      icon: AlertTriangle,
      description: `${activeIncidents} ongoing`
    },
    {
      label: 'Avg Response Time',
      value: `${metrics?.averageResponseTime || 0}m`,
      color: (metrics?.averageResponseTime || 0) > 10 ? 'text-red-600' : 
             (metrics?.averageResponseTime || 0) > 5 ? 'text-orange-600' : 'text-green-600',
      bgColor: (metrics?.averageResponseTime || 0) > 10 ? 'bg-red-100' : 
               (metrics?.averageResponseTime || 0) > 5 ? 'bg-orange-100' : 'bg-green-100',
      icon: Clock,
      description: 'Target: <5min'
    },
    {
      label: 'Response Efficiency',
      value: `${efficiency.toFixed(1)}%`,
      color: efficiency > 90 ? 'text-green-600' : 
             efficiency > 75 ? 'text-orange-600' : 'text-red-600',
      bgColor: efficiency > 90 ? 'bg-green-100' : 
               efficiency > 75 ? 'bg-orange-100' : 'bg-red-100',
      icon: Activity,
      description: 'Overall performance'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</p>
                <p className="text-gray-500 text-xs">{stat.description}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.bgColor} ml-4`}>
                <Icon className={stat.color} size={24} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}