import { Metadata } from 'next';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Login Successful | Emergency Response System',
  description: 'Authentication successful, redirecting to command center',
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = 'force-static';

function SuccessLoading() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="animate-pulse text-center">
        <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
        <div className="h-6 bg-gray-200 rounded w-48 mb-2 mx-auto"></div>
        <div className="h-4 bg-gray-200 rounded w-32 mx-auto"></div>
      </div>
    </div>
  );
}

function SuccessContent() {
  // In a real app, this would verify token and redirect
  redirect('/dashboard');
  
  return null; // This won't render due to redirect
}

export default function LoginSuccessPage() {
  return (
    <Suspense fallback={<SuccessLoading />}>
      <SuccessContent />
    </Suspense>
  );
}
