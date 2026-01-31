'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HistoryItem } from '@/types';
import { getHistory, clearHistory, removeFromHistory } from '@/lib/storage';

export default function HistoryList() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Load history
    setHistory(getHistory());
  }, []);

  const handleImageError = (videoId: string) => {
    setImageErrors(prev => ({ ...prev, [videoId]: true }));
  };

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      clearHistory();
      setHistory([]);
    }
  };

  const handleRemoveItem = (videoId: string) => {
    removeFromHistory(videoId);
    setHistory(getHistory());
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString('en-US');
  };

  if (history.length === 0) {
    return (
      <div className="card p-8 text-center border-2 border-gray-200">
        <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-gray-500">No search history</p>
      </div>
    );
  }

  return (
    <div className="card border-2 border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b-2 border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Searches
        </h2>
        <button
          onClick={handleClearHistory}
          className="text-sm text-red-600 hover:text-red-700 transition-colors font-medium"
        >
          Clear History
        </button>
      </div>

      {/* History List */}
      <div className="divide-y divide-gray-200">
        {history.map((item) => (
          <div
            key={item.videoId}
            className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors group"
          >
            {/* Thumbnail */}
            <Link href={`/result/${item.videoId}`} className="flex-shrink-0">
              <div className="relative w-32 h-18 rounded-lg overflow-hidden bg-gray-200 border-2 border-gray-300">
                <Image
                  src={imageErrors[item.videoId]
                    ? `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`
                    : item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover"
                  unoptimized
                  onError={() => handleImageError(item.videoId)}
                />
              </div>
            </Link>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <Link href={`/result/${item.videoId}`}>
                <h4 className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-red-600 transition-colors">
                  {item.title}
                </h4>
              </Link>
              <p className="text-xs text-gray-500 mt-1">
                {formatTimestamp(item.timestamp)}
              </p>
            </div>

            {/* Delete Button */}
            <button
              onClick={() => handleRemoveItem(item.videoId)}
              className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-2 text-gray-400 hover:text-red-600"
              title="Delete"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
