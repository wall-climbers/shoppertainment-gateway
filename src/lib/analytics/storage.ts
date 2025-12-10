import { AnalyticsEvent, EventStorage, EventType } from './types';

const DEFAULT_STORAGE_KEY = 'shoppertainment_analytics_events';
const DEFAULT_MAX_EVENTS = 10000;

export class LocalEventStorage implements EventStorage {
  private storageKey: string;
  private maxEvents: number;
  private memoryCache: AnalyticsEvent[] = [];
  private initialized = false;

  constructor(storageKey = DEFAULT_STORAGE_KEY, maxEvents = DEFAULT_MAX_EVENTS) {
    this.storageKey = storageKey;
    this.maxEvents = maxEvents;
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (this.initialized) return;
    
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.memoryCache = JSON.parse(stored);
      }
    } catch (error) {
      console.warn('[Analytics Storage] Failed to load from localStorage:', error);
      this.memoryCache = [];
    }
    this.initialized = true;
  }

  private persistToStorage(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.memoryCache));
    } catch (error) {
      console.warn('[Analytics Storage] Failed to persist to localStorage:', error);
      // If storage is full, remove oldest events
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        this.memoryCache = this.memoryCache.slice(-Math.floor(this.maxEvents / 2));
        try {
          localStorage.setItem(this.storageKey, JSON.stringify(this.memoryCache));
        } catch {
          console.error('[Analytics Storage] Still unable to persist after cleanup');
        }
      }
    }
  }

  save(event: AnalyticsEvent): void {
    this.memoryCache.push(event);
    
    // Enforce max events limit
    if (this.memoryCache.length > this.maxEvents) {
      this.memoryCache = this.memoryCache.slice(-this.maxEvents);
    }
    
    this.persistToStorage();
  }

  saveBatch(events: AnalyticsEvent[]): void {
    this.memoryCache.push(...events);
    
    if (this.memoryCache.length > this.maxEvents) {
      this.memoryCache = this.memoryCache.slice(-this.maxEvents);
    }
    
    this.persistToStorage();
  }

  getAll(): AnalyticsEvent[] {
    return [...this.memoryCache];
  }

  getByType(type: EventType): AnalyticsEvent[] {
    return this.memoryCache.filter(event => event.type === type);
  }

  getByDateRange(start: Date, end: Date): AnalyticsEvent[] {
    const startTime = start.getTime();
    const endTime = end.getTime();
    return this.memoryCache.filter(
      event => event.timestamp >= startTime && event.timestamp <= endTime
    );
  }

  getBySessionId(sessionId: string): AnalyticsEvent[] {
    return this.memoryCache.filter(event => event.sessionId === sessionId);
  }

  getByUserId(userId: string): AnalyticsEvent[] {
    return this.memoryCache.filter(event => event.userId === userId);
  }

  getRecent(count: number): AnalyticsEvent[] {
    return this.memoryCache.slice(-count);
  }

  clear(): void {
    this.memoryCache = [];
    try {
      localStorage.removeItem(this.storageKey);
    } catch (error) {
      console.warn('[Analytics Storage] Failed to clear localStorage:', error);
    }
  }

  count(): number {
    return this.memoryCache.length;
  }

  countByType(): Record<EventType, number> {
    const counts: Record<string, number> = {};
    for (const event of this.memoryCache) {
      counts[event.type] = (counts[event.type] || 0) + 1;
    }
    return counts as Record<EventType, number>;
  }

  export(): string {
    return JSON.stringify(this.memoryCache, null, 2);
  }

  exportCSV(): string {
    if (this.memoryCache.length === 0) return '';
    
    const headers = ['id', 'type', 'timestamp', 'sessionId', 'userId', 'metadata'];
    const rows = this.memoryCache.map(event => [
      event.id,
      event.type,
      new Date(event.timestamp).toISOString(),
      event.sessionId,
      event.userId || '',
      JSON.stringify(event.metadata || {})
    ]);
    
    return [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
  }
}

// Singleton instance
let storageInstance: LocalEventStorage | null = null;

export function getEventStorage(storageKey?: string, maxEvents?: number): LocalEventStorage {
  if (!storageInstance) {
    storageInstance = new LocalEventStorage(storageKey, maxEvents);
  }
  return storageInstance;
}

export function resetEventStorage(): void {
  storageInstance = null;
}

