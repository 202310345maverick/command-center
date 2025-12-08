import { Metadata } from 'next';
import { Suspense } from 'react';
import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import PersonnelTracker from '@/components/organisms/PersonnelTracker';
import { fetchPersonnelData } from '@/lib/data';

// ========== SEO METADATA ==========
export const metadata: Metadata = {
  title: 'Personnel Tracker | Emergency Response System',
  description: 'Track emergency personnel status, availability, location and deployment in real-time',
  keywords: ['personnel', 'staff', 'tracking', 'availability', 'deployment', 'emergency responders'],
  openGraph: {
    title: 'Emergency Personnel Tracker',
    description: 'Real-time tracking of emergency response personnel',
    type: 'website',
  },
};

// ========== DATA FETCHING STRATEGY ==========
export const dynamic = 'force-static';
export const revalidate = 60; // Revalidate every minute

// ========== LOADING COMPONENT ==========
function PersonnelLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            
            {/* Filters Skeleton */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-10 bg-gray-200 rounded-lg w-24"></div>
              ))}
            </div>
            
            {/* Personnel Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-gray-200 rounded-xl h-64"></div>
              ))}
            </div>
            
            {/* Stats Skeleton */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-gray-200 rounded-lg h-20"></div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// ========== MAIN COMPONENT ==========
async function PersonnelContent() {
  // Fetch personnel data
  const personnel = await fetchPersonnelData();
  
  // Calculate stats
  const available = personnel.filter(p => p.status === 'available').length;
  const onMission = personnel.filter(p => p.status === 'on-mission').length;
  const busy = personnel.filter(p => p.status === 'busy').length;
  const total = personnel.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Personnel Tracker</h1>
            <p className="text-gray-600 mt-2">Track emergency personnel status and availability</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Total Personnel</p>
              <p className="text-2xl font-bold text-gray-900">{total}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Available</p>
              <p className="text-2xl font-bold text-green-600">{available}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">On Mission</p>
              <p className="text-2xl font-bold text-orange-600">{onMission}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Busy</p>
              <p className="text-2xl font-bold text-blue-600">{busy}</p>
            </div>
          </div>

          {/* Personnel Tracker Component */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">All Personnel</h2>
                <p className="text-gray-600 text-sm mt-1">
                  Real-time status and contact information
                </p>
              </div>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                  Add Personnel
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium">
                  Export
                </button>
              </div>
            </div>
            
            <PersonnelTracker />
          </div>

          {/* Deployment Summary */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Deployment Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">By Role</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Responders:</span>
                    <span className="font-medium">
                      {personnel.filter(p => p.role === 'responder').length}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Medical:</span>
                    <span className="font-medium">
                      {personnel.filter(p => p.role === 'medical').length}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Operators:</span>
                    <span className="font-medium">
                      {personnel.filter(p => p.role === 'operator').length}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">By Location</h4>
                <div className="space-y-2">
                  {Array.from(new Set(personnel.map(p => p.location))).map(location => (
                    <div key={location} className="flex justify-between text-sm">
                      <span className="text-gray-600">{location}:</span>
                      <span className="font-medium">
                        {personnel.filter(p => p.location === location).length}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Skills Coverage</h4>
                <div className="space-y-2">
                  {Array.from(new Set(personnel.flatMap(p => p.skills || []))).slice(0, 3).map(skill => (
                    <div key={skill} className="flex justify-between text-sm">
                      <span className="text-gray-600">{skill}:</span>
                      <span className="font-medium">
                        {personnel.filter(p => (p.skills || []).includes(skill)).length}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// ========== EXPORT WITH SUSPENSE ==========
export default function PersonnelPage() {
  return (
    <Suspense fallback={<PersonnelLoading />}>
      <PersonnelContent />
    </Suspense>
  );
}