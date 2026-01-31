import { HistoryItem } from '@/types';

const HISTORY_KEY = 'youtube_dislike_history';
const MAX_HISTORY_ITEMS = 10;

/**
 * 检查 localStorage 是否可用
 */
function isLocalStorageAvailable(): boolean {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * 保存到历史记录
 * @param item - 历史记录项
 */
export function saveToHistory(item: HistoryItem): void {
  if (!isLocalStorageAvailable()) {
    console.warn('localStorage 不可用');
    return;
  }

  try {
    const history = getHistory();

    // 移除重复的记录（相同的 videoId）
    const filteredHistory = history.filter(h => h.videoId !== item.videoId);

    // 添加新记录到开头
    const newHistory = [item, ...filteredHistory];

    // 限制最多 10 条
    const limitedHistory = newHistory.slice(0, MAX_HISTORY_ITEMS);

    localStorage.setItem(HISTORY_KEY, JSON.stringify(limitedHistory));
  } catch (error) {
    console.error('保存历史记录失败:', error);
  }
}

/**
 * 获取历史记录列表
 * @returns 历史记录数组（按时间倒序）
 */
export function getHistory(): HistoryItem[] {
  if (!isLocalStorageAvailable()) {
    return [];
  }

  try {
    const data = localStorage.getItem(HISTORY_KEY);
    if (!data) {
      return [];
    }

    const history = JSON.parse(data) as HistoryItem[];

    // 按时间倒序排列
    return history.sort((a, b) => b.timestamp - a.timestamp);
  } catch (error) {
    console.error('读取历史记录失败:', error);
    return [];
  }
}

/**
 * 清空历史记录
 */
export function clearHistory(): void {
  if (!isLocalStorageAvailable()) {
    return;
  }

  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('清空历史记录失败:', error);
  }
}

/**
 * 删除单条历史记录
 * @param videoId - 视频 ID
 */
export function removeFromHistory(videoId: string): void {
  if (!isLocalStorageAvailable()) {
    return;
  }

  try {
    const history = getHistory();
    const filteredHistory = history.filter(h => h.videoId !== videoId);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filteredHistory));
  } catch (error) {
    console.error('删除历史记录失败:', error);
  }
}
