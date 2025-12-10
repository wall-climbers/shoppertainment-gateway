import { useCallback } from 'react';
import { useAnalytics } from '../contexts/AnalyticsContext';

interface UseTrackClickOptions {
  elementId: string;
  elementType: string;
  elementText?: string;
  targetUrl?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Hook to create a click handler that tracks clicks
 */
export function useTrackClick(options: UseTrackClickOptions) {
  const { logClick } = useAnalytics();

  const handleClick = useCallback(
    (event: React.MouseEvent) => {
      logClick(options.elementId, options.elementType, {
        elementText: options.elementText,
        targetUrl: options.targetUrl,
        position: { x: event.clientX, y: event.clientY },
        metadata: options.metadata,
      });
    },
    [logClick, options]
  );

  return { onClick: handleClick };
}

/**
 * Higher-order function to wrap any click handler with tracking
 */
export function useTrackedClick<T extends (...args: unknown[]) => void>(
  originalHandler: T | undefined,
  options: UseTrackClickOptions
): T {
  const { logClick } = useAnalytics();
  const { onClick } = useTrackClick(options);

  return useCallback(
    ((...args: unknown[]) => {
      // Log the click
      if (args[0] && typeof args[0] === 'object' && 'clientX' in args[0]) {
        onClick(args[0] as React.MouseEvent);
      } else {
        // If not a mouse event, still log with basic info
        logClick(options.elementId, options.elementType, {
          elementText: options.elementText,
          targetUrl: options.targetUrl,
          metadata: options.metadata,
        });
      }
      
      // Call original handler if provided
      if (originalHandler) {
        originalHandler(...args);
      }
    }) as T,
    [originalHandler, onClick, options, logClick]
  );
}

