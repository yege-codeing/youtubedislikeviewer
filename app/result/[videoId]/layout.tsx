import { Metadata } from 'next';

type Props = {
  params: { videoId: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const videoId = params.videoId;

  return {
    title: `YouTube Video Statistics - ${videoId} | YouTube Dislike Viewer`,
    description: `Check likes, dislikes, views and ratings for YouTube video ${videoId}. Free tool to analyze video engagement and audience feedback metrics.`,
    openGraph: {
      title: `YouTube Video Statistics - ${videoId}`,
      description: `Check likes, dislikes, views and ratings for this YouTube video. Free tool to analyze engagement and audience feedback.`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `YouTube Video Statistics - ${videoId}`,
      description: `Check likes, dislikes, views and ratings for this YouTube video. Free tool to analyze engagement and audience feedback.`,
    },
    alternates: {
      canonical: `/result/${videoId}`,
    },
  };
}

export default function ResultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
