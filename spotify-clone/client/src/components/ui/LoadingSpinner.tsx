import React from 'react';
import { Music } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', text }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className="relative">
        <Music className={`${sizeClasses[size]} text-spotify-green animate-bounce`} />
        <div className={`${sizeClasses[size]} border-2 border-spotify-green border-t-transparent rounded-full animate-spin absolute inset-0`} />
      </div>
      {text && (
        <p className={`${textSizes[size]} text-spotify-lightgray text-center`}>
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;