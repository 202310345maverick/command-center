import { Metadata } from 'next';
import { Suspense } from 'react';
import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import { fetchIncidentsData, fetchResourcesData } from '@/lib/data';

// ========== SEO METADATA ==========
export const metadata: Metadata = {
  title: 'Live Incident Map | Emergency Response System',
  description: 'Interactive real-time map showing incident locations, emergency zones, and resource deployment',
  keywords: ['map', 'incident map', 'geospatial', 'location tracking', 'emergency zones', 'real-time'],
  openGraph: {
    title: 'Emergency Incident Map',
    description: 'Interactive map showing real-time emergency incidents and response activities',
    type: 'website',
  },
};

// ========== DATA FETCHING STRATEGY ==========
// Maps need fresh data but can be cached briefly
export const dynamic = 'force-dynamic';
export const revalidate = 30; // Revalidate every 30 seconds

// ========== LOADING COMPONENT ==========
function MapsLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="bg-gray-200 rounded-xl h-[500px] mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-gray-200 rounded-xl h-64"></div>
              <div className="bg-gray-200 rounded-xl h-64"></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// ========== MAIN CONTENT COMPONENT ==========
import MapsClient from './MapsClient';

async function MapsContent() {
  // Fetch data on server
  const [incidents, resources] = await Promise.all([
    fetchIncidentsData(),
    fetchResourcesData(),
  ]);

  return <MapsClient incidents={incidents} resources={resources} />;
}

// ========== EXPORT WITH SUSPENSE ==========
export default function MapsPage() {
  return (
    <Suspense fallback={<MapsLoading />}>
      <MapsContent />
    </Suspense>
  );
}