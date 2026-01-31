import { DislikeApiResponse } from '@/types';

/**
 * Fetch video dislike data from Return YouTube Dislike API
 * @param videoId - YouTube video ID
 * @returns Video statistics data
 */
export async function fetchDislikeData(videoId: string): Promise<DislikeApiResponse> {
  try {
    const response = await fetch(
      `https://returnyoutubedislikeapi.com/votes?videoId=${videoId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        next: { revalidate: 300 }, // Cache for 5 minutes
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Video not found or no data available');
      }
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();

    return {
      id: data.id,
      likes: data.likes || 0,
      dislikes: data.dislikes || 0,
      rating: data.rating || 0,
      viewCount: data.viewCount || 0,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch data, please try again later');
  }
}

/**
 * Fetch video information using YouTube oEmbed API
 * @param videoId - YouTube video ID
 * @returns Video title and author information
 */
export async function fetchVideoInfo(videoId: string): Promise<{
  title: string;
  author: string;
}> {
  try {
    const response = await fetch(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`,
      {
        method: 'GET',
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!response.ok) {
      throw new Error('Unable to fetch video information');
    }

    const data = await response.json();

    return {
      title: data.title || `Video ${videoId}`,
      author: data.author_name || 'Unknown Author',
    };
  } catch (error) {
    // Return default values if fetch fails
    return {
      title: `Video ${videoId}`,
      author: 'Unknown Author',
    };
  }
}
