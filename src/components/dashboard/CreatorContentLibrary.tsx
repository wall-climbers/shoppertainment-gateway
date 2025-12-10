import { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { ContentItem } from '../../types';
import CreatorUpload from './CreatorUpload';
import CreatorLocalization from './CreatorLocalization';
import SystemButton from '../system8/SystemButton';

interface CreatorContentLibraryProps {
  content: ContentItem[];
  onAddContent: (item: ContentItem) => void;
  onUpdateStatus: (id: string, status: ContentItem['status']) => void;
}

export default function CreatorContentLibrary({ 
  content, 
  onAddContent, 
  onUpdateStatus 
}: CreatorContentLibraryProps) {
  const [showUpload, setShowUpload] = useState(false);

  const handleUploadComplete = (item: ContentItem) => {
    onAddContent(item);
    setShowUpload(false);
  };

  if (showUpload) {
    return (
      <div className="space-y-6 h-full flex flex-col">
        <div className="flex items-center justify-between border-b border-gray-300 pb-2">
          <h2 className="text-xl font-bold text-gray-900" style={{fontFamily: 'Geneva, sans-serif'}}>Upload New Content</h2>
          <button 
            onClick={() => setShowUpload(false)}
            className="p-1 hover:bg-gray-200 border border-transparent hover:border-gray-400 active:border-gray-600 active:bg-gray-300 transition-none"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
        </div>
        <div className="flex-1 overflow-auto">
             <CreatorUpload onUpload={handleUploadComplete} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between border-b border-gray-300 pb-2 flex-shrink-0">
        <div>
          <h2 className="text-xl font-bold text-gray-900" style={{fontFamily: 'Geneva, sans-serif'}}>Content Library</h2>
          <p className="text-xs text-gray-500 mt-1 font-sans">Manage, localize, and publish your videos.</p>
        </div>
        <SystemButton
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-2"
        >
          <Upload className="w-3 h-3" />
          <span className="text-xs">Upload Video</span>
        </SystemButton>
      </div>

      <div className="flex-1 overflow-auto">
        <CreatorLocalization content={content} onUpdateStatus={onUpdateStatus} />
      </div>
    </div>
  );
}

