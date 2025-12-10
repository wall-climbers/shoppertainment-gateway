import { ButtonHTMLAttributes } from 'react';

interface SystemButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'default';
}

export default function SystemButton({ children, className = '', variant = 'default', ...props }: SystemButtonProps) {
  return (
    <button 
      className={`
        px-4 py-1 
        border-2 border-t-white border-l-white border-r-black border-b-black 
        bg-[#c0c0c0] 
        text-black font-medium 
        active:border-t-black active:border-l-black active:border-r-white active:border-b-white 
        active:bg-gray-400
        disabled:opacity-50 disabled:cursor-not-allowed
        shadow-sm
        transition-none
        ${className}
      `}
      style={{ fontFamily: 'Geneva, sans-serif' }}
      {...props}
    >
      {children}
    </button>
  );
}

