import { useState, useEffect } from 'react'
import { Layers, Settings, BarChart, HardDrive, LogOut, FileText, Globe } from 'lucide-react'
import { User, ContentItem } from '../types'
import CreatorContentLibrary from '../components/dashboard/CreatorContentLibrary'
import PlaceholderView from '../components/dashboard/PlaceholderView'
import DesktopIcon from '../components/system8/DesktopIcon'
import SystemWindow from '../components/system8/SystemWindow'
import Widget from '../components/system8/Widget'

interface CreatorDashboardProps {
  user: User
  onLogout: () => void
}

type WindowType = 'content' | 'analytics' | 'settings' | null

export default function CreatorDashboard({ user, onLogout }: CreatorDashboardProps) {
  const [activeWindow, setActiveWindow] = useState<WindowType>(null)
  const [content, setContent] = useState<ContentItem[]>([])
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const handleAddContent = (item: ContentItem) => {
    setContent([item, ...content])
  }

  const handleUpdateStatus = (id: string, status: ContentItem['status']) => {
    setContent(content.map(item => 
      item.id === id ? { ...item, status } : item
    ))
  }

  // Desktop Icons config
  const desktopIcons = [
    { id: 'hd', label: 'Macintosh HD', icon: HardDrive, action: () => {} },
    { id: 'content', label: 'Content Library', icon: Layers, action: () => setActiveWindow('content') },
    { id: 'analytics', label: 'Analytics', icon: BarChart, action: () => setActiveWindow('analytics') },
    { id: 'settings', label: 'Settings', icon: Settings, action: () => setActiveWindow('settings') },
  ]

  return (
    <div className="min-h-screen bg-[#008080] overflow-hidden font-sans relative">
      {/* CSS Pattern Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
          backgroundSize: '4px 4px'
        }}
      />

      {/* Menu Bar */}
      <div className="h-7 bg-white border-b-2 border-b-gray-400 flex items-center px-4 shadow-sm z-50 fixed top-0 w-full select-none text-black">
        <div className="font-bold mr-6 text-lg"></div>
        <div className="space-x-4 flex text-sm font-medium">
            <span className="cursor-default hover:bg-[#000080] hover:text-white px-2 rounded-sm transition-colors">File</span>
            <span className="cursor-default hover:bg-[#000080] hover:text-white px-2 rounded-sm transition-colors">Edit</span>
            <span className="cursor-default hover:bg-[#000080] hover:text-white px-2 rounded-sm transition-colors">View</span>
            <span className="cursor-default hover:bg-[#000080] hover:text-white px-2 rounded-sm transition-colors">Special</span>
            <span className="cursor-default hover:bg-[#000080] hover:text-white px-2 rounded-sm transition-colors">Help</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center space-x-4">
            <div className="text-sm font-medium">{currentTime.toLocaleTimeString([], {hour: 'numeric', minute:'2-digit'})}</div>
            <button onClick={onLogout} className="flex items-center gap-1 text-sm hover:underline">
                <LogOut className="w-3 h-3" />
            </button>
        </div>
      </div>

      {/* Desktop Content */}
      <div className="pt-12 px-8 h-screen w-full relative">
        
        {/* Desktop Icons (Right aligned traditionally) */}
        <div className="absolute right-8 top-12 flex flex-col items-end space-y-4">
          {desktopIcons.map(icon => (
            <DesktopIcon 
              key={icon.id}
              label={icon.label} 
              icon={icon.icon} 
              onClick={icon.action}
              selected={activeWindow === icon.id}
            />
          ))}
        </div>

        {/* Widgets (Stickies) */}
        <div className="absolute left-10 top-20 space-y-8 z-0">
            <div className="pointer-events-auto transform -rotate-2">
                <Widget color="#fdfd96">
                    <h3 className="font-bold border-b border-black/10 pb-1 mb-2 text-sm">My Stats</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span>Views:</span>
                            <span className="font-bold">1.2M</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Uploads:</span>
                            <span className="font-bold">{content.length}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Markets:</span>
                            <span className="font-bold">4</span>
                        </div>
                    </div>
                </Widget>
            </div>
             <div className="pointer-events-auto transform rotate-1 translate-x-12">
                <Widget color="#ff96f9" rotation={3}>
                    <h3 className="font-bold border-b border-black/10 pb-1 mb-2 text-sm">Tasks</h3>
                    <ul className="list-disc list-inside text-sm space-y-1">
                        <li>Upload new promo</li>
                        <li>Localize for TH</li>
                        <li className="line-through opacity-50">Reply to comments</li>
                    </ul>
                </Widget>
            </div>
        </div>

        {/* Windows */}
        {activeWindow === 'content' && (
            <div className="absolute top-[10%] left-[15%] w-[70%] h-[70%] z-10 filter drop-shadow-2xl">
                <SystemWindow 
                    title="Content Library" 
                    onClose={() => setActiveWindow(null)}
                    className="h-full w-full"
                >
                    <CreatorContentLibrary 
                        content={content} 
                        onAddContent={handleAddContent} 
                        onUpdateStatus={handleUpdateStatus} 
                    />
                </SystemWindow>
            </div>
        )}

        {activeWindow === 'analytics' && (
            <div className="absolute top-[15%] left-[20%] w-[600px] h-[400px] z-20 filter drop-shadow-2xl">
                <SystemWindow 
                    title="Analytics" 
                    onClose={() => setActiveWindow(null)}
                    className="h-full w-full"
                >
                    <PlaceholderView title="Analytics" icon={BarChart} />
                </SystemWindow>
            </div>
        )}

        {activeWindow === 'settings' && (
            <div className="absolute top-[20%] left-[25%] w-[500px] h-[400px] z-30 filter drop-shadow-2xl">
                <SystemWindow 
                    title="Control Panel" 
                    onClose={() => setActiveWindow(null)}
                    className="h-full w-full"
                >
                    <PlaceholderView title="Settings" icon={Settings} />
                </SystemWindow>
            </div>
        )}

      </div>
    </div>
  )
}
