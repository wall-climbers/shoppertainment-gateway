import { LucideIcon } from 'lucide-react';

interface DesktopIconProps {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  selected?: boolean;
}

export default function DesktopIcon({ label, icon: Icon, onClick, selected }: DesktopIconProps) {
  return (
    <div 
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="w-24 flex flex-col items-center gap-1 group cursor-pointer mb-4"
    >
      <div className={`w-12 h-12 flex items-center justify-center transition-colors ${selected ? 'filter brightness-50' : ''}`}>
         <div className="relative">
            <Icon className={`w-10 h-10 ${selected ? 'text-[#000080]' : 'text-gray-800'} drop-shadow-md`} strokeWidth={1.5} />
         </div>
      </div>
      <span className={`px-1 text-sm font-medium text-center select-none truncate w-full ${
        selected 
          ? 'bg-[#000080] text-white' 
          : 'bg-white/70 text-black'
      }`} style={{ fontFamily: 'Geneva, sans-serif' }}>
        {label}
      </span>
    </div>
  );
}

