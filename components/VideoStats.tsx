import Image from 'next/image';
import { VideoData } from '@/types';
import { formatNumber } from '@/lib/youtube';
import { useState } from 'react';

interface VideoStatsProps {
  video: VideoData;
}

export default function VideoStats({ video }: VideoStatsProps) {
  const [imgError, setImgError] = useState(false);
  const [imgSrc, setImgSrc] = useState(video.thumbnail);

  const handleImageError = () => {
    if (!imgError) {
      // 降级到 hqdefault
      const fallbackUrl = video.thumbnail.replace('maxresdefault', 'hqdefault');
      setImgSrc(fallbackUrl);
      setImgError(true);
    }
  };

  return (
    <div className="card border-2 border-gray-200">
      {/* Video Thumbnail */}
      <div className="relative w-full aspect-video bg-gray-200">
        <Image
          src={imgSrc}
          alt={video.title}
          fill
          className="object-cover"
          priority
          unoptimized
          onError={handleImageError}
        />
      </div>

      {/* Video Information */}
      <div className="p-6 space-y-4">
        {/* Title */}
        <h2 className="text-xl font-bold text-gray-900 line-clamp-2">
          {video.title}
        </h2>

        {/* Statistics */}
        <div>
          <h3 className="text-base font-semibold text-gray-800 mb-3">
            Engagement Metrics
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Likes */}
          <div className="flex flex-col items-center gap-2 p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
              </svg>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Likes</div>
              <div className="text-lg font-bold text-gray-900">
                {formatNumber(video.likes)}
              </div>
            </div>
          </div>

          {/* Dislikes */}
          <div className="flex flex-col items-center gap-2 p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.105-1.79l-.05-.025A4 4 0 0011.055 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
              </svg>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Dislikes</div>
              <div className="text-lg font-bold text-gray-900">
                {formatNumber(video.dislikes)}
              </div>
            </div>
          </div>

          {/* View Count */}
          <div className="flex flex-col items-center gap-2 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Views</div>
              <div className="text-lg font-bold text-gray-900">
                {formatNumber(video.viewCount)}
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="flex flex-col items-center gap-2 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Rating</div>
              <div className="text-lg font-bold text-gray-900">
                {video.rating.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
