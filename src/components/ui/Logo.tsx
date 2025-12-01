import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`${sizeClasses[size]} relative`}>
        {/* Pet paw icon */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path
            d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2Z"
            fill="#0ea5e9"
          />
          <path
            d="M6 8C7.1 8 8 8.9 8 10C8 11.1 7.1 12 6 12C4.9 12 4 11.1 4 10C4 8.9 4.9 8 6 8Z"
            fill="#facc15"
          />
          <path
            d="M18 8C19.1 8 20 8.9 20 10C20 11.1 19.1 12 18 12C16.9 12 16 11.1 16 10C16 8.9 16.9 8 18 8Z"
            fill="#ec4899"
          />
          <path
            d="M12 18C13.1 18 14 18.9 14 20C14 21.1 13.1 22 12 22C10.9 22 10 21.1 10 20C10 18.9 10.9 18 12 18Z"
            fill="#facc15"
          />
          <path
            d="M8 14C9.1 14 10 14.9 10 16C10 17.1 9.1 18 8 18C6.9 18 6 17.1 6 16C6 14.9 6.9 14 8 14Z"
            fill="#0ea5e9"
          />
          <path
            d="M16 14C17.1 14 18 14.9 18 16C18 17.1 17.1 18 16 18C14.9 18 14 17.1 14 16C14 14.9 14.9 14 16 14Z"
            fill="#ec4899"
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-2xl text-primary-600 leading-tight">
          PetMate
        </span>
        <span className="text-sm text-comfort-500 -mt-1">
          Where pets connect
        </span>
      </div>
    </div>
  );
};

export default Logo;
