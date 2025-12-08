import { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Public Information | Emergency Response System',
  description: 'Public safety alerts, emergency information, and community resources',
};

export const dynamic = 'force-static';
export const revalidate = 3600; // Hourly

function PublicLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="animate-pulse p-8">
        <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
        <div className="bg-gray-200 rounded-xl h-96"></div>
      </div>
    </div>
  );
}

function PublicContent() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900">Public Information Center</h1>
        <p className="text-gray-600 mt-2">Emergency alerts and safety information for the community</p>
        
        <div className="mt-8 space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Emergency Contacts</h2>
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span className="text-gray-600">Police</span>
                <span className="font-medium">911</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-600">Fire Department</span>
                <span className="font-medium">911</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-600">Ambulance</span>
                <span className="font-medium">911</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Alerts</h2>
            <p className="text-gray-600">No active public alerts at this time.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PublicPage() {
  return (
    <Suspense fallback={<PublicLoading />}>
      <PublicContent />
    </Suspense>
  );
}
