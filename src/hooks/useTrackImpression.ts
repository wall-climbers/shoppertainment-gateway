import { useEffect, useRef, useCallback } from 'react';
import { useAnalytics } from '../contexts/AnalyticsContext';

interface UseTrackImpressionOptions {
  elementId: string;
  elementType: string;
  threshold?: number; // 0-1, percentage of element visible to trigger
  trackOnce?: boolean; // Only track first impression
  metadata?: Record<string, unknown>;
}

/**
 * Hook to automatically track impressions when an element becomes visible
 */
export function useTrackImpression({
  elementId,
  elementType,
  threshold = 0.5,
  trackOnce = true,
  metadata,
}: UseTrackImpressionOptions) {
  const { logImpression } = useAnalytics();
  const elementRef = useRef<HTMLElement | null>(null);
  const hasTracked = useRef(false);
  const impressionStart = useRef<number | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Element became visible
            impressionStart.current = Date.now();
            
            if (!hasTracked.current || !trackOnce) {
              logImpression(elementId, elementType, {
                viewportPercentage: Math.round(entry.intersectionRatio * 100),
                metadata,
              });
              hasTracked.current = true;
            }
          } else if (impressionStart.current) {
            // Element left viewport - log duration
            const duration = Date.now() - impressionStart.current;
            if (!trackOnce) {
              logImpression(elementId, elementType, {
                viewportPercentage: 0,
                duration,
                metadata: { ...metadata, isExit: true },
              });
            }
            impressionStart.current = null;
          }
        });
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [elementId, elementType, threshold, trackOnce, metadata, logImpression]);

  const setRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node;
  }, []);

  return { ref: setRef };
}

