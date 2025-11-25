import React from 'react';

export const Logo: React.FC<{ collapsed?: boolean }> = ({ collapsed }) => {
  return (
    <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
      <div className="relative w-10 h-10 flex-shrink-0">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="12" fill="#1E1E2F" />
          {/* Abstract A Shape */}
          <path 
            d="M20 8L10 30H16L20 20L24 30H30L20 8Z" 
            stroke="url(#paint0_linear)" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
           <path 
            d="M15 22H25" 
            stroke="url(#paint0_linear)" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="paint0_linear" x1="10" y1="30" x2="30" y2="8" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#8AA4FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {!collapsed && (
        <div className="flex flex-col">
          <span className="font-bold text-lg leading-tight tracking-tight text-white">Amplevo</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Media</span>
        </div>
      )}
    </div>
  );
};