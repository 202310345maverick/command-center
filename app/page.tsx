import { Metadata } from 'next';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Emergency Response Command Center',
  description: 'Centralized emergency management system',
};

export const dynamic = 'force-static';

function HomepageLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="animate-pulse p-8">
        <div className="h-12 bg-gray-200 rounded w-1/2 mb-6 mx-auto"></div>
      </div>
    </div>
  );
}

function HomepageContent() {
  // This redirects to dashboard via middleware
  redirect('/dashboard');
  
  // This won't render due to redirect
  return null;
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomepageLoading />}>
      <HomepageContent />
    </Suspense>
  );
}
