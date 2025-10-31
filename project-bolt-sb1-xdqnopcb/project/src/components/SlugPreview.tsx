import React from 'react';
import { ExternalLink, Link as LinkIcon } from 'lucide-react';

interface SlugPreviewProps {
  slug: string;
  baseUrl?: string;
}

const SlugPreview: React.FC<SlugPreviewProps> = ({
  slug,
  baseUrl = window.location.origin
}) => {
  if (!slug) return null;

  const fullUrl = `${baseUrl}/blog/${slug}`;

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(fullUrl);
  };

  return (
    <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 flex-1 min-w-0">
          <LinkIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-sm text-gray-600 dark:text-gray-300 truncate">
            <span className="text-gray-400">{baseUrl}/blog/</span>
            <span className="font-medium text-electric-pink">{slug}</span>
          </span>
        </div>
        <div className="flex items-center space-x-2 ml-2">
          <button
            type="button"
            onClick={handleCopyUrl}
            className="p-1.5 text-gray-500 hover:text-electric-pink transition-colors rounded hover:bg-gray-100 dark:hover:bg-gray-600"
            title="Copy URL"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        This will be your post URL
      </p>
    </div>
  );
};

export default SlugPreview;
