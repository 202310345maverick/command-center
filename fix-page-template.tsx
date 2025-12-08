import { Metadata } from 'next';
import { Suspense } from 'react';
import LoadingSpinner from '@/components/atoms/loader/LoadingSpinner';

// ========== SEO METADATA ==========
export const metadata: Metadata = {
  title: 'PAGE_TITLE | Emergency Response System',
  description: 'PAGE_DESCRIPTION',
  keywords: ['emergency', 'response', 'PAGE_KEYWORD'],
};

// ========== DATA FETCHING STRATEGY ==========
// Choose ONE of these options:

// Option A: SSR (Server-Side Rendering) - Default
export const dynamic = 'auto';

// Option B: SSG (Static Site Generation)
// export const dynamic = 'force-static';

// Option C: ISR (Incremental Static Regeneration)
// export const dynamic = 'force-static';
// export const revalidate = 3600; // Revalidate every hour

// Option D: Real-time updates (frequent updates)
// export const dynamic = 'force-dynamic';

// ========== PAGE COMPONENT ==========
export default function PageNamePage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      {/* Your existing page content here */}
    </Suspense>
  );
}
