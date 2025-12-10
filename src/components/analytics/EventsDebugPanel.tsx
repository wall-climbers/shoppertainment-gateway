import { useState, useEffect } from 'react';
import { Bug, X, Download, Trash2, RefreshCw, Eye, MousePointer, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { useAnalytics } from '../../contexts/AnalyticsContext';
import { AnalyticsEvent, EventType } from '../../lib/analytics';

const EVENT_TYPE_COLORS: Record<EventType, string> = {
  impression: 'bg-blue-100 text-blue-800',
  click: 'bg-green-100 text-green-800',
  pageview: 'bg-purple-100 text-purple-800',
  scroll: 'bg-yellow-100 text-yellow-800',
  form_submit: 'bg-orange-100 text-orange-800',
  video_play: 'bg-pink-100 text-pink-800',
  custom: 'bg-gray-100 text-gray-800',
};

const EVENT_TYPE_ICONS: Record<EventType, typeof Eye> = {
  impression: Eye,
  click: MousePointer,
  pageview: FileText,
  scroll: ChevronDown,
  form_submit: FileText,
  video_play: Eye,
  custom: Bug,
};

interface EventRowProps {
  event: AnalyticsEvent;
}

function EventRow({ event }: EventRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = EVENT_TYPE_ICONS[event.type];
  
  const getEventSummary = (evt: AnalyticsEvent): string => {
    switch (evt.type) {
      case 'impression':
        return `${evt.elementType} - ${evt.elementId}`;
      case 'click':
        return `${evt.elementType} - ${evt.elementId}${evt.elementText ? ` "${evt.elementText}"` : ''}`;
      case 'pageview':
        return evt.path;
      case 'scroll':
        return `${evt.scrollDepth}% of ${evt.path}`;
      case 'form_submit':
        return `${evt.formId} - ${evt.success ? 'Success' : 'Failed'}`;
      case 'video_play':
        return `${evt.action} - ${evt.videoId}`;
      case 'custom':
        return evt.eventName;
      default:
        return 'Unknown event';
    }
  };

  return (
    <div className="border-b border-gray-100 last:border-0">
      <div
        className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <Icon className="w-4 h-4 text-gray-500 flex-shrink-0" />
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${EVENT_TYPE_COLORS[event.type]}`}>
          {event.type}
        </span>
        <span className="text-sm text-gray-700 flex-1 truncate">
          {getEventSummary(event)}
        </span>
        <span className="text-xs text-gray-400">
          {new Date(event.timestamp).toLocaleTimeString()}
        </span>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </div>
      
      {isExpanded && (
        <div className="px-3 pb-3 bg-gray-50">
          <pre className="text-xs text-gray-600 overflow-auto max-h-48 p-2 bg-white rounded border">
            {JSON.stringify(event, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default function EventsDebugPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [filter, setFilter] = useState<EventType | 'all'>('all');
  const [autoRefresh, setAutoRefresh] = useState(true);
  
  const analytics = useAnalytics();

  const refreshEvents = () => {
    const allEvents = filter === 'all' 
      ? analytics.getEvents() 
      : analytics.getEventsByType(filter);
    setEvents([...allEvents].reverse()); // Most recent first
  };

  useEffect(() => {
    if (isOpen) {
      refreshEvents();
      
      if (autoRefresh) {
        const interval = setInterval(refreshEvents, 1000);
        return () => clearInterval(interval);
      }
    }
  }, [isOpen, filter, autoRefresh]);

  const handleExportJSON = () => {
    const data = analytics.exportJSON();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-events-${new Date().toISOString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCSV = () => {
    const data = analytics.exportCSV();
    const blob = new Blob([data], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-events-${new Date().toISOString()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearEvents = () => {
    if (window.confirm('Are you sure you want to clear all events?')) {
      analytics.clearEvents();
      refreshEvents();
    }
  };

  const eventCounts = analytics.getEventCounts();

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 p-3 bg-gray-900 text-white rounded-full shadow-lg hover:bg-gray-800 transition-colors"
        title="Analytics Debug Panel"
      >
        <Bug className="w-5 h-5" />
        {analytics.getTotalEventCount() > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {analytics.getTotalEventCount() > 99 ? '99+' : analytics.getTotalEventCount()}
          </span>
        )}
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-96 max-h-[70vh] bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gray-900 text-white">
            <div className="flex items-center gap-2">
              <Bug className="w-5 h-5" />
              <h3 className="font-semibold">Analytics Events</h3>
              <span className="text-xs bg-gray-700 px-2 py-0.5 rounded">
                {events.length} events
              </span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-gray-700 p-1 rounded">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Stats Row */}
          <div className="flex gap-1 px-3 py-2 bg-gray-50 border-b overflow-x-auto">
            {Object.entries(eventCounts).map(([type, count]) => (
              <span
                key={type}
                className={`px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap ${EVENT_TYPE_COLORS[type as EventType]}`}
              >
                {type}: {count}
              </span>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 px-3 py-2 border-b bg-gray-50">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as EventType | 'all')}
              className="text-sm border rounded px-2 py-1 bg-white"
            >
              <option value="all">All Events</option>
              <option value="impression">Impressions</option>
              <option value="click">Clicks</option>
              <option value="pageview">Page Views</option>
              <option value="scroll">Scrolls</option>
              <option value="form_submit">Form Submits</option>
              <option value="video_play">Video Plays</option>
              <option value="custom">Custom</option>
            </select>
            
            <label className="flex items-center gap-1 text-xs text-gray-600">
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
                className="rounded"
              />
              Auto-refresh
            </label>
            
            <div className="flex-1" />
            
            <button
              onClick={refreshEvents}
              className="p-1.5 hover:bg-gray-200 rounded"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          {/* Event List */}
          <div className="flex-1 overflow-auto">
            {events.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <Eye className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No events yet</p>
                <p className="text-xs mt-1">Interact with the page to see events</p>
              </div>
            ) : (
              events.map((event) => <EventRow key={event.id} event={event} />)
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex items-center gap-2 px-3 py-2 border-t bg-gray-50">
            <button
              onClick={handleExportJSON}
              className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              <Download className="w-3 h-3" />
              JSON
            </button>
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1 px-3 py-1.5 text-xs bg-green-600 text-white rounded hover:bg-green-700"
            >
              <Download className="w-3 h-3" />
              CSV
            </button>
            <div className="flex-1" />
            <button
              onClick={handleClearEvents}
              className="flex items-center gap-1 px-3 py-1.5 text-xs bg-red-600 text-white rounded hover:bg-red-700"
            >
              <Trash2 className="w-3 h-3" />
              Clear All
            </button>
          </div>
        </div>
      )}
    </>
  );
}

