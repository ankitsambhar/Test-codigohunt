import React from 'react';

interface SkeletonLoaderProps {
  rows?: number;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ rows = 5 }) => {
  return (
    <div className="animate-pulse">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="border-b border-gray-200 dark:border-gray-700 py-4">
          <div className="flex items-center space-x-4 px-6">
            <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>

            <div className="flex items-center space-x-3 flex-1">
              <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
              </div>
            </div>

            <div className="w-24 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>

            <div className="w-28 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>

            <div className="w-20 h-6 bg-gray-300 dark:bg-gray-600 rounded-full"></div>

            <div className="w-24 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>

            <div className="flex space-x-2">
              <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
              <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
              <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
