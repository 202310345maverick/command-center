// hooks/useLazyLoad.ts - Enhanced with Intersection Observer
import { useEffect, useRef, useState, useCallback } from 'react';

interface UseLazyLoadOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
  enabled?: boolean;
}

export function useLazyLoad<T extends HTMLElement = HTMLElement>(
  options: UseLazyLoadOptions = {}
) {
  const { enabled = true, ...observerOptions } = options;
  const [isVisible, setIsVisible] = useState(!enabled);
  const [hasLoaded, setHasLoaded] = useState(false);
  const ref = useRef<T>(null);
  
  const handleVisibility = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    if (entry.isIntersecting && !hasLoaded) {
      setIsVisible(true);
      setHasLoaded(true);
    }
  }, [hasLoaded]);

  useEffect(() => {
    if (!enabled || !ref.current || hasLoaded) return;

    const observer = new IntersectionObserver(handleVisibility, {
      root: observerOptions.root || null,
      rootMargin: observerOptions.rootMargin || '100px',
      threshold: observerOptions.threshold || 0.1,
    });
    
    observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, [enabled, observerOptions.root, observerOptions.rootMargin, observerOptions.threshold, handleVisibility, hasLoaded]);

  return [ref, isVisible] as const;
}