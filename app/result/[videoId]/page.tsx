'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import VideoStats from '@/components/VideoStats';
import RatioBar from '@/components/RatioBar';
import { VideoData } from '@/types';
import { getVideoThumbnailUrl } from '@/lib/youtube';
import { fetchVideoInfo } from '@/lib/api';
import { saveToHistory } from '@/lib/storage';

export default function ResultPage() {
  const params = useParams();
  const router = useRouter();
  const videoId = params.videoId as string;

  const [video, setVideo] = useState<VideoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError('');

        // Fetch dislike data
        const response = await fetch(`/api/dislike?videoId=${videoId}`);

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch data');
        }

        const dislikeData = await response.json();

        // Fetch video info
        const videoInfo = await fetchVideoInfo(videoId);

        // Combine data
        const videoData: VideoData = {
          id: videoId,
          title: videoInfo.title,
          thumbnail: getVideoThumbnailUrl(videoId, 'maxresdefault'),
          likes: dislikeData.likes,
          dislikes: dislikeData.dislikes,
          viewCount: dislikeData.viewCount,
          rating: dislikeData.rating,
        };

        setVideo(videoData);

        // Save to history
        saveToHistory({
          videoId: videoId,
          title: videoInfo.title,
          thumbnail: getVideoThumbnailUrl(videoId, 'default'),
          timestamp: Date.now(),
        });
      } catch (err) {
        console.error('Error loading data:', err);
        setError(err instanceof Error ? err.message : 'Failed to load, please try again');
      } finally {
        setLoading(false);
      }
    }

    if (videoId) {
      loadData();
    }
  }, [videoId]);

  if (loading) {
    return (
      <div className="space-y-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors font-medium"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Home
        </Link>

        {/* Loading State */}
        <div className="card p-12 border-2 border-gray-200">
          <div className="flex flex-col items-center justify-center space-y-4">
            <svg className="animate-spin h-12 w-12 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-gray-600">Loading video data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors font-medium"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Home
        </Link>

        {/* Error State */}
        <div className="card p-12 border-2 border-red-200">
          <div className="flex flex-col items-center justify-center space-y-4">
            <svg className="w-16 h-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-xl font-semibold text-gray-900">Failed to Load</h2>
            <p className="text-gray-600 text-center">{error}</p>
            <button
              onClick={() => router.refresh()}
              className="btn-primary mt-4"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!video) {
    return null;
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors font-medium"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Back to Home
      </Link>

      {/* Video Statistics */}
      <VideoStats video={video} />

      {/* Like/Dislike Ratio */}
      <div className="card p-6 border-2 border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Like/Dislike Ratio
        </h3>
        <RatioBar likes={video.likes} dislikes={video.dislikes} />
      </div>

      {/* View on YouTube */}
      <div className="text-center">
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
          </svg>
          View on YouTube
        </a>
      </div>
    </div>
  );
}
