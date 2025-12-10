import {
  AnalyticsConfig,
  AnalyticsEvent,
  ClickEvent,
  CustomEvent,
  EventType,
  FormSubmitEvent,
  ImpressionEvent,
  PageViewEvent,
  ScrollEvent,
  VideoPlayEvent,
} from './types';
import { getEventStorage, LocalEventStorage } from './storage';

// Generate unique IDs
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Generate or retrieve session ID
function getSessionId(): string {
  const SESSION_KEY = 'shoppertainment_session_id';
  let sessionId = sessionStorage.getItem(SESSION_KEY);
  
  if (!sessionId) {
    sessionId = generateId();
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }
  
  return sessionId;
}

const DEFAULT_CONFIG: AnalyticsConfig = {
  storageKey: 'shoppertainment_analytics_events',
  maxEvents: 10000,
  flushInterval: 30000, // 30 seconds
  debug: false,
  batchSize: 50,
};

export class AnalyticsLogger {
  private config: AnalyticsConfig;
  private storage: LocalEventStorage;
  private sessionId: string;
  private eventQueue: AnalyticsEvent[] = [];
  private flushTimer: ReturnType<typeof setInterval> | null = null;
  private isInitialized = false;

  constructor(config: Partial<AnalyticsConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.storage = getEventStorage(this.config.storageKey, this.config.maxEvents);
    this.sessionId = getSessionId();
  }

  /**
   * Initialize the logger and start auto-flush
   */
  init(): void {
    if (this.isInitialized) return;
    
    this.isInitialized = true;
    this.startAutoFlush();
    this.setupPageUnloadHandler();
    
    // Log initial pageview
    this.logPageView();
    
    if (this.config.debug) {
      console.log('[Analytics] Initialized with config:', this.config);
    }
  }

  /**
   * Set the user ID for all subsequent events
   */
  setUserId(userId: string): void {
    this.config.userId = userId;
    if (this.config.debug) {
      console.log('[Analytics] User ID set:', userId);
    }
  }

  /**
   * Clear the user ID
   */
  clearUserId(): void {
    this.config.userId = undefined;
  }

  /**
   * Create a base event with common properties
   */
  private createBaseEvent(type: EventType): Omit<AnalyticsEvent, 'type'> & { type: EventType } {
    return {
      id: generateId(),
      type,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.config.userId,
    };
  }

  /**
   * Log an impression event
   */
  logImpression(
    elementId: string,
    elementType: string,
    options?: { viewportPercentage?: number; duration?: number; metadata?: Record<string, unknown> }
  ): void {
    const event: ImpressionEvent = {
      ...this.createBaseEvent('impression'),
      type: 'impression',
      elementId,
      elementType,
      viewportPercentage: options?.viewportPercentage,
      duration: options?.duration,
      metadata: options?.metadata,
    };
    
    this.track(event);
  }

  /**
   * Log a click event
   */
  logClick(
    elementId: string,
    elementType: string,
    options?: {
      elementText?: string;
      targetUrl?: string;
      position?: { x: number; y: number };
      metadata?: Record<string, unknown>;
    }
  ): void {
    const event: ClickEvent = {
      ...this.createBaseEvent('click'),
      type: 'click',
      elementId,
      elementType,
      elementText: options?.elementText,
      targetUrl: options?.targetUrl,
      position: options?.position,
      metadata: options?.metadata,
    };
    
    this.track(event);
  }

  /**
   * Log a page view event
   */
  logPageView(options?: { path?: string; referrer?: string; title?: string; metadata?: Record<string, unknown> }): void {
    const event: PageViewEvent = {
      ...this.createBaseEvent('pageview'),
      type: 'pageview',
      path: options?.path || window.location.pathname,
      referrer: options?.referrer || document.referrer,
      title: options?.title || document.title,
      metadata: options?.metadata,
    };
    
    this.track(event);
  }

  /**
   * Log a scroll event
   */
  logScroll(scrollDepth: number, maxScrollDepth: number, metadata?: Record<string, unknown>): void {
    const event: ScrollEvent = {
      ...this.createBaseEvent('scroll'),
      type: 'scroll',
      scrollDepth,
      maxScrollDepth,
      path: window.location.pathname,
      metadata,
    };
    
    this.track(event);
  }

  /**
   * Log a form submission event
   */
  logFormSubmit(
    formId: string,
    success: boolean,
    options?: { formName?: string; metadata?: Record<string, unknown> }
  ): void {
    const event: FormSubmitEvent = {
      ...this.createBaseEvent('form_submit'),
      type: 'form_submit',
      formId,
      formName: options?.formName,
      success,
      metadata: options?.metadata,
    };
    
    this.track(event);
  }

  /**
   * Log a video play event
   */
  logVideoPlay(
    videoId: string,
    action: 'play' | 'pause' | 'complete' | 'seek',
    options?: {
      videoTitle?: string;
      duration?: number;
      currentTime?: number;
      metadata?: Record<string, unknown>;
    }
  ): void {
    const event: VideoPlayEvent = {
      ...this.createBaseEvent('video_play'),
      type: 'video_play',
      videoId,
      action,
      videoTitle: options?.videoTitle,
      duration: options?.duration,
      currentTime: options?.currentTime,
      metadata: options?.metadata,
    };
    
    this.track(event);
  }

  /**
   * Log a custom event
   */
  logCustom(eventName: string, properties?: Record<string, unknown>, metadata?: Record<string, unknown>): void {
    const event: CustomEvent = {
      ...this.createBaseEvent('custom'),
      type: 'custom',
      eventName,
      properties,
      metadata,
    };
    
    this.track(event);
  }

  /**
   * Track an event (add to queue and potentially flush)
   */
  private track(event: AnalyticsEvent): void {
    this.eventQueue.push(event);
    
    if (this.config.debug) {
      console.log('[Analytics] Event tracked:', event);
    }
    
    // Flush if queue reaches batch size
    if (this.eventQueue.length >= this.config.batchSize) {
      this.flush();
    }
  }

  /**
   * Flush events to storage (and optionally to API)
   */
  flush(): void {
    if (this.eventQueue.length === 0) return;
    
    const eventsToFlush = [...this.eventQueue];
    this.eventQueue = [];
    
    // Save to local storage
    this.storage.saveBatch(eventsToFlush);
    
    // If endpoint is configured, send to API
    if (this.config.endpoint) {
      this.sendToEndpoint(eventsToFlush);
    }
    
    if (this.config.debug) {
      console.log('[Analytics] Flushed events:', eventsToFlush.length);
    }
  }

  /**
   * Send events to API endpoint
   */
  private async sendToEndpoint(events: AnalyticsEvent[]): Promise<void> {
    if (!this.config.endpoint) return;
    
    try {
      await fetch(this.config.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ events }),
      });
    } catch (error) {
      console.error('[Analytics] Failed to send events to endpoint:', error);
      // Re-add events to queue for retry
      this.eventQueue.unshift(...events);
    }
  }

  /**
   * Start auto-flush timer
   */
  private startAutoFlush(): void {
    if (this.flushTimer) return;
    
    this.flushTimer = setInterval(() => {
      this.flush();
    }, this.config.flushInterval);
  }

  /**
   * Stop auto-flush timer
   */
  private stopAutoFlush(): void {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
  }

  /**
   * Setup handler to flush on page unload
   */
  private setupPageUnloadHandler(): void {
    window.addEventListener('beforeunload', () => {
      this.flush();
    });
    
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        this.flush();
      }
    });
  }

  /**
   * Get all stored events
   */
  getEvents(): AnalyticsEvent[] {
    return this.storage.getAll();
  }

  /**
   * Get events by type
   */
  getEventsByType(type: EventType): AnalyticsEvent[] {
    return this.storage.getByType(type);
  }

  /**
   * Get recent events
   */
  getRecentEvents(count: number): AnalyticsEvent[] {
    return this.storage.getRecent(count);
  }

  /**
   * Get event counts by type
   */
  getEventCounts(): Record<EventType, number> {
    return this.storage.countByType();
  }

  /**
   * Get total event count
   */
  getTotalEventCount(): number {
    return this.storage.count();
  }

  /**
   * Clear all stored events
   */
  clearEvents(): void {
    this.storage.clear();
    if (this.config.debug) {
      console.log('[Analytics] All events cleared');
    }
  }

  /**
   * Export events as JSON string
   */
  exportJSON(): string {
    return this.storage.export();
  }

  /**
   * Export events as CSV
   */
  exportCSV(): string {
    return this.storage.exportCSV();
  }

  /**
   * Destroy the logger instance
   */
  destroy(): void {
    this.flush();
    this.stopAutoFlush();
    this.isInitialized = false;
  }
}

// Singleton instance
let loggerInstance: AnalyticsLogger | null = null;

export function getAnalyticsLogger(config?: Partial<AnalyticsConfig>): AnalyticsLogger {
  if (!loggerInstance) {
    loggerInstance = new AnalyticsLogger(config);
  }
  return loggerInstance;
}

export function resetAnalyticsLogger(): void {
  if (loggerInstance) {
    loggerInstance.destroy();
    loggerInstance = null;
  }
}

