import { useState } from 'react'
import { Video, LogOut, Home, Users, BarChart, Settings, Globe } from 'lucide-react'
import { User } from '../types'
import PlaceholderView from '../components/dashboard/PlaceholderView'

interface MCNDashboardProps {
  user: User
  onLogout: () => void
}

type Tab = 'dashboard' | 'creators' | 'content' | 'analytics' | 'settings'

export default function MCNDashboard({ user, onLogout }: MCNDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'creators', label: 'Manage Creators', icon: Users },
    { id: 'content', label: 'Content Library', icon: Globe },
    { id: 'analytics', label: 'Network Analytics', icon: BarChart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <PlaceholderView title="MCN Dashboard Overview" icon={Home} />
      case 'creators':
        return <PlaceholderView title="Manage Creators" icon={Users} />
      case 'content':
        return <PlaceholderView title="Content Library" icon={Globe} />
      case 'analytics':
        return <PlaceholderView title="Network Analytics" icon={BarChart} />
      case 'settings':
        return <PlaceholderView title="Settings" icon={Settings} />
      default:
        return <PlaceholderView title="MCN Dashboard" icon={Home} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Video className="w-8 h-8 text-red-600" />
              <h1 className="text-xl font-bold text-gray-900">Shoppertainment Gateway</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm">
                <p className="text-gray-600">Signed in as MCN</p>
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

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)]">
          <nav className="p-4 space-y-2 sticky top-20">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-red-50 text-red-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}
