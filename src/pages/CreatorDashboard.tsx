import { useEffect } from 'react'
import { Video, LogOut, Home, Upload, Settings, BarChart, Sparkles } from 'lucide-react'
import { User } from '../types'
import { useAnalytics } from '../contexts/AnalyticsContext'

interface CreatorDashboardProps {
  user: User
  onLogout: () => void
}

export default function CreatorDashboard({ user, onLogout }: CreatorDashboardProps) {
  const { logPageView, logClick, logImpression, setUserId } = useAnalytics()

  // Track page view and set user context
  useEffect(() => {
    setUserId(user.email)
    logPageView({ path: '/creator', title: 'Creator Dashboard' })
    logImpression('creator-dashboard', 'page', { metadata: { userRole: user.role } })
  }, [user.email, user.role, logPageView, logImpression, setUserId])

  const handleNavClick = (navItem: string) => {
    logClick(`nav-${navItem}`, 'navigation', { 
      elementText: navItem,
      metadata: { section: 'sidebar' }
    })
  }

  const handleLogout = () => {
    logClick('logout-button', 'button', { elementText: 'Logout' })
    onLogout()
  }

  const handleUploadClick = () => {
    logClick('upload-first-video', 'cta-button', { 
      elementText: 'Upload Your First Video',
      metadata: { location: 'empty-state' }
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Video className="w-8 h-8 text-red-600" />
              <h1 className="text-xl font-bold text-gray-900">Shoppertainment Gateway</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm">
                <p className="text-gray-600">Signed in as</p>
                <p className="font-medium text-gray-900">{user.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)]">
          <nav className="p-4 space-y-2">
            <a
              href="#"
              onClick={() => handleNavClick('Dashboard')}
              className="flex items-center space-x-3 px-4 py-3 text-gray-900 bg-red-50 rounded-lg font-medium"
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </a>
            <a
              href="#"
              onClick={() => handleNavClick('Upload Content')}
              className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Content</span>
            </a>
            <a
              href="#"
              onClick={() => handleNavClick('AI Localization')}
              className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <Sparkles className="w-5 h-5" />
              <span>AI Localization</span>
            </a>
            <a
              href="#"
              onClick={() => handleNavClick('Analytics')}
              className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <BarChart className="w-5 h-5" />
              <span>Analytics</span>
            </a>
            <a
              href="#"
              onClick={() => handleNavClick('Settings')}
              className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to your Creator Dashboard</h2>
              <p className="text-gray-600">Start creating engaging shoppertainment content for global audiences</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="text-gray-600 text-sm font-medium mb-1">Total Content</div>
                <div className="text-3xl font-bold text-gray-900">0</div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="text-gray-600 text-sm font-medium mb-1">Total Views</div>
                <div className="text-3xl font-bold text-gray-900">0</div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="text-gray-600 text-sm font-medium mb-1">Markets Reached</div>
                <div className="text-3xl font-bold text-gray-900">0</div>
              </div>
            </div>

            {/* Empty State */}
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No content yet</h3>
              <p className="text-gray-600 mb-6">
                Upload your first video to start reaching global audiences
              </p>
              <button 
                onClick={handleUploadClick}
                className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Upload Your First Video
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

