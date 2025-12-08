import { Metadata } from 'next';
import { Suspense } from 'react';
import { fetchIncidentsData, fetchResourcesData } from '@/lib/data';
import OperationsClient from './OperationsClient';
import OperationsLoading from './OperationsLoading';

// ========== SEO METADATA ==========
export const metadata: Metadata = {
  title: 'Operations Center | Emergency Response System',
  description: 'Real-time incident management, resource coordination, and emergency operations dashboard',
  keywords: ['operations', 'incident management', 'resource coordination', 'emergency response', 'real-time'],
  openGraph: {
    title: 'Emergency Operations Center',
    description: 'Manage and coordinate emergency response operations in real-time',
    type: 'website',
  },
};

// ========== DATA FETCHING STRATEGY ==========
export const dynamic = 'force-dynamic';
export const revalidate = 15; // Revalidate every 15 seconds

// ========== LOADING COMPONENT ==========
// If OperationsLoading doesn't exist, use this simple one:
function DefaultOperationsLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="animate-pulse p-8">
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-gray-200 rounded-xl h-[600px]"></div>
          <div className="space-y-6">
            <div className="bg-gray-200 rounded-xl h-64"></div>
            <div className="bg-gray-200 rounded-xl h-48"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ========== MAIN SERVER COMPONENT ==========
export default async function OperationsPage() {
  // Fetch data on server
  const [incidents, resources] = await Promise.all([
    fetchIncidentsData(),
    fetchResourcesData(),
  ]);

  return (
    <Suspense fallback={OperationsLoading ? <OperationsLoading /> : <DefaultOperationsLoading />}>
      <OperationsClient incidents={incidents} resources={resources} />
    </Suspense>
  );
}