import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouTube Dislike Viewer - View YouTube Video Dislikes",
  description: "View YouTube video dislike statistics and ratings. Free tool to check likes, dislikes, views, and engagement metrics for any YouTube video.",
  keywords: ["youtube dislike", "youtube dislikes viewer", "youtube statistics", "video analytics", "return youtube dislike"],
  authors: [{ name: "YouTube Dislike Viewer" }],
  openGraph: {
    title: "YouTube Dislike Viewer - View YouTube Video Dislikes",
    description: "View YouTube video dislike statistics and ratings. Free tool to check likes, dislikes, views, and engagement metrics for any YouTube video.",
    type: "website",
    locale: "en_US",
    siteName: "YouTube Dislike Viewer",
  },
  twitter: {
    card: "summary_large_image",
    title: "YouTube Dislike Viewer - View YouTube Video Dislikes",
    description: "View YouTube video dislike statistics and ratings. Free tool to check likes, dislikes, views, and engagement metrics for any YouTube video.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen bg-white">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
