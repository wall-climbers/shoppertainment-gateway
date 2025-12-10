import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { AnalyticsProvider } from './contexts/AnalyticsContext'
import EventsDebugPanel from './components/analytics/EventsDebugPanel'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AnalyticsProvider config={{ debug: true }}>
      <App />
      <EventsDebugPanel />
    </AnalyticsProvider>
  </React.StrictMode>,
)

