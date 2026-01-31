import { calculateLikePercentage } from '@/lib/youtube';

interface RatioBarProps {
  likes: number;
  dislikes: number;
}

export default function RatioBar({ likes, dislikes }: RatioBarProps) {
  const likePercentage = calculateLikePercentage(likes, dislikes);
  const dislikePercentage = 100 - likePercentage;

  return (
    <div className="w-full space-y-3">
      {/* Ratio Bar */}
      <div className="relative w-full h-8 bg-gray-200 rounded-full overflow-hidden border-2 border-gray-300">
        {/* Likes Ratio */}
        <div
          className="absolute left-0 top-0 h-full bg-green-500 transition-all duration-500 ease-out"
          style={{ width: `${likePercentage}%` }}
        />
        {/* Dislikes Ratio */}
        <div
          className="absolute right-0 top-0 h-full bg-red-600 transition-all duration-500 ease-out"
          style={{ width: `${dislikePercentage}%` }}
        />
      </div>

      {/* Percentage Display */}
      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="font-semibold text-gray-700">
            {likePercentage}% Likes
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-700">
            {dislikePercentage}% Dislikes
          </span>
          <div className="w-3 h-3 bg-red-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
