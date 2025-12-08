// app/dashboard/page.tsx
import { Metadata } from 'next';
import { Suspense } from 'react';
import DashboardClient from './DashboardClient';
import { fetchDashboardData } from '@/lib/data';
import DashboardLoading from '@/components/atoms/loader/DashboardLoading';

export const metadata: Metadata = {
  title: 'Operations Dashboard | Command Center',
  description: 'Real-time emergency operations monitoring and incident management dashboard',
  keywords: ['emergency dashboard', 'incident management', 'real-time monitoring', 'response coordination'],
  openGraph: {
    title: 'Operations Dashboard - Emergency Command Center',
    description: 'Monitor and manage emergency incidents in real-time',
    type: 'website',
  },
};

// Enable ISR - revalidate every 30 seconds
export const revalidate = 30;

export default async function DashboardPage() {
  try {
    const dashboardData = await fetchDashboardData();
    
    return (
      <Suspense fallback={<DashboardLoading />}>
        <DashboardClient initialData={dashboardData} />
      </Suspense>
    );
  } catch (error) {
    console.error('Failed to load dashboard:', error);
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-4xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Unavailable</h1>
          <p className="text-gray-600">Please try again later or contact support.</p>
        </div>
      </div>
    );
  }
}