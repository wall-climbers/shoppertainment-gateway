import { Video, LogOut, Home, Users, BarChart, Settings, Globe } from 'lucide-react'
import { User } from '../types'

interface MCNDashboardProps {
  user: User
  onLogout: () => void
}

export default function MCNDashboard({ user, onLogout }: MCNDashboardProps) {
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
                onClick={onLogout}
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
              className="flex items-center space-x-3 px-4 py-3 text-gray-900 bg-red-50 rounded-lg font-medium"
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </a>
            <a
              href="#"
              className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <Users className="w-5 h-5" />
              <span>Manage Creators</span>
            </a>
            <a
              href="#"
              className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <Globe className="w-5 h-5" />
              <span>Content Library</span>
            </a>
            <a
              href="#"
              className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <BarChart className="w-5 h-5" />
              <span>Network Analytics</span>
            </a>
            <a
              href="#"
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
              <h2 className="text-3xl font-bold text-gray-900 mb-2">MCN Network Dashboard</h2>
              <p className="text-gray-600">Manage your creator network and track performance across markets</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="text-gray-600 text-sm font-medium mb-1">Active Creators</div>
                <div className="text-3xl font-bold text-gray-900">0</div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="text-gray-600 text-sm font-medium mb-1">Total Content</div>
                <div className="text-3xl font-bold text-gray-900">0</div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="text-gray-600 text-sm font-medium mb-1">Total Views</div>
                <div className="text-3xl font-bold text-gray-900">0</div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="text-gray-600 text-sm font-medium mb-1">Markets</div>
                <div className="text-3xl font-bold text-gray-900">4</div>
                <div className="text-xs text-gray-500 mt-1">TH, VN, PH, US</div>
              </div>
            </div>

            {/* Empty State */}
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No creators in your network yet</h3>
              <p className="text-gray-600 mb-6">
                Start building your MCN by inviting content creators to join your network
              </p>
              <button className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors">
                Invite Creators
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

