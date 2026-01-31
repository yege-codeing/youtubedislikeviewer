/**
 * 从各种格式的输入中提取 YouTube 视频 ID
 * @param input - YouTube URL 或视频 ID
 * @returns 视频 ID 或 null
 */
export function extractVideoId(input: string): string | null {
  if (!input) return null;

  // 清理输入
  const trimmed = input.trim();

  // 如果是纯视频 ID（11个字符）
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  // 匹配 youtube.com/watch?v=VIDEO_ID
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) {
    return watchMatch[1];
  }

  // 匹配 youtu.be/VIDEO_ID
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) {
    return shortMatch[1];
  }

  // 匹配 youtube.com/embed/VIDEO_ID
  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) {
    return embedMatch[1];
  }

  return null;
}

/**
 * 验证视频 ID 格式是否有效
 * @param videoId - 视频 ID
 * @returns 是否有效
 */
export function validateVideoId(videoId: string): boolean {
  if (!videoId) return false;
  return /^[a-zA-Z0-9_-]{11}$/.test(videoId);
}

/**
 * 生成视频缩略图 URL
 * @param videoId - 视频 ID
 * @param quality - 缩略图质量 (default, mqdefault, hqdefault, sddefault, maxresdefault)
 * @returns 缩略图 URL
 */
export function getVideoThumbnailUrl(
  videoId: string,
  quality: 'default' | 'mqdefault' | 'hqdefault' | 'sddefault' | 'maxresdefault' = 'hqdefault'
): string {
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
}

/**
 * 格式化数字（添加千分位）
 * @param num - 数字
 * @returns 格式化后的字符串
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('zh-CN');
}

/**
 * 计算赞踩比例
 * @param likes - 赞数
 * @param dislikes - 踩数
 * @returns 赞的百分比
 */
export function calculateLikePercentage(likes: number, dislikes: number): number {
  const total = likes + dislikes;
  if (total === 0) return 0;
  return Math.round((likes / total) * 100);
}
