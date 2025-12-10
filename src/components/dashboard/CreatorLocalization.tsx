import { useState } from 'react';
import { Globe, Check, Loader2, Facebook, Instagram } from 'lucide-react';
import { ContentItem } from '../../types';
import SystemButton from '../system8/SystemButton';

interface CreatorLocalizationProps {
  content: ContentItem[];
  onUpdateStatus: (id: string, status: ContentItem['status']) => void;
}

export default function CreatorLocalization({ content, onUpdateStatus }: CreatorLocalizationProps) {
  const [processingId, setProcessingId] = useState<string | null>(null);

  const handleLocalize = async (id: string) => {
    setProcessingId(id);
    onUpdateStatus(id, 'localizing');
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    onUpdateStatus(id, 'localized');
    setProcessingId(null);
  };

  const handlePost = async (id: string) => {
    setProcessingId(id);
    onUpdateStatus(id, 'publishing');
    
    // Simulate API posting
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onUpdateStatus(id, 'published');
    setProcessingId(null);
  };

  if (content.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 font-sans min-h-[200px]">
        <Globe className="w-8 h-8 mb-2 opacity-50" />
        <p>0 items</p>
      </div>
    );
  }

  return (
    <div className="h-full bg-white font-sans text-sm min-h-[400px]">
      <div className="overflow-x-auto h-full">
      <table className="w-full text-left border-collapse">
        <thead className="bg-[#c0c0c0] sticky top-0 z-10 shadow-sm">
          <tr>
            <th className="px-3 py-1 font-normal border-r border-gray-500 border-b border-black text-black text-xs select-none">Name</th>
            <th className="px-3 py-1 font-normal border-r border-gray-500 border-b border-black text-black text-xs w-32 select-none">Date Modified</th>
            <th className="px-3 py-1 font-normal border-r border-gray-500 border-b border-black text-black text-xs w-32 select-none">Status</th>
            <th className="px-3 py-1 font-normal border-b border-black text-black text-xs w-48 text-center select-none">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dotted divide-gray-300">
          {content.map((item) => (
            <tr key={item.id} className="hover:bg-[#ccccff] group cursor-default h-8">
              <td className="px-3 py-1 text-black flex items-center gap-2 h-8">
                 <div className="w-3 h-3 bg-gray-400 border border-black flex-shrink-0" />
                 <span className="truncate max-w-[200px] font-medium">{item.title}</span>
              </td>
              <td className="px-3 py-1 text-black whitespace-nowrap">
                 {new Date(item.uploadDate).toLocaleDateString()}
              </td>
              <td className="px-3 py-1 text-black">
                {item.status}
              </td>
              <td className="px-3 py-1">
                 <div className="flex justify-center gap-2 items-center h-full">
                    {item.status === 'uploaded' && (
                        <SystemButton onClick={() => handleLocalize(item.id)} disabled={processingId === item.id} className="text-xs px-2 py-0 h-5 leading-none min-w-[60px]">
                           {processingId === item.id ? '...' : 'Localize'}
                        </SystemButton>
                    )}
                    {item.status === 'localizing' && (
                        <span className="text-xs italic text-gray-500">Processing...</span>
                    )}
                    {item.status === 'localized' && (
                        <div className="flex gap-1">
                            <SystemButton onClick={() => handlePost(item.id)} disabled={processingId === item.id} className="text-xs px-2 py-0 h-5 leading-none">
                               Post FB
                            </SystemButton>
                            <SystemButton onClick={() => handlePost(item.id)} disabled={processingId === item.id} className="text-xs px-2 py-0 h-5 leading-none">
                               Post IG
                            </SystemButton>
                        </div>
                    )}
                    {item.status === 'published' && (
                        <span className="text-xs text-green-700 font-bold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Done
                        </span>
                    )}
                 </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
