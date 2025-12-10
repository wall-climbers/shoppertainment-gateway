import { ReactNode } from 'react';

interface SystemWindowProps {
  title: string;
  children: ReactNode;
  onClose?: () => void;
  className?: string;
  isActive?: boolean;
}

export default function SystemWindow({ title, children, onClose, className = '', isActive = true }: SystemWindowProps) {
  return (
    <div className={`bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-black border-b-black shadow-xl flex flex-col ${className}`}>
      {/* Title Bar */}
      <div className={`h-8 px-1 flex items-center justify-between select-none ${isActive ? 'bg-[#000080]' : 'bg-gray-400'}`}>
         {/* Close Box */}
        <button 
          onClick={onClose}
          className="w-4 h-4 border border-t-white border-l-white border-r-gray-600 border-b-gray-600 bg-[#c0c0c0] active:border-t-gray-600 active:border-l-gray-600 active:border-r-white active:border-b-white flex items-center justify-center mr-1 shadow-sm"
        >
          {onClose && <div className="w-2 h-2 border border-black" />}
        </button>

        {/* Title & Stripes */}
        <div className="flex-1 flex items-center overflow-hidden h-full">
            {isActive && (
                <div className="flex-1 flex flex-col justify-center space-y-[2px] px-1">
                     <div className="h-[1px] bg-white/30 w-full"></div>
                     <div className="h-[1px] bg-white/30 w-full"></div>
                     <div className="h-[1px] bg-white/30 w-full"></div>
                     <div className="h-[1px] bg-white/30 w-full"></div>
                     <div className="h-[1px] bg-white/30 w-full"></div>
                </div>
            )}
            
            <span className={`px-3 font-bold text-sm whitespace-nowrap ${isActive ? 'text-white' : 'text-gray-700'}`} style={{ fontFamily: 'Geneva, sans-serif' }}>
                {title}
            </span>

            {isActive && (
                <div className="flex-1 flex flex-col justify-center space-y-[2px] px-1">
                     <div className="h-[1px] bg-white/30 w-full"></div>
                     <div className="h-[1px] bg-white/30 w-full"></div>
                     <div className="h-[1px] bg-white/30 w-full"></div>
                     <div className="h-[1px] bg-white/30 w-full"></div>
                     <div className="h-[1px] bg-white/30 w-full"></div>
                </div>
            )}
        </div>

        {/* Collapse Box */}
        <button className="w-4 h-4 ml-1 border border-t-white border-l-white border-r-gray-600 border-b-gray-600 bg-[#c0c0c0] flex items-center justify-center shadow-sm">
           <div className="w-2 h-2 border-t-2 border-t-black bg-transparent" />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-1">
        {/* Inner Bevel */}
        <div className="h-full bg-white border-2 border-t-gray-600 border-l-gray-600 border-r-white border-b-white p-4 overflow-auto text-black font-sans relative">
            {/* Scrollbar styling would be nice here but keeping it simple for now */}
            {children}
        </div>
      </div>
    </div>
  );
}

