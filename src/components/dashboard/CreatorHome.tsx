import { BarChart, ArrowUpRight, Play, Globe } from 'lucide-react';
import { ContentItem } from '../../types';

interface CreatorHomeProps {
  content: ContentItem[];
}

export default function CreatorHome({ content }: CreatorHomeProps) {
  const stats = [
    { label: 'Total Views', value: '1.2M', change: '+12%', icon: BarChart },
    { label: 'Active Markets', value: '4', change: '+1', icon: Globe },
    { label: 'Content Pieces', value: content.length.toString(), change: '+2', icon: Play },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-500 mt-1">Welcome back! Here's what's happening with your content.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg text-red-600">
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm text-green-600">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              <span className="font-medium">{stat.change}</span>
              <span className="text-gray-500 ml-1">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
           {content.length > 0 ? (
               content.slice(0, 5).map(item => (
                   <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                       <div className="flex items-center space-x-3">
                           <div className="w-2 h-2 rounded-full bg-red-500"></div>
                           <span className="font-medium text-gray-700">{item.title}</span>
                       </div>
                       <span className="text-sm text-gray-500">{item.status}</span>
                   </div>
               ))
           ) : (
               <p className="text-gray-500 text-center py-4">No recent activity</p>
           )}
        </div>
      </div>
    </div>
  );
}

