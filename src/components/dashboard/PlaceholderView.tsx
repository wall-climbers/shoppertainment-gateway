import { LucideIcon } from 'lucide-react';

interface PlaceholderViewProps {
  title: string;
  icon: LucideIcon;
}

export default function PlaceholderView({ title, icon: Icon }: PlaceholderViewProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center bg-white font-sans p-8 min-h-[300px]">
      <div className="mb-6">
        <Icon className="w-16 h-16 text-gray-400" strokeWidth={1.5} />
      </div>
      <h2 className="text-lg font-bold text-black mb-2" style={{fontFamily: 'Geneva, sans-serif'}}>{title}</h2>
      <p className="text-black text-sm max-w-sm font-sans">
        The application module "{title}" is not yet installed on this system.
      </p>
      <div className="mt-8">
        <button 
            onClick={() => {}} 
            className="px-6 py-1 border-2 border-t-white border-l-white border-r-black border-b-black bg-[#c0c0c0] text-black text-sm font-bold active:border-t-black active:border-l-black active:border-r-white active:border-b-white focus:outline-none"
            style={{fontFamily: 'Geneva, sans-serif'}}
        >
            OK
        </button>
      </div>
    </div>
  );
}
