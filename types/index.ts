// 视频数据类型
export interface VideoData {
  id: string;
  title: string;
  thumbnail: string;
  likes: number;
  dislikes: number;
  viewCount: number;
  rating: number;
}

// API 响应类型
export interface DislikeApiResponse {
  id: string;
  likes: number;
  dislikes: number;
  rating: number;
  viewCount: number;
}

// 历史记录类型
export interface HistoryItem {
  videoId: string;
  title: string;
  thumbnail: string;
  timestamp: number;
}
