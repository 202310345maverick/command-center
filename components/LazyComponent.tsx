// components/LazyComponent.tsx
'use client';

import { ComponentType, Suspense, lazy, ReactNode, useState, useEffect } from 'react';

interface LazyComponentProps {
  fallback?: ReactNode;
  placeholder?: ReactNode;
  threshold?: number;
  eager?: boolean;
}

// Higher-order component for lazy loading with intersection observer
export function createLazyComponent<P extends object>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  defaultFallback?: ReactNode,
  options?: {
    placeholder?: ReactNode;
    threshold?: number;
  }
) {
  const LazyComponent = lazy(importFunc);
  
  return function LazyWrapper(props: P & LazyComponentProps) {
    const { fallback, placeholder, threshold, eager, ...restProps } = props;
    const [isVisible, setIsVisible] = useState(eager || false);
    const [ref, setRef] = useState<HTMLDivElement | null>(null);

    useEffect(() => {
      if (eager || !ref) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        {
          threshold: threshold || options?.threshold || 0.1,
        }
      );

      observer.observe(ref);

      return () => observer.disconnect();
    }, [ref, eager, threshold]);

    // If eager loading is enabled or component is visible
    const shouldLoad = eager || isVisible;

    return (
      <div ref={setRef} className="lazy-component-container">
        {placeholder && !shouldLoad && placeholder}
        <Suspense fallback={fallback || defaultFallback || <DefaultFallback />}>
          {shouldLoad && <LazyComponent {...restProps as P} />}
        </Suspense>
      </div>
    );
  };
}

function DefaultFallback() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
    </div>
  );
}

// Pre-configured lazy components for common use cases
export const LazyCharts = createLazyComponent(
  () => import('@/components/Charts/IncidentTrends'),
  <div className="h-96 bg-gray-100 rounded-xl animate-pulse" />,
  { placeholder: <ChartPlaceholder /> }
);

export const LazyMaps = createLazyComponent(
  () => import('@/components/organisms/IncidentMap'),
  <div className="h-[500px] bg-gray-100 rounded-xl animate-pulse" />,
  { placeholder: <MapPlaceholder /> }
);

export const LazyDataTables = createLazyComponent(
  () => import('@/components/organisms/PersonnelTracker'),
  <div className="h-64 bg-gray-100 rounded-xl animate-pulse" />,
  { placeholder: <TablePlaceholder /> }
);

// Placeholder components
function ChartPlaceholder() {
  return (
    <div className="h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Loading analytics...</p>
      </div>
    </div>
  );
}

function MapPlaceholder() {
  return (
    <div className="h-[500px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Loading map data...</p>
      </div>
    </div>
  );
}

function TablePlaceholder() {
  return (
    <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Loading personnel data...</p>
      </div>
    </div>
  );
}

// Hook for lazy loading images
export function useLazyImage(src: string, placeholder?: string) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [ref, setRef] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(ref);

    return () => observer.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!isVisible || isLoaded) return;

    const img = new Image();
    img.src = src;
    img.onload = () => setIsLoaded(true);
    img.onerror = () => {
      console.error(`Failed to load image: ${src}`);
      setIsLoaded(false);
    };
  }, [src, isVisible, isLoaded]);

  return [setRef, isLoaded, placeholder] as const;
}