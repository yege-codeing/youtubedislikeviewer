'use client';

import { useState, FormEvent } from 'react';
import { extractVideoId, validateVideoId } from '@/lib/youtube';

interface SearchFormProps {
  onSearch: (videoId: string) => void;
  isLoading?: boolean;
}

export default function SearchForm({ onSearch, isLoading = false }: SearchFormProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!input.trim()) {
      setError('Please enter a YouTube video link or ID');
      return;
    }

    const videoId = extractVideoId(input);

    if (!videoId || !validateVideoId(videoId)) {
      setError('Invalid YouTube video link or ID');
      return;
    }

    onSearch(videoId);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="space-y-4">
        <div>
          <label htmlFor="video-input" className="block text-sm font-medium text-gray-700 mb-2">
            Enter YouTube Video Link or ID
          </label>
          <input
            id="video-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            disabled={isLoading}
            className="input-primary"
          />
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 px-4 py-2 rounded-lg border border-red-200">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Searching...</span>
            </>
          ) : (
            <span>Search Dislikes</span>
          )}
        </button>
      </div>
    </form>
  );
}
