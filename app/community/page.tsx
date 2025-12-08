import { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Community Portal | Emergency Response System',
  description: 'Community engagement, public information, and safety awareness portal',
};

export const dynamic = 'force-static';
export const revalidate = 86400; // Daily

function CommunityLoading() {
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

function CommunityContent() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-900">Community Portal</h1>
        <p className="text-gray-600 mt-2">Public information and community engagement</p>
      </div>
    </div>
  );
}

export default function CommunityPage() {
  return (
    <Suspense fallback={<CommunityLoading />}>
      <CommunityContent />
    </Suspense>
  );
}
