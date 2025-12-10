import { useState } from 'react';
import { UploadCloud, FileVideo, X, Loader2 } from 'lucide-react';
import { ContentItem } from '../../types';
import SystemButton from '../system8/SystemButton';

interface CreatorUploadProps {
  onUpload: (item: ContentItem) => void;
}

export default function CreatorUpload({ onUpload }: CreatorUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setTitle(e.dataTransfer.files[0].name.split('.')[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setTitle(e.target.files[0].name.split('.')[0]);
    }
  };

  const handleUpload = async () => {
    if (!file || !title) return;

    setIsUploading(true);
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newItem: ContentItem = {
      id: Date.now().toString(),
      title,
      description,
      fileName: file.name,
      fileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      uploadDate: new Date().toISOString(),
      status: 'uploaded',
      thumbnailUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80' // Placeholder
    };

    onUpload(newItem);
    setIsUploading(false);
    setFile(null);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 p-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed p-8 text-center transition-all ${
          isDragging
            ? 'border-gray-800 bg-gray-200'
            : 'border-gray-400 bg-gray-50'
        }`}
      >
        {!file ? (
          <div className="space-y-4">
            <div className="w-12 h-12 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center mx-auto border border-gray-400">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <p className="text-md font-medium text-black font-sans">
                Drag and drop video here
              </p>
            </div>
            <div>
                 <SystemButton 
                    onClick={() => document.getElementById('file-upload')?.click()}
                >
                    Browse Files...
                </SystemButton>
                <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept="video/*"
                    onChange={handleFileSelect}
                />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between bg-white border border-gray-400 p-2 shadow-inner">
            <div className="flex items-center space-x-4">
              <div className="p-1">
                <FileVideo className="w-8 h-8 text-gray-700" />
              </div>
              <div className="text-left overflow-hidden">
                <p className="font-medium text-black text-sm truncate max-w-[200px]">{file.name}</p>
                <p className="text-xs text-gray-500">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              onClick={() => setFile(null)}
              className="p-1 hover:bg-gray-200 text-gray-500"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {file && (
        <div className="bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-black border-b-black p-4 space-y-4 shadow-md">
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-black mb-1 font-sans">
                Video Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-2 py-1 text-sm border-2 border-t-gray-600 border-l-gray-600 border-r-white border-b-white bg-white focus:outline-none font-sans"
                placeholder="Title"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black mb-1 font-sans">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full px-2 py-1 text-sm border-2 border-t-gray-600 border-l-gray-600 border-r-white border-b-white bg-white focus:outline-none font-sans"
                placeholder="..."
              />
            </div>
          </div>

          <div className="flex justify-end pt-2 border-t border-white/30">
            <SystemButton
              onClick={handleUpload}
              disabled={!title || isUploading}
              className="flex items-center space-x-2"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span className="text-sm">Uploading...</span>
                </>
              ) : (
                <>
                  <UploadCloud className="w-3 h-3" />
                  <span className="text-sm">Upload</span>
                </>
              )}
            </SystemButton>
          </div>
        </div>
      )}
    </div>
  );
}
