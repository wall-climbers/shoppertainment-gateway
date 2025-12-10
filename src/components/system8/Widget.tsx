interface WidgetProps {
  children: React.ReactNode;
  color?: string;
  rotation?: number;
}

export default function Widget({ children, color = '#fdfd96', rotation = 0 }: WidgetProps) {
  return (
    <div 
      className="p-4 shadow-lg w-48 text-black border border-b-gray-400 border-r-gray-400 border-t-yellow-100 border-l-yellow-100"
      style={{ 
        backgroundColor: color, 
        transform: `rotate(${rotation}deg)`,
        fontFamily: 'Geneva, sans-serif',
        boxShadow: '3px 3px 6px rgba(0,0,0,0.2)'
      }}
    >
      {children}
    </div>
  );
}

