import { NextRequest, NextResponse } from 'next/server';
import { fetchDislikeData } from '@/lib/api';
import { validateVideoId } from '@/lib/youtube';

export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const videoId = searchParams.get('videoId');

    // Validate parameters
    if (!videoId) {
      return NextResponse.json(
        { error: 'Missing videoId parameter' },
        { status: 400 }
      );
    }

    if (!validateVideoId(videoId)) {
      return NextResponse.json(
        { error: 'Invalid video ID' },
        { status: 400 }
      );
    }

    // Fetch data
    const data = await fetchDislikeData(videoId);

    // Return data with cache headers
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch (error) {
    console.error('API Error:', error);

    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Server error, please try again later' },
      { status: 500 }
    );
  }
}
