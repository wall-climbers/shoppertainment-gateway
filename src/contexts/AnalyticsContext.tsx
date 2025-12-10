import { createContext, useContext, useEffect, useRef, ReactNode } from 'react';
import { AnalyticsLogger, getAnalyticsLogger, AnalyticsConfig, AnalyticsEvent, EventType } from '../lib/analytics';

interface AnalyticsContextValue {
  // Core logging methods
  logImpression: (elementId: string, elementType: string, options?: { viewportPercentage?: number; duration?: number; metadata?: Record<string, unknown> }) => void;
  logClick: (elementId: string, elementType: string, options?: { elementText?: string; targetUrl?: string; position?: { x: number; y: number }; metadata?: Record<string, unknown> }) => void;
  logPageView: (options?: { path?: string; referrer?: string; title?: string; metadata?: Record<string, unknown> }) => void;
  logScroll: (scrollDepth: number, maxScrollDepth: number, metadata?: Record<string, unknown>) => void;
  logFormSubmit: (formId: string, success: boolean, options?: { formName?: string; metadata?: Record<string, unknown> }) => void;
  logVideoPlay: (videoId: string, action: 'play' | 'pause' | 'complete' | 'seek', options?: { videoTitle?: string; duration?: number; currentTime?: number; metadata?: Record<string, unknown> }) => void;
  logCustom: (eventName: string, properties?: Record<string, unknown>, metadata?: Record<string, unknown>) => void;
  
  // User management
  setUserId: (userId: string) => void;
  clearUserId: () => void;
  
  // Data retrieval
  getEvents: () => AnalyticsEvent[];
  getEventsByType: (type: EventType) => AnalyticsEvent[];
  getRecentEvents: (count: number) => AnalyticsEvent[];
  getEventCounts: () => Record<EventType, number>;
  getTotalEventCount: () => number;
  
  // Data management
  clearEvents: () => void;
  exportJSON: () => string;
  exportCSV: () => string;
  flush: () => void;
}

const AnalyticsContext = createContext<AnalyticsContextValue | null>(null);

interface AnalyticsProviderProps {
  children: ReactNode;
  config?: Partial<AnalyticsConfig>;
}

export function AnalyticsProvider({ children, config }: AnalyticsProviderProps) {
  const loggerRef = useRef<AnalyticsLogger | null>(null);

  useEffect(() => {
    // Initialize logger on mount
    const logger = getAnalyticsLogger({
      debug: true, // Enable debug mode by default in development
      ...config,
    });
    logger.init();
    loggerRef.current = logger;

    return () => {
      // Cleanup on unmount
      logger.destroy();
    };
  }, [config]);

  const getLogger = (): AnalyticsLogger => {
    if (!loggerRef.current) {
      loggerRef.current = getAnalyticsLogger(config);
    }
    return loggerRef.current;
  };

  const value: AnalyticsContextValue = {
    // Core logging methods
    logImpression: (elementId, elementType, options) => getLogger().logImpression(elementId, elementType, options),
    logClick: (elementId, elementType, options) => getLogger().logClick(elementId, elementType, options),
    logPageView: (options) => getLogger().logPageView(options),
    logScroll: (scrollDepth, maxScrollDepth, metadata) => getLogger().logScroll(scrollDepth, maxScrollDepth, metadata),
    logFormSubmit: (formId, success, options) => getLogger().logFormSubmit(formId, success, options),
    logVideoPlay: (videoId, action, options) => getLogger().logVideoPlay(videoId, action, options),
    logCustom: (eventName, properties, metadata) => getLogger().logCustom(eventName, properties, metadata),
    
    // User management
    setUserId: (userId) => getLogger().setUserId(userId),
    clearUserId: () => getLogger().clearUserId(),
    
    // Data retrieval
    getEvents: () => getLogger().getEvents(),
    getEventsByType: (type) => getLogger().getEventsByType(type),
    getRecentEvents: (count) => getLogger().getRecentEvents(count),
    getEventCounts: () => getLogger().getEventCounts(),
    getTotalEventCount: () => getLogger().getTotalEventCount(),
    
    // Data management
    clearEvents: () => getLogger().clearEvents(),
    exportJSON: () => getLogger().exportJSON(),
    exportCSV: () => getLogger().exportCSV(),
    flush: () => getLogger().flush(),
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics(): AnalyticsContextValue {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
}

