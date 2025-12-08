import { Metadata } from 'next';
import { Suspense } from 'react';
import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import ResponseTimeChart from '@/components/Charts/ResponseTimeChart';
import IncidentTrends from '@/components/Charts/IncidentTrends';
import { Activity, TrendingUp, Clock, CheckCircle } from 'lucide-react';

// ========== SEO METADATA ==========
export const metadata: Metadata = {
  title: 'Analytics & Reports | Emergency Response System',
  description: 'Performance metrics, operational insights, incident analytics and comprehensive reports dashboard',
  keywords: ['analytics', 'reports', 'metrics', 'performance', 'incident analysis', 'statistics'],
  openGraph: {
    title: 'Emergency Response Analytics Dashboard',
    description: 'Comprehensive analytics and reporting for emergency operations',
    type: 'website',
  },
};

// ========== DATA FETCHING STRATEGY ==========
export const dynamic = 'force-static';
export const revalidate = 300; // Revalidate every 5 minutes

// ========== LOADING COMPONENT ==========
function AnalyticsLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            
            {/* Metrics Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-gray-200 rounded-xl h-32"></div>
              ))}
            </div>
            
            {/* Charts Skeleton */}
            <div className="space-y-8">
              <div className="bg-gray-200 rounded-xl h-96"></div>
              <div className="bg-gray-200 rounded-xl h-96"></div>
            </div>
            
            {/* Reports Skeleton */}
            <div className="bg-gray-200 rounded-xl h-64 mt-8"></div>
          </div>
        </main>
      </div>
    </div>
  );
}

// ========== MAIN COMPONENT ==========
async function AnalyticsContent() {
  // Mock data - in real app, fetch from API
  const metrics = [
    {
      label: 'Total Incidents',
      value: '47',
      change: '+12%',
      trend: 'up',
      icon: Activity
    },
    {
      label: 'Avg Response Time',
      value: '5.8m',
      change: '-8%',
      trend: 'down',
      icon: Clock
    },
    {
      label: 'Resolution Rate',
      value: '94.5%',
      change: '+2%',
      trend: 'up',
      icon: CheckCircle
    },
    {
      label: 'Efficiency Score',
      value: '88%',
      change: '+5%',
      trend: 'up',
      icon: TrendingUp
    }
  ];

  const reports = [
    {
      title: 'Monthly Performance Review - January 2024',
      date: '2024-01-15',
      type: 'Performance',
      status: 'Completed'
    },
    {
      title: 'Incident Analysis - Commercial District Fire',
      date: '2024-01-14',
      type: 'Incident',
      status: 'In Review'
    },
    {
      title: 'Resource Utilization Report',
      date: '2024-01-13',
      type: 'Resource',
      status: 'Published'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
            <p className="text-gray-600 mt-2">Performance metrics and operational insights</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              const isPositive = metric.trend === 'up';
              
              return (
                <div key={index} className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-full ${
                      isPositive ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <Icon className={isPositive ? 'text-green-600' : 'text-red-600'} size={24} />
                    </div>
                    <span className={`text-sm font-medium ${
                      isPositive ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                    <p className="text-gray-600 text-sm mt-1">{metric.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="space-y-8">
            <ResponseTimeChart />
            <IncidentTrends />
          </div>

          {/* Recent Reports */}
          <div className="bg-white rounded-xl shadow-md p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Reports</h3>
            <div className="space-y-3">
              {reports.map((report, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">{report.title}</h4>
                    <p className="text-gray-600 text-sm">
                      {report.type} • {report.date}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      report.status === 'Published' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {report.status}
                    </span>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      View
                    </button>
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

// ========== EXPORT WITH SUSPENSE ==========
export default function AnalyticsPage() {
  return (
    <Suspense fallback={<AnalyticsLoading />}>
      <AnalyticsContent />
    </Suspense>
  );
}