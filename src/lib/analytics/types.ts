// Event Types
export type EventType = 'impression' | 'click' | 'pageview' | 'scroll' | 'form_submit' | 'video_play' | 'custom';

// Base event interface
export interface BaseEvent {
  id: string;
  type: EventType;
  timestamp: number;
  sessionId: string;
  userId?: string;
  metadata?: Record<string, unknown>;
}

// Impression event - when an element becomes visible
export interface ImpressionEvent extends BaseEvent {
  type: 'impression';
  elementId: string;
  elementType: string;
  viewportPercentage?: number;
  duration?: number;
}

// Click event - user interactions
export interface ClickEvent extends BaseEvent {
  type: 'click';
  elementId: string;
  elementType: string;
  elementText?: string;
  targetUrl?: string;
  position?: { x: number; y: number };
}

// Page view event
export interface PageViewEvent extends BaseEvent {
  type: 'pageview';
  path: string;
  referrer?: string;
  title?: string;
}

// Scroll event
export interface ScrollEvent extends BaseEvent {
  type: 'scroll';
  scrollDepth: number;
  maxScrollDepth: number;
  path: string;
}

// Form submit event
export interface FormSubmitEvent extends BaseEvent {
  type: 'form_submit';
  formId: string;
  formName?: string;
  success: boolean;
}

// Video play event
export interface VideoPlayEvent extends BaseEvent {
  type: 'video_play';
  videoId: string;
  videoTitle?: string;
  duration?: number;
  currentTime?: number;
  action: 'play' | 'pause' | 'complete' | 'seek';
}

// Custom event for flexibility
export interface CustomEvent extends BaseEvent {
  type: 'custom';
  eventName: string;
  properties?: Record<string, unknown>;
}

// Union type for all events
export type AnalyticsEvent =
  | ImpressionEvent
  | ClickEvent
  | PageViewEvent
  | ScrollEvent
  | FormSubmitEvent
  | VideoPlayEvent
  | CustomEvent;

// Analytics configuration
export interface AnalyticsConfig {
  storageKey: string;
  maxEvents: number;
  flushInterval: number; // ms
  debug: boolean;
  userId?: string;
  batchSize: number;
  endpoint?: string; // Optional API endpoint for sending events
}

// Storage interface
export interface EventStorage {
  save(event: AnalyticsEvent): void;
  getAll(): AnalyticsEvent[];
  getByType(type: EventType): AnalyticsEvent[];
  getByDateRange(start: Date, end: Date): AnalyticsEvent[];
  clear(): void;
  count(): number;
  export(): string;
}

