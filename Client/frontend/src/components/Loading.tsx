import React from 'react';

// Generic Loading Spinner
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'text-blue-600',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-transparent ${sizeClasses[size]} ${color} ${className}`}></div>
  );
};

// Full Page Loading
export const PageLoading: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <LoadingSpinner size="lg" />
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
);

// Product Card Skeleton
export const ProductCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-md p-4 animate-pulse">
    <div className="w-full h-48 bg-gray-300 rounded-md mb-4"></div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      <div className="h-4 bg-gray-300 rounded w-1/2"></div>
      <div className="h-6 bg-gray-300 rounded w-1/3"></div>
    </div>
  </div>
);

// Product Grid Skeleton
interface ProductGridSkeletonProps {
  count?: number;
}

export const ProductGridSkeleton: React.FC<ProductGridSkeletonProps> = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {Array.from({ length: count }).map((_, index) => (
      <ProductCardSkeleton key={index} />
    ))}
  </div>
);

// Button Loading State
interface LoadingButtonProps {
  isLoading: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export const LoadingButton: React.FC<LoadingButtonProps> = ({
  isLoading,
  children,
  onClick,
  disabled = false,
  className = '',
  variant = 'primary'
}) => {
  const baseClasses = 'relative px-4 py-2 rounded-md font-medium transition-colors flex items-center justify-center';
  const variantClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-400',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900 disabled:bg-gray-100'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {isLoading && (
        <LoadingSpinner size="sm" className="mr-2" color="text-current" />
      )}
      <span className={isLoading ? 'opacity-75' : ''}>{children}</span>
    </button>
  );
};

// Text Skeleton
interface TextSkeletonProps {
  lines?: number;
  className?: string;
}

export const TextSkeleton: React.FC<TextSkeletonProps> = ({ lines = 3, className = '' }) => (
  <div className={`space-y-2 animate-pulse ${className}`}>
    {Array.from({ length: lines }).map((_, index) => (
      <div
        key={index}
        className={`h-4 bg-gray-300 rounded ${
          index === lines - 1 ? 'w-2/3' : 'w-full'
        }`}
      ></div>
    ))}
  </div>
);

// Image Skeleton
interface ImageSkeletonProps {
  width?: string;
  height?: string;
  className?: string;
}

export const ImageSkeleton: React.FC<ImageSkeletonProps> = ({
  width = 'w-full',
  height = 'h-48',
  className = ''
}) => (
  <div className={`bg-gray-300 animate-pulse rounded-md ${width} ${height} ${className}`}></div>
);

// Navbar Skeleton
export const NavbarSkeleton: React.FC = () => (
  <div className="bg-white shadow-sm animate-pulse">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="h-8 bg-gray-300 rounded w-32"></div>
        <div className="flex space-x-4">
          <div className="h-8 bg-gray-300 rounded w-20"></div>
          <div className="h-8 bg-gray-300 rounded w-20"></div>
          <div className="h-8 bg-gray-300 rounded w-20"></div>
        </div>
      </div>
    </div>
  </div>
);

// Section Skeleton
interface SectionSkeletonProps {
  title?: boolean;
  content?: 'grid' | 'text' | 'carousel';
  className?: string;
}

export const SectionSkeleton: React.FC<SectionSkeletonProps> = ({
  title = true,
  content = 'text',
  className = ''
}) => (
  <div className={`animate-pulse ${className}`}>
    {title && <div className="h-8 bg-gray-300 rounded w-1/3 mb-6"></div>}
    
    {content === 'grid' && <ProductGridSkeleton count={4} />}
    
    {content === 'text' && <TextSkeleton lines={5} />}
    
    {content === 'carousel' && (
      <div className="flex space-x-4 overflow-hidden">
        {Array.from({ length: 4}).map((_, index) => (
          <div key={index} className="flex-none w-64">
            <ProductCardSkeleton />
          </div>
        ))}
      </div>
    )}
  </div>
);