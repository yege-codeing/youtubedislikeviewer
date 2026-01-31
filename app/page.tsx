'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import SearchForm from '@/components/SearchForm';
import HistoryList from '@/components/HistoryList';

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (videoId: string) => {
    setIsLoading(true);
    router.push(`/result/${videoId}`);
  };

  return (
    <main className="space-y-8">
      {/* Page Title */}
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          YouTube Dislike Viewer
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          View YouTube video dislike statistics and understand real feedback
        </p>
      </div>

      {/* Search Form */}
      <div className="card p-6 md:p-8 border-2 border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Search Video Statistics
        </h2>
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />
      </div>

      {/* History */}
      <div>
        <HistoryList />
      </div>

      {/* Instructions */}
      <div className="bg-gray-50 rounded-xl p-6 space-y-4 border-2 border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">
          How to Use
        </h2>

        <div className="space-y-3">
          <h3 className="text-base font-semibold text-gray-800">
            Getting Started
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Enter a complete YouTube video link or video ID</span>
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Click search to view detailed statistics</span>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold text-gray-800">
            About the Data
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Data provided by Return YouTube Dislike project</span>
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Search history is saved locally, up to 10 records</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
